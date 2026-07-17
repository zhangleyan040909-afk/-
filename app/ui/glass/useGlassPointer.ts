"use client";

import { useCallback, useEffect, useRef } from "react";

export type GlassPointerTarget = HTMLElement;

export interface UseGlassPointerOptions {
  /** Maximum pointer-follow translation in CSS pixels. Values are clamped to 3px. */
  maxShift?: number;
}

export interface GlassPointerController {
  trackPointer: (
    element: GlassPointerTarget,
    clientX: number,
    clientY: number,
    pointerType?: string,
  ) => void;
  resetPointer: (element: GlassPointerTarget) => void;
}

interface PendingFrame {
  element: GlassPointerTarget;
  localX: number;
  localY: number;
  shiftX: number;
  shiftY: number;
  active: boolean;
}

/**
 * Drives glass highlights through CSS variables without causing React renders.
 * Every new pointer sample replaces the previous pending animation frame.
 */
export function useGlassPointer(
  { maxShift = 3 }: UseGlassPointerOptions = {},
): GlassPointerController {
  const frameRef = useRef<number | null>(null);
  const returnFrameRef = useRef<number | null>(null);
  const pendingRef = useRef<PendingFrame | null>(null);
  const lastFrameRef = useRef<PendingFrame | null>(null);
  const rectCacheRef = useRef<{ element: GlassPointerTarget; rect: DOMRect } | null>(null);
  const safeShift = Math.min(3, Math.max(0, maxShift));

  const flush = useCallback(() => {
    const pending = pendingRef.current;
    frameRef.current = null;
    if (!pending) return;

    const { element, localX, localY, shiftX, shiftY, active } = pending;
    element.style.setProperty("--glass-local-x", `${localX.toFixed(2)}%`);
    element.style.setProperty("--glass-local-y", `${localY.toFixed(2)}%`);
    element.style.setProperty("--glass-shift-x", `${shiftX.toFixed(2)}px`);
    element.style.setProperty("--glass-shift-y", `${shiftY.toFixed(2)}px`);
    element.style.setProperty("--glass-pointer-active", active ? "1" : "0");
    lastFrameRef.current = pending;
  }, []);

  const queue = useCallback(
    (next: PendingFrame) => {
      pendingRef.current = next;
      if (frameRef.current === null) frameRef.current = requestAnimationFrame(flush);
    },
    [flush],
  );

  const trackPointer = useCallback(
    (
      element: GlassPointerTarget,
      clientX: number,
      clientY: number,
      pointerType?: string,
    ) => {
      if (pointerType === "touch") return;

      if (returnFrameRef.current !== null) {
        cancelAnimationFrame(returnFrameRef.current);
        returnFrameRef.current = null;
      }

      let cached = rectCacheRef.current;
      if (!cached || cached.element !== element) {
        cached = { element, rect: element.getBoundingClientRect() };
        rectCacheRef.current = cached;
      }
      const { rect } = cached;
      if (rect.width <= 0 || rect.height <= 0) return;

      const normalizedX = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const normalizedY = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));

      queue({
        element,
        localX: normalizedX * 100,
        localY: normalizedY * 100,
        shiftX: (normalizedX * 2 - 1) * safeShift,
        shiftY: (normalizedY * 2 - 1) * safeShift,
        active: true,
      });
    },
    [queue, safeShift],
  );

  const resetPointer = useCallback(
    (element: GlassPointerTarget) => {
      if (rectCacheRef.current?.element === element) rectCacheRef.current = null;
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }

      if (returnFrameRef.current !== null) {
        cancelAnimationFrame(returnFrameRef.current);
      }

      const from = lastFrameRef.current?.element === element
        ? lastFrameRef.current
        : { element, localX: 50, localY: 20, shiftX: 0, shiftY: 0, active: false };
      const startedAt = performance.now();
      const settleMs = 220;

      const returnHome = (now: number) => {
        const elapsed = Math.min(settleMs, now - startedAt);
        const progress = elapsed / settleMs;
        /* Critically damped-feeling return: fast response, no overshoot. */
        const eased = 1 - Math.exp(-6.2 * progress);
        const next: PendingFrame = {
          element,
          localX: from.localX + (50 - from.localX) * eased,
          localY: from.localY + (20 - from.localY) * eased,
          shiftX: from.shiftX * (1 - eased),
          shiftY: from.shiftY * (1 - eased),
          active: false,
        };

        pendingRef.current = next;
        const { localX, localY, shiftX, shiftY } = next;
        element.style.setProperty("--glass-local-x", `${localX.toFixed(2)}%`);
        element.style.setProperty("--glass-local-y", `${localY.toFixed(2)}%`);
        element.style.setProperty("--glass-shift-x", `${shiftX.toFixed(2)}px`);
        element.style.setProperty("--glass-shift-y", `${shiftY.toFixed(2)}px`);
        element.style.setProperty("--glass-pointer-active", "0");
        lastFrameRef.current = next;

        if (elapsed < settleMs) {
          returnFrameRef.current = requestAnimationFrame(returnHome);
        } else {
          returnFrameRef.current = null;
          queue({ element, localX: 50, localY: 20, shiftX: 0, shiftY: 0, active: false });
        }
      };

      returnFrameRef.current = requestAnimationFrame(returnHome);
    },
    [queue],
  );

  useEffect(() => {
    const invalidateBounds = () => { rectCacheRef.current = null; };
    window.addEventListener("resize", invalidateBounds, { passive: true });
    window.addEventListener("scroll", invalidateBounds, { passive: true });
    return () => {
      window.removeEventListener("resize", invalidateBounds);
      window.removeEventListener("scroll", invalidateBounds);
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      if (returnFrameRef.current !== null) {
        cancelAnimationFrame(returnFrameRef.current);
      }
      frameRef.current = null;
      returnFrameRef.current = null;
      pendingRef.current = null;
      lastFrameRef.current = null;
      rectCacheRef.current = null;
    };
  }, []);

  return { trackPointer, resetPointer };
}
