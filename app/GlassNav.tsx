"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import styles from "./glass-nav.module.css";

export type GlassNavItem = {
  label: string;
  shortLabel?: string;
  href: string;
};

type GlassNavProps = {
  items: readonly GlassNavItem[];
  activeHref: string;
  ariaLabel?: string;
};

type Slot = { x: number; width: number; center: number };

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function GlassNav({ items, activeHref, ariaLabel = "主导航" }: GlassNavProps) {
  const initialIndex = useMemo(
    () => Math.max(0, items.findIndex((item) => item.href === activeHref)),
    [activeHref, items],
  );
  const navRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const slotsRef = useRef<Slot[]>([]);
  const railRectRef = useRef<DOMRect | null>(null);
  const pointerIdRef = useRef<number | null>(null);
  const grabOffsetRef = useRef(0);
  const lensXRef = useRef(0);
  const dragTargetRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const previewRef = useRef(initialIndex);
  const [previewIndex, setPreviewIndex] = useState(initialIndex);
  const [isDragging, setIsDragging] = useState(false);

  const setLensPosition = useCallback((x: number, immediate = false) => {
    const rail = railRef.current;
    if (!rail) return;
    lensXRef.current = x;
    rail.style.setProperty("--lens-x", `${x}px`);
    if (immediate) rail.style.setProperty("--lens-ease", "0ms");
    else rail.style.removeProperty("--lens-ease");
  }, []);

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const railRect = rail.getBoundingClientRect();
    const slots = linkRefs.current
      .map((link) => {
        const rect = link?.getBoundingClientRect();
        if (!rect) return null;
        const x = rect.left - railRect.left;
        return { x, width: rect.width, center: x + rect.width / 2 };
      })
      .filter((slot): slot is Slot => Boolean(slot));

    if (slots.length !== items.length) return;
    slotsRef.current = slots;
    railRectRef.current = railRect;
    rail.style.setProperty("--lens-width", `${slots[0].width}px`);
    const target = slots[previewRef.current] ?? slots[0];
    setLensPosition(target.x);
  }, [items.length, setLensPosition]);

  useEffect(() => {
    measure();
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    void document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    const updateScroll = () => {
      scrollFrameRef.current = null;
      const progress = clamp(window.scrollY / 260, 0, 1);
      navRef.current?.style.setProperty("--nav-collapse", progress.toFixed(3));
    };
    const onScroll = () => {
      if (scrollFrameRef.current === null) {
        scrollFrameRef.current = window.requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollFrameRef.current !== null) cancelAnimationFrame(scrollFrameRef.current);
    };
  }, []);

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
  }, []);

  const nearestSlot = useCallback((center: number) => {
    let result = 0;
    let distance = Number.POSITIVE_INFINITY;
    slotsRef.current.forEach((slot, index) => {
      const nextDistance = Math.abs(slot.center - center);
      if (nextDistance < distance) {
        result = index;
        distance = nextDistance;
      }
    });
    return result;
  }, []);

  const flushDrag = useCallback(() => {
    frameRef.current = null;
    const slots = slotsRef.current;
    if (!slots.length) return;
    const width = slots[0].width;
    const minX = slots[0].x;
    const maxX = slots[slots.length - 1].x;
    const nextX = clamp(dragTargetRef.current, minX, maxX);
    setLensPosition(nextX, true);
    const index = nearestSlot(nextX + width / 2);
    if (index !== previewRef.current) {
      previewRef.current = index;
      setPreviewIndex(index);
    }
  }, [nearestSlot, setLensPosition]);

  const scheduleDrag = useCallback((x: number) => {
    dragTargetRef.current = x;
    if (frameRef.current === null) frameRef.current = requestAnimationFrame(flushDrag);
  }, [flushDrag]);

  const snapTo = useCallback((index: number) => {
    const slot = slotsRef.current[index];
    if (!slot) return;
    previewRef.current = index;
    setPreviewIndex(index);
    setLensPosition(slot.x);
  }, [setLensPosition]);

  const finishDrag = (navigate: boolean) => {
    const targetIndex = previewRef.current;
    pointerIdRef.current = null;
    setIsDragging(false);
    snapTo(targetIndex);
    if (navigate) window.setTimeout(() => linkRefs.current[targetIndex]?.click(), 120);
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary || event.pointerType === "touch") return;
    event.preventDefault();
    measure();
    const railRect = railRef.current?.getBoundingClientRect();
    if (!railRect) return;
    railRectRef.current = railRect;
    pointerIdRef.current = event.pointerId;
    grabOffsetRef.current = event.clientX - railRect.left - lensXRef.current;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current !== event.pointerId || !railRectRef.current) return;
    event.preventDefault();
    const localX = event.clientX - railRectRef.current.left - grabOffsetRef.current;
    scheduleDrag(localX);
    const width = slotsRef.current[0]?.width ?? 1;
    const glare = clamp(((event.clientX - railRectRef.current.left - lensXRef.current) / width) * 100, 14, 86);
    railRef.current?.style.setProperty("--pointer-x", `${glare}%`);
  };

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    finishDrag(true);
  };

  const handlePointerCancel = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    finishDrag(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let target = previewIndex;
    if (event.key === "ArrowLeft") target = Math.max(0, previewIndex - 1);
    else if (event.key === "ArrowRight") target = Math.min(items.length - 1, previewIndex + 1);
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = items.length - 1;
    else if (event.key === "Escape") target = initialIndex;
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      linkRefs.current[previewIndex]?.click();
      return;
    } else return;
    event.preventDefault();
    snapTo(target);
  };

  return (
    <nav ref={navRef} className={styles.nav} aria-label={ariaLabel}>
      <div
        ref={railRef}
        className={`${styles.rail} glass-surface`}
        data-glass-tone="ink"
        data-dragging={isDragging || undefined}
      >
        <span className={styles.lens} aria-hidden="true" />
        <div className={styles.items}>
          {items.map((item, index) => (
            <Link
              ref={(node) => { linkRefs.current[index] = node; }}
              href={item.href}
              key={item.href}
              aria-current={item.href === activeHref ? "page" : undefined}
              data-preview={index === previewIndex || undefined}
              onClick={() => snapTo(index)}
            >
              {item.label}
            </Link>
          ))}
        </div>
        <button
          className={styles.dragHandle}
          type="button"
          role="slider"
          aria-label="拖动切换栏目"
          aria-orientation="horizontal"
          aria-valuemin={1}
          aria-valuemax={items.length}
          aria-valuenow={previewIndex + 1}
          aria-valuetext={items[previewIndex]?.label}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onKeyDown={handleKeyDown}
        />
      </div>

      <div className={`${styles.mobileBar} glass-surface`} data-glass-tone="ink">
        {items.map((item) => (
          <Link
            href={item.href}
            key={item.href}
            aria-current={item.href === activeHref ? "page" : undefined}
          >
            <span>{item.shortLabel ?? item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
