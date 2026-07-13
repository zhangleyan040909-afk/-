"use client";

import { useEffect, useRef, type RefObject } from "react";
import styles from "./ambient-pointer.module.css";

type AmbientPointerProps = {
  scopeRef: RefObject<HTMLElement | null>;
};

type PointerState = {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  driftX: number;
  driftY: number;
  targetDriftX: number;
  targetDriftY: number;
  ornamentDriftX: number;
  ornamentDriftY: number;
  targetOrnamentDriftX: number;
  targetOrnamentDriftY: number;
};

export function AmbientPointer({ scopeRef }: AmbientPointerProps) {
  const rippleLayerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(hover: none), (pointer: coarse)");
    if (reduceMotion.matches || coarse.matches) return;

    const state: PointerState = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      targetX: window.innerWidth / 2,
      targetY: window.innerHeight / 2,
      driftX: 0,
      driftY: 0,
      targetDriftX: 0,
      targetDriftY: 0,
      ornamentDriftX: 0,
      ornamentDriftY: 0,
      targetOrnamentDriftX: 0,
      targetOrnamentDriftY: 0,
    };
    let frame: number | null = null;

    const flush = () => {
      frame = null;
      const lerp = 0.075;
      state.x += (state.targetX - state.x) * lerp;
      state.y += (state.targetY - state.y) * lerp;
      state.driftX += (state.targetDriftX - state.driftX) * 0.06;
      state.driftY += (state.targetDriftY - state.driftY) * 0.06;
      state.ornamentDriftX += (state.targetOrnamentDriftX - state.ornamentDriftX) * 0.055;
      state.ornamentDriftY += (state.targetOrnamentDriftY - state.ornamentDriftY) * 0.055;
      scope.style.setProperty("--cursor-x", `${state.x.toFixed(2)}px`);
      scope.style.setProperty("--cursor-y", `${state.y.toFixed(2)}px`);
      scope.style.setProperty("--drift-x", `${state.driftX.toFixed(2)}px`);
      scope.style.setProperty("--drift-y", `${state.driftY.toFixed(2)}px`);
      scope.style.setProperty("--ornament-drift-x", `${state.ornamentDriftX.toFixed(2)}px`);
      scope.style.setProperty("--ornament-drift-y", `${state.ornamentDriftY.toFixed(2)}px`);

      const remaining =
        Math.abs(state.targetX - state.x) +
        Math.abs(state.targetY - state.y) +
        Math.abs(state.targetDriftX - state.driftX) +
        Math.abs(state.targetDriftY - state.driftY) +
        Math.abs(state.targetOrnamentDriftX - state.ornamentDriftX) +
        Math.abs(state.targetOrnamentDriftY - state.ornamentDriftY);
      if (remaining > 0.12) frame = requestAnimationFrame(flush);
    };

    const schedule = () => {
      if (frame === null) frame = requestAnimationFrame(flush);
    };

    const handleMove = (event: globalThis.PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = event.target;
      if (!(target instanceof Node) || !scope.contains(target)) return;
      state.targetX = event.clientX;
      state.targetY = event.clientY;
      state.targetDriftX = ((event.clientX / window.innerWidth) * 2 - 1) * 3.8;
      state.targetDriftY = ((event.clientY / window.innerHeight) * 2 - 1) * 2.8;
      state.targetOrnamentDriftX = ((event.clientX / window.innerWidth) * 2 - 1) * 8.4;
      state.targetOrnamentDriftY = ((event.clientY / window.innerHeight) * 2 - 1) * 6.2;
      scope.style.setProperty("--cursor-opacity", "1");
      schedule();
    };

    const handleLeave = () => {
      state.targetX = window.innerWidth / 2;
      state.targetY = window.innerHeight / 2;
      state.targetDriftX = 0;
      state.targetDriftY = 0;
      state.targetOrnamentDriftX = 0;
      state.targetOrnamentDriftY = 0;
      scope.style.setProperty("--cursor-opacity", "0");
      schedule();
    };

    const handleDown = (event: globalThis.PointerEvent) => {
      if (event.pointerType === "touch") return;
      const target = event.target;
      if (!(target instanceof Node) || !scope.contains(target)) return;
      const layer = rippleLayerRef.current;
      if (!layer) return;
      for (let index = 0; index < 3; index += 1) {
        const ripple = document.createElement("i");
        ripple.className = styles.ripple;
        ripple.style.left = `${event.clientX}px`;
        ripple.style.top = `${event.clientY}px`;
        ripple.style.setProperty("--ripple-delay", `${index * 90}ms`);
        ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
        layer.appendChild(ripple);
      }
    };

    scope.addEventListener("pointermove", handleMove, { passive: true });
    scope.addEventListener("pointerleave", handleLeave, { passive: true });
    scope.addEventListener("pointerdown", handleDown, { passive: true });
    return () => {
      scope.removeEventListener("pointermove", handleMove);
      scope.removeEventListener("pointerleave", handleLeave);
      scope.removeEventListener("pointerdown", handleDown);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [scopeRef]);

  return (
    <>
      <span className={styles.aura} data-pointer-only aria-hidden="true" />
      <span ref={rippleLayerRef} className={styles.rippleLayer} data-pointer-only aria-hidden="true" />
    </>
  );
}
