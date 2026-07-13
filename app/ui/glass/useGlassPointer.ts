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
  const pendingRef = useRef<PendingFrame | null>(null);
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
  }, []);

  const queue = useCallback(
    (next: PendingFrame) => {
      pendingRef.current = next;
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = requestAnimationFrame(flush);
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

      const rect = element.getBoundingClientRect();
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
      queue({
        element,
        localX: 50,
        localY: 20,
        shiftX: 0,
        shiftY: 0,
        active: false,
      });
    },
    [queue],
  );

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = null;
      pendingRef.current = null;
    },
    [],
  );

  return { trackPointer, resetPointer };
}
