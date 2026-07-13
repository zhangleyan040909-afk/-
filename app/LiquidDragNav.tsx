"use client";

import Link from "next/link";
import { animate, motion, useMotionValue, useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import styles from "./home.module.css";

type NavItem = {
  label: string;
  href: string;
};

type LiquidDragNavProps = {
  items: readonly NavItem[];
};

type NavSlot = {
  x: number;
  width: number;
  center: number;
};

const SNAP_EASE = [0.16, 1, 0.3, 1] as const;

export function LiquidDragNav({ items }: LiquidDragNavProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const slotsRef = useRef<NavSlot[]>([]);
  const railRectRef = useRef<DOMRect | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const grabOffsetRef = useRef(0);
  const activeIndexRef = useRef(0);
  const previewIndexRef = useRef(0);
  const draggingRef = useRef(false);
  const snapControlRef = useRef<{ stop: () => void } | null>(null);
  const navigateTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const lensX = useMotionValue(6);
  const lensWidth = useMotionValue(88);
  const lensScaleX = useMotionValue(1);
  const reduceMotion = useReducedMotion();

  const setPreview = useCallback((index: number) => {
    previewIndexRef.current = index;
    setPreviewIndex(index);
  }, []);

  const stopSnap = useCallback(() => {
    snapControlRef.current?.stop();
    snapControlRef.current = null;
  }, []);

  const snapTo = useCallback((index: number, animateSnap = true) => {
    const slot = slotsRef.current[index];
    if (!slot) return;

    stopSnap();
    if (reduceMotion || !animateSnap) {
      lensX.set(slot.x);
      lensWidth.set(slot.width);
      lensScaleX.set(1);
      return;
    }

    snapControlRef.current = animate(lensX, slot.x, {
      duration: 0.24,
      ease: SNAP_EASE,
    });
    animate(lensWidth, slot.width, { duration: 0.2, ease: SNAP_EASE });
    animate(lensScaleX, 1, { duration: 0.18, ease: "easeOut" });
  }, [lensScaleX, lensWidth, lensX, reduceMotion, stopSnap]);

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;

    const railRect = rail.getBoundingClientRect();
    const slots = linkRefs.current.map((link) => {
      const rect = link?.getBoundingClientRect();
      if (!rect) return null;
      const x = rect.left - railRect.left;
      return { x, width: rect.width, center: x + rect.width / 2 };
    }).filter((slot): slot is NavSlot => slot !== null);

    if (slots.length !== items.length) return;
    railRectRef.current = railRect;
    slotsRef.current = slots;

    if (!draggingRef.current) {
      const target = slots[previewIndexRef.current] ?? slots[0];
      lensX.set(target.x);
      lensWidth.set(target.width);
    }
  }, [items.length, lensWidth, lensX]);

  useEffect(() => {
    measure();
    const rail = railRef.current;
    if (!rail) return;

    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    void document.fonts?.ready.then(measure);

    return () => {
      observer.disconnect();
      stopSnap();
      if (navigateTimerRef.current !== null) window.clearTimeout(navigateTimerRef.current);
    };
  }, [measure, stopSnap]);

  const nearestSlot = (lensCenter: number) => {
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    slotsRef.current.forEach((slot, index) => {
      const distance = Math.abs(slot.center - lensCenter);
      if (distance < closestDistance) {
        closestIndex = index;
        closestDistance = distance;
      }
    });
    return closestIndex;
  };

  const finishDrag = (targetIndex: number, navigate: boolean) => {
    draggingRef.current = false;
    pointerIdRef.current = null;
    setIsDragging(false);
    setPreview(targetIndex);
    snapTo(targetIndex);

    if (!navigate) return;
    activeIndexRef.current = targetIndex;
    setActiveIndex(targetIndex);
    if (navigateTimerRef.current !== null) window.clearTimeout(navigateTimerRef.current);
    navigateTimerRef.current = window.setTimeout(() => {
      linkRefs.current[targetIndex]?.click();
    }, reduceMotion ? 0 : 130);
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary) return;
    event.preventDefault();
    event.stopPropagation();
    stopSnap();
    measure();

    const railRect = railRef.current?.getBoundingClientRect();
    if (!railRect) return;

    railRectRef.current = railRect;
    pointerIdRef.current = event.pointerId;
    grabOffsetRef.current = event.clientX - railRect.left - lensX.get();
    draggingRef.current = true;
    setIsDragging(true);
    lensScaleX.set(reduceMotion ? 1 : 1.03);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (!draggingRef.current || pointerIdRef.current !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();

    const railRect = railRectRef.current;
    const slots = slotsRef.current;
    if (!railRect || slots.length === 0) return;

    const width = lensWidth.get();
    const minX = slots[0].x;
    const maxX = slots[slots.length - 1].x + slots[slots.length - 1].width - width;
    const rawX = event.clientX - railRect.left - grabOffsetRef.current;
    const nextX = Math.max(minX, Math.min(maxX, rawX));
    lensX.set(nextX);

    const index = nearestSlot(nextX + width / 2);
    if (index !== previewIndexRef.current) setPreview(index);

    const localPointer = Math.max(12, Math.min(88, ((event.clientX - railRect.left - nextX) / width) * 100));
    lensRef.current?.style.setProperty("--glare-x", `${localPointer}%`);
  };

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    finishDrag(previewIndexRef.current, true);
  };

  const handlePointerCancel = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    event.stopPropagation();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    finishDrag(activeIndexRef.current, false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let targetIndex = previewIndex;
    if (event.key === "ArrowLeft") targetIndex = Math.max(0, previewIndex - 1);
    else if (event.key === "ArrowRight") targetIndex = Math.min(items.length - 1, previewIndex + 1);
    else if (event.key === "Home") targetIndex = 0;
    else if (event.key === "End") targetIndex = items.length - 1;
    else if (event.key === "Escape") targetIndex = activeIndex;
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activeIndexRef.current = previewIndex;
      setActiveIndex(previewIndex);
      linkRefs.current[previewIndex]?.click();
      return;
    } else return;

    event.preventDefault();
    setPreview(targetIndex);
    snapTo(targetIndex);
  };

  return (
    <div ref={railRef} className={styles.liquidNav} data-dragging={isDragging || undefined}>
      <motion.span
        ref={lensRef}
        className={styles.navLens}
        style={{ x: lensX, width: lensWidth, scaleX: lensScaleX }}
        aria-hidden="true"
      />

      <div className={styles.navItems}>
        {items.map((item, index) => (
          <Link
            ref={(node) => { linkRefs.current[index] = node; }}
            href={item.href}
            key={item.href}
            aria-current={index === activeIndex ? "page" : undefined}
            onClick={() => {
              activeIndexRef.current = index;
              setActiveIndex(index);
              setPreview(index);
              snapTo(index);
            }}
          >
            <span className={styles.navLabel}>{item.label}</span>
          </Link>
        ))}
      </div>

      <motion.button
        className={styles.navDragHandle}
        type="button"
        role="slider"
        tabIndex={0}
        aria-label="拖动切换栏目"
        aria-valuemin={1}
        aria-valuemax={items.length}
        aria-valuenow={previewIndex + 1}
        aria-valuetext={items[previewIndex]?.label}
        style={{ x: lensX, width: lensWidth }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}
