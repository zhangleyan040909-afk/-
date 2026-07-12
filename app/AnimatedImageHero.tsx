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
import styles from "./animated-image-hero.module.css";

export type AnimatedHeroProfile = "weave" | "song" | "build" | "patterns" | "people" | "field";

type ImageStatus = "loading" | "loaded" | "error";

type MotionProfile = {
  fit: "cover" | "contain";
  objectPosition: string;
  farSolid: string;
  farFade: string;
  middleStart: string;
  middleSolidStart: string;
  middleSolidEnd: string;
  middleEnd: string;
  foregroundStart: string;
  foregroundSolid: string;
  focusX: number;
  focusY: number;
  ripple?: { x: string; y: string };
  paths?: string[];
};

const MOTION_PROFILES: Record<AnimatedHeroProfile, MotionProfile> = {
  weave: {
    fit: "contain",
    objectPosition: "50% 50%",
    farSolid: "31%",
    farFade: "51%",
    middleStart: "21%",
    middleSolidStart: "38%",
    middleSolidEnd: "72%",
    middleEnd: "88%",
    foregroundStart: "67%",
    foregroundSolid: "85%",
    focusX: 0.5,
    focusY: 0.56,
  },
  song: {
    fit: "cover",
    objectPosition: "50% 46%",
    farSolid: "36%",
    farFade: "56%",
    middleStart: "25%",
    middleSolidStart: "42%",
    middleSolidEnd: "74%",
    middleEnd: "89%",
    foregroundStart: "70%",
    foregroundSolid: "87%",
    focusX: 0.52,
    focusY: 0.58,
    ripple: { x: "52%", y: "61%" },
  },
  build: {
    fit: "cover",
    objectPosition: "50% 48%",
    farSolid: "30%",
    farFade: "49%",
    middleStart: "18%",
    middleSolidStart: "33%",
    middleSolidEnd: "78%",
    middleEnd: "91%",
    foregroundStart: "72%",
    foregroundSolid: "88%",
    focusX: 0.5,
    focusY: 0.48,
    paths: [
      "M 18 78 C 28 66 38 55 50 27 C 60 52 72 65 84 78",
      "M 4 69 C 22 58 38 63 52 56 S 78 60 96 51",
      "M 18 80 C 30 68 40 43 48 18 C 57 43 68 68 82 80",
    ],
  },
  patterns: {
    fit: "contain",
    objectPosition: "50% 50%",
    farSolid: "32%",
    farFade: "52%",
    middleStart: "20%",
    middleSolidStart: "36%",
    middleSolidEnd: "76%",
    middleEnd: "90%",
    foregroundStart: "69%",
    foregroundSolid: "86%",
    focusX: 0.5,
    focusY: 0.5,
  },
  people: {
    fit: "cover",
    objectPosition: "50% 46%",
    farSolid: "35%",
    farFade: "54%",
    middleStart: "24%",
    middleSolidStart: "40%",
    middleSolidEnd: "76%",
    middleEnd: "90%",
    foregroundStart: "70%",
    foregroundSolid: "87%",
    focusX: 0.5,
    focusY: 0.58,
  },
  field: {
    fit: "cover",
    objectPosition: "50% 50%",
    farSolid: "42%",
    farFade: "60%",
    middleStart: "34%",
    middleSolidStart: "49%",
    middleSolidEnd: "77%",
    middleEnd: "91%",
    foregroundStart: "73%",
    foregroundSolid: "88%",
    focusX: 0.5,
    focusY: 0.54,
    ripple: { x: "50%", y: "72%" },
    paths: [
      "M 2 68 C 18 62 30 74 46 66 S 72 58 98 69",
      "M 2 72 C 20 64 34 70 49 63 S 76 61 98 68",
      "M 1 66 C 17 58 32 72 48 64 S 74 59 99 67",
    ],
  },
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
const smoothstep = (value: number) => {
  const progress = clamp(value, 0, 1);
  return progress * progress * (3 - 2 * progress);
};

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
    const duration = (reduceMotion ? 200 : 600) * Math.max(0.12, 1 - currentOpacity);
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
  }, [ready, reduceMotion, rootRef, running, sourceKey]);
}

export function usePointerParallax(
  rootRef: RefObject<HTMLElement | null>,
  running: boolean,
  reduceMotion: boolean,
  profile: MotionProfile,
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
      node.style.setProperty("--far-x", "0px");
      node.style.setProperty("--far-y", "0px");
      node.style.setProperty("--middle-x", "0px");
      node.style.setProperty("--middle-y", "0px");
      node.style.setProperty("--middle-scale", "1");
      node.style.setProperty("--foreground-x", "0px");
      node.style.setProperty("--foreground-y", "0px");
      node.style.setProperty("--focus-strength", "0");
      node.style.setProperty("--focus-opacity", "0");
      node.style.setProperty("--focus-scale", "1");
      node.style.setProperty("--line-offset", "0");
      node.style.setProperty("--line-opacity", "0.18");
      node.style.setProperty("--path-distance", "0%");
      node.style.setProperty("--path-opacity", "0");
      node.style.setProperty("--ripple-opacity", "0");
      node.style.setProperty("--ripple-scale", "0.55");
    };

    if (reduceMotion) {
      reset();
      return;
    }

    if (!running) return;

    const updateMotionScale = () => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      motionScaleRef.current = coarse || window.innerWidth <= 768 ? 0.36 : 1;
    };

    const handleResize = () => {
      if (resizeFrameRef.current !== null) return;
      resizeFrameRef.current = requestAnimationFrame(() => {
        updateMotionScale();
        resizeFrameRef.current = null;
      });
    };

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = clamp((event.clientX / window.innerWidth) * 2 - 1, -1, 1);
      const y = clamp((event.clientY / window.innerHeight) * 2 - 1, -1, 1);
      const localX = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      const localY = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      const distance = Math.hypot(localX - profile.focusX, localY - profile.focusY);
      targetRef.current = { x, y, focus: clamp(1 - distance / 0.44, 0, 1) };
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
      const pointerAlpha = 1 - Math.pow(1 - 0.06, delta / 16.667);
      const focusAlpha = 1 - Math.pow(1 - 0.055, delta / 16.667);
      const current = currentRef.current;
      const target = targetRef.current;
      current.x = lerp(current.x, target.x, pointerAlpha);
      current.y = lerp(current.y, target.y, pointerAlpha);
      current.focus = lerp(current.focus, target.focus, focusAlpha);

      const elapsed = activeElapsedRef.current;
      const scale = motionScaleRef.current;
      const farDrift = Math.sin((elapsed / 21000) * Math.PI * 2) * 2.2 * scale;
      const breath = 1.005 + ((Math.sin((elapsed / 19000) * Math.PI * 2) + 1) / 2) * 0.006;
      const focusShift = current.focus * 3.5 * scale;
      const pathPhase = (elapsed % 8000) / 8000;
      const pathOpacity = pathPhase < 0.08
        ? 0
        : pathPhase < 0.16
          ? smoothstep((pathPhase - 0.08) / 0.08) * 0.72
          : pathPhase < 0.84
            ? 0.72
            : pathPhase < 0.92
              ? (1 - smoothstep((pathPhase - 0.84) / 0.08)) * 0.72
              : 0;
      const ripplePhase = (elapsed % 5200) / 5200;
      const rippleProgress = clamp((ripplePhase - 0.12) / 0.76, 0, 1);
      const rippleOpacity = ripplePhase < 0.12 || ripplePhase >= 0.88
        ? 0
        : ripplePhase < 0.24
          ? smoothstep((ripplePhase - 0.12) / 0.12) * 0.32
          : ripplePhase < 0.78
            ? lerp(0.32, 0.08, (ripplePhase - 0.24) / 0.54)
            : (1 - smoothstep((ripplePhase - 0.78) / 0.1)) * 0.08;

      node.style.setProperty("--far-x", `${-current.x * 4 * scale + farDrift}px`);
      node.style.setProperty("--far-y", `${-current.y * 2.5 * scale}px`);
      node.style.setProperty("--middle-x", `${-current.x * 8 * scale + focusShift}px`);
      node.style.setProperty("--middle-y", `${-current.y * 5 * scale - focusShift * 0.35}px`);
      node.style.setProperty("--middle-scale", String(breath));
      node.style.setProperty("--foreground-x", `${-current.x * 12 * scale - focusShift}px`);
      node.style.setProperty("--foreground-y", `${-current.y * 7 * scale + focusShift * 0.45}px`);
      node.style.setProperty("--focus-strength", current.focus.toFixed(3));
      node.style.setProperty("--focus-opacity", (current.focus * 0.72).toFixed(3));
      node.style.setProperty("--focus-scale", (1 + current.focus * 0.06).toFixed(3));
      node.style.setProperty("--line-offset", String(-((elapsed / 5400) % 1)));
      node.style.setProperty("--line-opacity", (0.18 + current.focus * 0.34).toFixed(3));
      node.style.setProperty("--path-distance", `${(pathPhase * 100).toFixed(3)}%`);
      node.style.setProperty("--path-opacity", pathOpacity.toFixed(3));
      node.style.setProperty("--ripple-opacity", rippleOpacity.toFixed(3));
      node.style.setProperty("--ripple-scale", (0.55 + smoothstep(rippleProgress) * 0.63).toFixed(3));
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
  }, [profile, reduceMotion, rootRef, running]);
}

export function AnimatedImageHero({
  src,
  alt,
  width,
  height,
  profile,
  sequence,
  active,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  profile: AnimatedHeroProfile;
  sequence: number;
  active: boolean;
  priority?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const status = useImagePreload(src);
  const running = useVisibilityPause(rootRef, active);
  const motionProfile = MOTION_PROFILES[profile];
  const motionPath = motionProfile.paths?.[sequence % motionProfile.paths.length];
  const sourceRatio = width / height;
  const preserveFullFrame = sourceRatio < 0.9 || sourceRatio > 2.1;

  useRafFade(rootRef, status !== "loading", running, reduceMotion, src);
  usePointerParallax(rootRef, running, reduceMotion, motionProfile);

  const sceneStyle = useMemo(
    () => ({
      "--object-position": motionProfile.objectPosition,
      "--object-fit": preserveFullFrame ? "contain" : motionProfile.fit,
      "--far-solid": motionProfile.farSolid,
      "--far-fade": motionProfile.farFade,
      "--middle-start": motionProfile.middleStart,
      "--middle-solid-start": motionProfile.middleSolidStart,
      "--middle-solid-end": motionProfile.middleSolidEnd,
      "--middle-end": motionProfile.middleEnd,
      "--foreground-start": motionProfile.foregroundStart,
      "--foreground-solid": motionProfile.foregroundSolid,
      "--ripple-x": motionProfile.ripple?.x ?? "50%",
      "--ripple-y": motionProfile.ripple?.y ?? "70%",
      "--source-ratio": String(sourceRatio),
      opacity: 0,
    }) as CSSProperties,
    [motionProfile, preserveFullFrame, sourceRatio],
  );

  return (
    <div
      ref={rootRef}
      className={styles.animatedHero}
      data-profile={profile}
      data-running={running ? "true" : "false"}
      data-status={status}
      style={sceneStyle}
      aria-busy={status === "loading"}
    >
      {status === "error" ? (
        <span className={styles.fallback} role="img" aria-label={alt} />
      ) : (
        <>
          <img
            className={styles.baseImage}
            src={src}
            alt={alt}
            width={width}
            height={height}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
          />

          {active && status === "loaded" ? (
            <>
              <span className={`${styles.visualLayer} ${styles.farLayer}`} aria-hidden="true">
                <img src={src} alt="" width={width} height={height} decoding="async" />
              </span>
              <span className={`${styles.visualLayer} ${styles.middleLayer}`} aria-hidden="true">
                <img src={src} alt="" width={width} height={height} decoding="async" />
              </span>
              <span className={`${styles.visualLayer} ${styles.foregroundLayer}`} aria-hidden="true">
                <img src={src} alt="" width={width} height={height} decoding="async" />
              </span>

              {motionPath ? (
                <span className={styles.pathLayer} aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d={motionPath} pathLength="1" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <i style={{ offsetPath: `path("${motionPath}")` }} />
                </span>
              ) : null}

              {motionProfile.ripple ? <span className={styles.ripple} aria-hidden="true" /> : null}
              {motionPath || motionProfile.ripple ? <span className={styles.focusNode} aria-hidden="true" /> : null}
            </>
          ) : null}
        </>
      )}
    </div>
  );
}
