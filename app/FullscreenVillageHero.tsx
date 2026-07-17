"use client";

import { useReducedMotion } from "framer-motion";
import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { useImagePreload, useVisibilityPause } from "./AnimatedImageHero";
import { siteAssetPath } from "./site-path";
import styles from "./fullscreen-village-hero.module.css";

const CAMERA_MS = 22_000;
const FADE_MS = 500;
const REDUCED_FADE_MS = 200;
const PANEL_DELAY_MS = 250;
const PANEL_MS = 720;
const ROAD_CYCLE_MS = 8_500;
const ROAD_TRAVEL_MS = 4_600;

const FAR_MASK = "M880 0H1920V190 C1740 162 1650 167 1540 151 C1450 138 1370 96 1260 105 C1140 112 1065 157 965 168 L880 180Z";
const MID_MASK = "M610 150 C760 132 890 160 1010 160 C1160 160 1340 145 1510 170 L1640 330 C1450 300 1280 332 1110 375 C950 366 785 355 630 330Z";
const NEAR_MASK = "M0 75 C145 95 300 105 425 118 C560 132 670 170 755 225 C805 285 820 350 855 416 H0Z";
const ROAD_PATH = "M876 414 C852 370 818 340 773 316 C735 295 716 270 729 247 C742 229 760 221 784 214";

type Point = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
const easeInOutSine = (value: number) => -(Math.cos(Math.PI * clamp(value, 0, 1)) - 1) / 2;
const easeOutQuart = (value: number) => 1 - Math.pow(1 - clamp(value, 0, 1), 4);

function cameraKeyframe(progress: number) {
  const frames = [
    { at: 0, x: 0.55, y: 0, scale: 1.03 },
    { at: 0.5, x: 0, y: 0, scale: 1.055 },
    { at: 0.8, x: -0.65, y: -0.18, scale: 1.063 },
    { at: 1, x: 0.55, y: 0, scale: 1.03 },
  ];
  const nextIndex = frames.findIndex((frame) => frame.at >= progress);
  const endIndex = nextIndex <= 0 ? 1 : nextIndex;
  const start = frames[endIndex - 1];
  const end = frames[endIndex];
  const local = easeInOutSine((progress - start.at) / Math.max(end.at - start.at, 0.001));
  return {
    x: lerp(start.x, end.x, local),
    y: lerp(start.y, end.y, local),
    scale: lerp(start.scale, end.scale, local),
  };
}

function usePointerParallax(rootRef: RefObject<HTMLElement | null>, enabled: boolean) {
  const targetRef = useRef<Point>({ x: 0, y: 0 });
  const currentRef = useRef<Point>({ x: 0, y: 0 });
  const mobileRef = useRef(false);
  const scrollProgressRef = useRef(0);
  const roadRequestRef = useRef(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    let resizeTimer: number | null = null;
    let scrollTimer: number | null = null;
    let lastRoadRequest = -Infinity;

    const updateMobile = () => {
      mobileRef.current = window.innerWidth <= 768 || window.matchMedia("(pointer: coarse)").matches;
      if (mobileRef.current) targetRef.current = { x: 0, y: 0 };
    };

    const updateScroll = () => {
      const rect = node.getBoundingClientRect();
      scrollProgressRef.current = clamp(-rect.top / Math.max(rect.height * 0.72, 1), 0, 1);
    };

    const handleResize = () => {
      if (resizeTimer !== null) return;
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        updateMobile();
        updateScroll();
      }, 90);
    };

    const handleScroll = () => {
      if (scrollTimer !== null) return;
      scrollTimer = window.setTimeout(() => {
        scrollTimer = null;
        updateScroll();
      }, 40);
    };

    const handlePointerMove = (event: globalThis.PointerEvent) => {
      if (!enabled || mobileRef.current || event.pointerType === "touch") return;
      const rect = node.getBoundingClientRect();
      const localX = clamp((event.clientX - rect.left) / Math.max(rect.width, 1), 0, 1);
      const localY = clamp((event.clientY - rect.top) / Math.max(rect.height, 1), 0, 1);
      targetRef.current = {
        x: clamp(localX * 2 - 1, -1, 1),
        y: clamp(localY * 2 - 1, -1, 1),
      };

      const nearRoad = localX > 0.3 && localX < 0.62 && localY > 0.54 && localY < 0.96;
      if (nearRoad && performance.now() - lastRoadRequest > 5_500) {
        lastRoadRequest = performance.now();
        roadRequestRef.current = true;
      }
    };

    const handlePointerLeave = () => {
      targetRef.current = { x: 0, y: 0 };
    };

    updateMobile();
    updateScroll();
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    node.addEventListener("pointermove", handlePointerMove, { passive: true });
    node.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      node.removeEventListener("pointermove", handlePointerMove);
      node.removeEventListener("pointerleave", handlePointerLeave);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
    };
  }, [enabled, rootRef]);

  return { targetRef, currentRef, mobileRef, scrollProgressRef, roadRequestRef };
}

export function FullscreenVillageHero({
  src,
  alt,
  active,
  children,
}: {
  src: string;
  alt: string;
  active: boolean;
  children: ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const roadPathRef = useRef<SVGPathElement>(null);
  const roadDotRef = useRef<SVGCircleElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const activeElapsedRef = useRef(0);
  const fadeRef = useRef(0);
  const manualRoadElapsedRef = useRef(-1);
  const reduceMotion = Boolean(useReducedMotion());
  const resolvedSrc = siteAssetPath(src);
  const status = useImagePreload(resolvedSrc);
  const running = useVisibilityPause(rootRef, active);
  const inputs = usePointerParallax(rootRef, running && !reduceMotion);

  useEffect(() => {
    activeElapsedRef.current = 0;
    fadeRef.current = 0;
    manualRoadElapsedRef.current = -1;
    const node = rootRef.current;
    if (node) {
      node.style.setProperty("--scene-opacity", "0");
      node.style.setProperty("--panel-opacity", "0");
    }
  }, [src]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || status === "loading" || !running) return;

    if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
    let lastFrame: number | null = null;
    let roadLength = 0;
    const fadeStart = fadeRef.current;
    const fadeDuration = Math.max(16, (reduceMotion ? REDUCED_FADE_MS : FADE_MS) * Math.max(0.08, 1 - fadeStart));
    let fadeElapsed = 0;

    const setPart = (index: number, value: number) => {
      node.style.setProperty(`--panel-part-${index}`, value.toFixed(4));
      node.style.setProperty(`--panel-part-${index}-y`, `${((1 - value) * 10).toFixed(3)}px`);
    };

    const updateRoad = (elapsed: number, delta: number) => {
      const dot = roadDotRef.current;
      const path = roadPathRef.current;
      if (!dot || !path || reduceMotion) return;
      if (!roadLength) roadLength = path.getTotalLength();

      if (inputs.roadRequestRef.current) {
        inputs.roadRequestRef.current = false;
        manualRoadElapsedRef.current = 0;
      } else if (manualRoadElapsedRef.current >= 0) {
        manualRoadElapsedRef.current += delta;
      }

      const automaticPhase = (elapsed % ROAD_CYCLE_MS) / ROAD_CYCLE_MS;
      const automaticProgress = clamp((automaticPhase - 0.08) / (ROAD_TRAVEL_MS / ROAD_CYCLE_MS), 0, 1);
      const automaticVisible = automaticPhase >= 0.08
        && automaticPhase <= 0.08 + ROAD_TRAVEL_MS / ROAD_CYCLE_MS;
      const automaticOpacity = automaticVisible ? Math.sin(Math.PI * automaticProgress) * 0.78 : 0;

      const manualProgress = clamp(manualRoadElapsedRef.current / ROAD_TRAVEL_MS, 0, 1);
      const manualVisible = manualRoadElapsedRef.current >= 0 && manualRoadElapsedRef.current <= ROAD_TRAVEL_MS;
      const manualOpacity = manualVisible ? Math.sin(Math.PI * manualProgress) * 0.86 : 0;
      if (manualRoadElapsedRef.current > ROAD_TRAVEL_MS) manualRoadElapsedRef.current = -1;

      const useManual = manualOpacity > automaticOpacity;
      const progress = useManual ? manualProgress : automaticProgress;
      const opacity = Math.max(automaticOpacity, manualOpacity);
      const point = path.getPointAtLength(roadLength * progress);
      dot.setAttribute("cx", point.x.toFixed(2));
      dot.setAttribute("cy", point.y.toFixed(2));
      dot.style.opacity = opacity.toFixed(3);
    };

    const tick = (now: number) => {
      const delta = lastFrame === null ? 16.667 : clamp(now - lastFrame, 0, 50);
      lastFrame = now;
      activeElapsedRef.current += delta;
      fadeElapsed += delta;

      const elapsed = activeElapsedRef.current;
      const mobile = inputs.mobileRef.current;
      const motionScale = mobile ? 0.35 : 1;
      const scroll = inputs.scrollProgressRef.current;
      const target = inputs.targetRef.current;
      const current = inputs.currentRef.current;
      const follow = 1 - Math.pow(1 - 0.055, delta / 16.667);
      current.x = lerp(current.x, target.x, follow);
      current.y = lerp(current.y, target.y, follow);

      const fadeProgress = easeOutQuart(fadeElapsed / fadeDuration);
      fadeRef.current = lerp(fadeStart, 1, fadeProgress);
      const panelProgress = easeOutQuart((elapsed - PANEL_DELAY_MS) / PANEL_MS);
      const sceneOpacity = fadeRef.current * (1 - scroll * 0.14);
      const panelOpacity = panelProgress * (1 - scroll * 0.92);

      node.style.setProperty("--scene-opacity", sceneOpacity.toFixed(4));
      node.style.setProperty("--panel-opacity", panelOpacity.toFixed(4));
      node.style.setProperty("--panel-y", `${((1 - panelProgress) * 18 - scroll * 25).toFixed(3)}px`);
      [0, 80, 160, 240].forEach((delay, index) => {
        setPart(index, easeOutQuart((elapsed - PANEL_DELAY_MS - delay) / 620));
      });

      if (reduceMotion) {
        node.style.setProperty("--camera-x", "0%");
        node.style.setProperty("--camera-y", "0%");
        node.style.setProperty("--camera-scale", "1");
        node.style.setProperty("--far-x", "0px");
        node.style.setProperty("--far-y", "0px");
        node.style.setProperty("--mid-x", "0px");
        node.style.setProperty("--mid-y", "0px");
        node.style.setProperty("--near-x", "0px");
        node.style.setProperty("--near-y", "0px");
        node.style.setProperty("--mist-x", "0px");
        node.style.setProperty("--mist-opacity", "0");
        node.style.setProperty("--warm-opacity", "0");
        if (fadeRef.current < 0.999 || panelProgress < 0.999) {
          animationFrameRef.current = requestAnimationFrame(tick);
        } else {
          animationFrameRef.current = null;
        }
        return;
      }

      const camera = cameraKeyframe((elapsed % CAMERA_MS) / CAMERA_MS);
      const cameraScale = 1 + (camera.scale - 1) * motionScale + scroll * (mobile ? 0.004 : 0.015);
      node.style.setProperty("--camera-x", `${(camera.x * motionScale).toFixed(4)}%`);
      node.style.setProperty("--camera-y", `${(camera.y * motionScale).toFixed(4)}%`);
      node.style.setProperty("--camera-scale", Math.min(cameraScale, mobile ? 1.018 : 1.078).toFixed(5));

      if (mobile) {
        node.style.setProperty("--far-x", "0px");
        node.style.setProperty("--far-y", "0px");
        node.style.setProperty("--mid-x", "0px");
        node.style.setProperty("--mid-y", "0px");
        node.style.setProperty("--near-x", "0px");
        node.style.setProperty("--near-y", "0px");
        node.style.setProperty("--mist-x", "0px");
        node.style.setProperty("--mist-opacity", "0");
        node.style.setProperty("--warm-opacity", "0");
        if (roadDotRef.current) roadDotRef.current.style.opacity = "0";
        animationFrameRef.current = requestAnimationFrame(tick);
        return;
      }

      const farIdleX = Math.sin((elapsed / 19_000) * Math.PI * 2) * 0.7 * motionScale;
      const farIdleY = Math.cos((elapsed / 22_000) * Math.PI * 2) * 0.25 * motionScale;
      const midIdleX = Math.sin((elapsed / 21_000) * Math.PI * 2 + 0.8) * 0.45 * motionScale;
      const nearIdleX = Math.sin((elapsed / 20_000) * Math.PI * 2 + 1.4) * 1.2;
      const nearIdleY = Math.cos((elapsed / 23_000) * Math.PI * 2 + 0.4) * 0.35;

      node.style.setProperty("--far-x", `${(-current.x * 2.2 * motionScale + farIdleX).toFixed(3)}px`);
      node.style.setProperty("--far-y", `${(-current.y * 1.5 * motionScale + farIdleY).toFixed(3)}px`);
      node.style.setProperty("--mid-x", `${(-current.x * 4.3 * motionScale + midIdleX).toFixed(3)}px`);
      node.style.setProperty("--mid-y", `${(-current.y * 2.7 * motionScale).toFixed(3)}px`);
      node.style.setProperty("--near-x", `${(-current.x * 6.5 * motionScale + nearIdleX).toFixed(3)}px`);
      node.style.setProperty("--near-y", `${(-current.y * 3.6 * motionScale + nearIdleY).toFixed(3)}px`);
      node.style.setProperty("--mist-x", `${(Math.sin((elapsed / 19_000) * Math.PI * 2) * 2.8 * motionScale).toFixed(3)}px`);
      node.style.setProperty("--mist-opacity", (0.035 + (Math.sin((elapsed / 19_000) * Math.PI * 2 - 0.5) + 1) * 0.02).toFixed(4));
      node.style.setProperty("--warm-opacity", (0.04 + (Math.sin((elapsed / 12_500) * Math.PI * 2) + 1) * 0.03).toFixed(4));

      updateRoad(elapsed, delta);
      animationFrameRef.current = requestAnimationFrame(tick);
    };

    animationFrameRef.current = requestAnimationFrame(tick);
    return () => {
      if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
      lastFrame = null;
    };
  }, [inputs, reduceMotion, running, status]);

  const rootStyle = {
    "--scene-opacity": 0,
    "--panel-opacity": 0,
  } as CSSProperties;

  return (
    <div
      ref={rootRef}
      className={styles.root}
      style={rootStyle}
      data-running={running ? "true" : "false"}
      data-status={status}
      aria-busy={status === "loading"}
    >
      <div className={styles.scene}>
        {status === "error" ? (
          <span className={styles.fallback} role="img" aria-label={alt} />
        ) : (
          <div className={styles.camera}>
            <svg className={styles.base} viewBox="0 0 1920 416" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt}>
              <title>{alt}</title>
              <image href={resolvedSrc} width="1920" height="416" preserveAspectRatio="none" />
            </svg>

            <svg className={`${styles.layer} ${styles.farLayer}`} viewBox="0 0 1920 416" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <filter id="village-mask-soft-far"><feGaussianBlur stdDeviation="10" /></filter>
                <mask id="village-mask-far"><path d={FAR_MASK} fill="white" filter="url(#village-mask-soft-far)" /></mask>
              </defs>
              <image href={resolvedSrc} width="1920" height="416" preserveAspectRatio="none" mask="url(#village-mask-far)" />
            </svg>

            <svg className={`${styles.layer} ${styles.midLayer}`} viewBox="0 0 1920 416" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <filter id="village-mask-soft-mid"><feGaussianBlur stdDeviation="9" /></filter>
                <mask id="village-mask-mid"><path d={MID_MASK} fill="white" filter="url(#village-mask-soft-mid)" /></mask>
              </defs>
              <image href={resolvedSrc} width="1920" height="416" preserveAspectRatio="none" mask="url(#village-mask-mid)" />
            </svg>

            <svg className={`${styles.layer} ${styles.nearLayer}`} viewBox="0 0 1920 416" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <filter id="village-mask-soft-near"><feGaussianBlur stdDeviation="8" /></filter>
                <mask id="village-mask-near"><path d={NEAR_MASK} fill="white" filter="url(#village-mask-soft-near)" /></mask>
              </defs>
              <image href={resolvedSrc} width="1920" height="416" preserveAspectRatio="none" mask="url(#village-mask-near)" />
            </svg>

            <svg className={styles.atmosphere} viewBox="0 0 1920 416" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <radialGradient id="village-mist" cx="50%" cy="50%" rx="50%" ry="50%">
                  <stop offset="0" stopColor="#e7eee8" stopOpacity="0.58" />
                  <stop offset="1" stopColor="#e7eee8" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="village-warmth" cx="50%" cy="50%" rx="50%" ry="50%">
                  <stop offset="0" stopColor="#e6c182" stopOpacity="0.72" />
                  <stop offset="1" stopColor="#e6c182" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g className={styles.mistGroup}>
                <ellipse cx="1260" cy="135" rx="430" ry="70" fill="url(#village-mist)" />
                <ellipse cx="1030" cy="165" rx="280" ry="48" fill="url(#village-mist)" />
              </g>
              <ellipse className={styles.warmLight} cx="980" cy="245" rx="360" ry="105" fill="url(#village-warmth)" />
            </svg>

            <svg className={styles.road} viewBox="0 0 1920 416" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path ref={roadPathRef} d={ROAD_PATH} fill="none" stroke="transparent" />
              <circle ref={roadDotRef} cx="876" cy="414" r="0.7" fill="#d8ae69" />
            </svg>
          </div>
        )}
      </div>

      <span className={styles.readabilityMask} aria-hidden="true" />
      <aside className={styles.panel}>{children}</aside>
    </div>
  );
}
