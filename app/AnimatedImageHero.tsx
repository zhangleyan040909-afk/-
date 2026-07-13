"use client";

/* eslint-disable @next/next/no-img-element -- Vinext does not expose a local image optimizer in Sites preview. */

import { useReducedMotion } from "framer-motion";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import {
  getImageMotionRecipe,
  type ImageMotionRecipe,
  type MotionAccent,
} from "./image-motion-recipes";
import { siteAssetPath } from "./site-path";
import styles from "./animated-image-hero.module.css";

/** Retained for carousel/topic semantics only. Image motion is never selected from this value. */
export type AnimatedHeroProfile = "weave" | "song" | "build" | "field";

type ImageStatus = "loading" | "loaded" | "error";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smoothstep = (value: number) => {
  const progress = clamp(value, 0, 1);
  return progress * progress * (3 - 2 * progress);
};

const cycle = (value: number) => ((value % 1) + 1) % 1;

export function useImagePreload(src: string) {
  const [result, setResult] = useState<{ src: string; status: ImageStatus }>({
    src,
    status: "loading",
  });

  useEffect(() => {
    let cancelled = false;
    const image = new Image();
    const settle = (status: ImageStatus) => {
      if (!cancelled) setResult({ src, status });
    };

    image.decoding = "async";
    image.onload = () => settle("loaded");
    image.onerror = () => settle("error");
    image.src = src;

    if (image.complete) {
      image.decode().then(() => settle("loaded")).catch(() => settle("error"));
    }

    return () => {
      cancelled = true;
      image.onload = null;
      image.onerror = null;
    };
  }, [src]);

  return result.src === src ? result.status : "loading";
}

export function useVisibilityPause(rootRef: RefObject<HTMLElement | null>, active: boolean) {
  const [intersecting, setIntersecting] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [rootRef]);

  useEffect(() => {
    const handleVisibility = () => setPageVisible(!document.hidden);
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  return active && intersecting && pageVisible;
}

export function useRafFade(
  rootRef: RefObject<HTMLElement | null>,
  ready: boolean,
  running: boolean,
  reduceMotion: boolean,
  sourceKey: string,
  fadeMs: number,
  reducedFadeMs: number,
) {
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    if (!ready) {
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
      node.style.opacity = "0";
      return;
    }

    if (!running) return;

    if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
    const currentOpacity = clamp(Number.parseFloat(node.style.opacity || "0") || 0, 0, 1);
    const baseDuration = reduceMotion ? reducedFadeMs : fadeMs;
    const duration = Math.max(16, baseDuration * Math.max(0.12, 1 - currentOpacity));
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = clamp((now - startedAt) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      node.style.opacity = String(currentOpacity + (1 - currentOpacity) * eased);
      if (progress < 1) animationFrameRef.current = requestAnimationFrame(tick);
      else animationFrameRef.current = null;
    };

    animationFrameRef.current = requestAnimationFrame(tick);
    return () => {
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    };
  }, [fadeMs, ready, reduceMotion, reducedFadeMs, rootRef, running, sourceKey]);
}

const accentEnvelope = (phase: number) => {
  if (phase < 0.1) return smoothstep(phase / 0.1);
  if (phase > 0.9) return 1 - smoothstep((phase - 0.9) / 0.1);
  return 1;
};

export function usePointerParallax(
  rootRef: RefObject<HTMLElement | null>,
  running: boolean,
  reduceMotion: boolean,
  recipe: ImageMotionRecipe,
) {
  const animationFrameRef = useRef<number | null>(null);
  const resizeFrameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0, focus: 0 });
  const currentRef = useRef({ x: 0, y: 0, focus: 0 });
  const motionScaleRef = useRef(1);
  const activeElapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const reset = () => {
      recipe.layers.forEach((_, index) => {
        node.style.setProperty(`--layer-${index}-x`, "0px");
        node.style.setProperty(`--layer-${index}-y`, "0px");
        node.style.setProperty(`--layer-${index}-scale`, "1");
      });
      (recipe.accents ?? []).forEach((_, index) => {
        node.style.setProperty(`--accent-${index}-opacity`, "0");
        node.style.setProperty(`--accent-${index}-phase`, "0");
        node.style.setProperty(`--accent-${index}-scale`, "0.72");
      });
    };

    if (reduceMotion) {
      reset();
      return;
    }

    if (!running) return;

    const updateMotionScale = () => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const mobileScale = recipe.timing?.mobileScale ?? 0.35;
      motionScaleRef.current = coarse || window.innerWidth <= 768 ? mobileScale : 1;
    };

    const handleResize = () => {
      if (resizeFrameRef.current !== null) return;
      resizeFrameRef.current = requestAnimationFrame(() => {
        updateMotionScale();
        resizeFrameRef.current = null;
      });
    };

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType === "touch") return;
      const x = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
      const y = clamp((event.clientY / window.innerHeight) * 2 - 1, -1, 1);
      let focus = 0;

      if (recipe.focus) {
        const rect = node.getBoundingClientRect();
        const localX = clamp((event.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
        const localY = clamp((event.clientY - rect.top) / Math.max(rect.height, 1), 0, 1);
        const distance = Math.hypot(localX - recipe.focus.center[0], localY - recipe.focus.center[1]);
        focus = clamp(1 - distance / Math.max(recipe.focus.radius, 0.001), 0, 1);
      }

      targetRef.current = { x, y, focus };
    };

    const handlePointerLeave = () => {
      targetRef.current = { x: 0, y: 0, focus: 0 };
    };

    updateMotionScale();
    window.addEventListener("resize", handleResize, { passive: true });
    node.addEventListener("pointermove", handlePointerMove, { passive: true });
    node.addEventListener("pointerleave", handlePointerLeave);

    const tick = (now: number) => {
      const delta = lastFrameRef.current === null ? 16.667 : clamp(now - lastFrameRef.current, 0, 50);
      lastFrameRef.current = now;
      activeElapsedRef.current += delta;

      const configuredLerp = clamp(recipe.timing?.lerp ?? 0.055, 0.01, 0.2);
      const pointerAlpha = 1 - Math.pow(1 - configuredLerp, delta / 16.667);
      const focusAlpha = 1 - Math.pow(1 - Math.max(0.04, configuredLerp - 0.005), delta / 16.667);
      const current = currentRef.current;
      const target = targetRef.current;
      current.x = lerp(current.x, target.x, pointerAlpha);
      current.y = lerp(current.y, target.y, pointerAlpha);
      current.focus = lerp(current.focus, target.focus, focusAlpha);

      const elapsed = activeElapsedRef.current;
      const motionScale = motionScaleRef.current;

      recipe.layers.forEach((layer, index) => {
        let idleX = 0;
        let idleY = 0;
        if (layer.idle) {
          const idlePhase = (elapsed / Math.max(layer.idle.periodMs, 1000)) * Math.PI * 2
            + (layer.idle.phase ?? 0) * Math.PI * 2;
          idleX = Math.sin(idlePhase) * layer.idle.xPx * motionScale;
          idleY = Math.cos(idlePhase) * layer.idle.yPx * motionScale;
        }

        let layerScale = 1;
        if (layer.breath) {
          const breathPhase = (elapsed / Math.max(layer.breath.periodMs, 1000)) * Math.PI * 2
            + (layer.breath.phase ?? 0) * Math.PI * 2;
          const rawScale = layer.breath.min
            + ((Math.sin(breathPhase) + 1) / 2) * (layer.breath.max - layer.breath.min);
          layerScale = 1 + (rawScale - 1) * motionScale;
        }

        const x = current.x * layer.pointer.xPx * motionScale + idleX;
        const y = current.y * layer.pointer.yPx * motionScale + idleY;
        node.style.setProperty(`--layer-${index}-x`, `${x.toFixed(3)}px`);
        node.style.setProperty(`--layer-${index}-y`, `${y.toFixed(3)}px`);
        node.style.setProperty(`--layer-${index}-scale`, layerScale.toFixed(5));
      });

      (recipe.accents ?? []).forEach((accent, index) => {
        const phase = cycle(elapsed / Math.max(accent.durationMs, 1000) + (accent.phase ?? 0));
        const focusMultiplier = 1 + current.focus * (accent.focusBoost ?? 0);
        let opacity = accent.opacity * accentEnvelope(phase) * focusMultiplier;
        let scale = 1;

        if (accent.kind === "glint") {
          opacity *= Math.pow(Math.sin(Math.PI * phase), 2);
        } else if (accent.kind === "ripple") {
          opacity *= Math.pow(Math.sin(Math.PI * phase), 2);
          scale = 0.72 + smoothstep(phase) * 0.48;
        }

        node.style.setProperty(`--accent-${index}-opacity`, clamp(opacity, 0, 1).toFixed(3));
        node.style.setProperty(`--accent-${index}-phase`, (-phase).toFixed(4));
        node.style.setProperty(`--accent-${index}-scale`, scale.toFixed(4));
      });

      animationFrameRef.current = requestAnimationFrame(tick);
    };

    animationFrameRef.current = requestAnimationFrame(tick);

    return () => {
      node.removeEventListener("pointermove", handlePointerMove);
      node.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      if (resizeFrameRef.current !== null) cancelAnimationFrame(resizeFrameRef.current);
      animationFrameRef.current = null;
      resizeFrameRef.current = null;
      lastFrameRef.current = null;
      targetRef.current = { x: 0, y: 0, focus: 0 };
    };
  }, [recipe, reduceMotion, rootRef, running]);
}

const layerStyle = (recipe: ImageMotionRecipe, index: number): CSSProperties => {
  const layer = recipe.layers[index];
  return {
    "--layer-x": `var(--layer-${index}-x, 0px)`,
    "--layer-y": `var(--layer-${index}-y, 0px)`,
    "--layer-scale": `var(--layer-${index}-scale, 1)`,
    WebkitMaskImage: layer.mask.image,
    maskImage: layer.mask.image,
    WebkitMaskPosition: layer.mask.position ?? "center",
    maskPosition: layer.mask.position ?? "center",
    WebkitMaskSize: layer.mask.size ?? "100% 100%",
    maskSize: layer.mask.size ?? "100% 100%",
    WebkitMaskRepeat: layer.mask.repeat ?? "no-repeat",
    maskRepeat: layer.mask.repeat ?? "no-repeat",
    transformOrigin: layer.transformOrigin ?? "50% 50%",
    opacity: layer.opacity ?? 1,
  } as CSSProperties;
};

const accentStyle = (accent: MotionAccent, index: number): CSSProperties => ({
  "--accent-opacity": `var(--accent-${index}-opacity, 0)`,
  "--accent-phase": `var(--accent-${index}-phase, 0)`,
  "--accent-scale": `var(--accent-${index}-scale, 0.72)`,
  "--accent-color": accent.color ?? "rgb(244 217 164 / 0.8)",
  "--accent-stroke-width": accent.strokeWidth ?? 0.4,
} as CSSProperties);

function AccentGraphic({ accent, index }: { accent: MotionAccent; index: number }) {
  const style = accentStyle(accent, index);

  if (accent.kind === "ripple") {
    return (
      <span className={styles.rippleAccent} style={style} aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <ellipse
            cx={accent.center[0] * 100}
            cy={accent.center[1] * 100}
            rx={(accent.size[0] * 100) / 2}
            ry={(accent.size[1] * 100) / 2}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
    );
  }

  return (
    <span className={styles.pathAccent} data-kind={accent.kind} style={style} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path
          className={styles.accentGuide}
          d={accent.d}
          pathLength="1"
          strokeDasharray={accent.kind === "path" ? (accent.dash ?? "0.04 0.08") : "none"}
          vectorEffect="non-scaling-stroke"
        />
        {accent.kind === "glint" ? (
          <path
            className={styles.accentGlint}
            d={accent.d}
            pathLength="1"
            strokeDasharray={accent.segment ?? "0.045 0.955"}
            vectorEffect="non-scaling-stroke"
          />
        ) : null}
      </svg>
    </span>
  );
}

export function AnimatedImageHero({
  src,
  alt,
  width,
  height,
  active,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  active: boolean;
  priority?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const resolvedSrc = siteAssetPath(src);
  const status = useImagePreload(resolvedSrc);
  const running = useVisibilityPause(rootRef, active);
  const recipe = useMemo(() => getImageMotionRecipe(src, width, height), [height, src, width]);

  useRafFade(
    rootRef,
    status !== "loading",
    running,
    reduceMotion,
    resolvedSrc,
    recipe.timing?.fadeMs ?? 600,
    recipe.timing?.reducedFadeMs ?? 200,
  );
  usePointerParallax(rootRef, running, reduceMotion, recipe);

  const sceneStyle = useMemo(
    () => ({
      "--object-position": recipe.objectPosition,
      "--object-fit": recipe.fit,
      backgroundColor: recipe.fallbackColor,
      opacity: 0,
    }) as CSSProperties,
    [recipe],
  );

  return (
    <div
      ref={rootRef}
      className={styles.animatedHero}
      data-fit={recipe.fit}
      data-running={running ? "true" : "false"}
      data-status={status}
      data-recipe={recipe.layers.length || recipe.accents?.length ? "custom" : "still"}
      style={sceneStyle}
      aria-busy={status === "loading"}
    >
      {status === "error" ? (
        <span className={styles.fallback} role="img" aria-label={alt} />
      ) : (
        <>
          {recipe.fit === "contain" ? (
            <span
              className={styles.bleedBackdrop}
              style={{ backgroundImage: `url(${resolvedSrc})` }}
              aria-hidden="true"
            />
          ) : null}
          <img
            className={styles.baseImage}
            src={resolvedSrc}
            alt={alt}
            width={width}
            height={height}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
          />

          {active && status === "loaded" ? (
            <>
              {recipe.layers.map((layer, index) => (
                <span
                  className={styles.visualLayer}
                  data-layer={layer.id}
                  style={layerStyle(recipe, index)}
                  key={layer.id}
                  aria-hidden="true"
                >
                  <img src={resolvedSrc} alt="" width={width} height={height} decoding="async" />
                </span>
              ))}
              {(recipe.accents ?? []).map((accent, index) => (
                <AccentGraphic accent={accent} index={index} key={accent.id} />
              ))}
            </>
          ) : null}
        </>
      )}
    </div>
  );
}
