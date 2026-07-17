"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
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
type PointerSample = { x: number; time: number };

const VELOCITY_WINDOW_MS = 96;
const MOMENTUM_HORIZON_MS = 172;
const FLING_THRESHOLD = 0.34;
const MAX_RELEASE_VELOCITY = 2.8;
const SPRING_OMEGA = 17;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function rubberBand(value: number, min: number, max: number) {
  if (value >= min && value <= max) return value;
  const edge = value < min ? min : max;
  const distance = value - edge;
  const softened = (distance * 0.28) / (1 + Math.abs(distance) / 88);
  return edge + softened;
}

export function GlassNav({ items, activeHref, ariaLabel = "主导航" }: GlassNavProps) {
  const activeIndex = useMemo(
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
  const dragFrameRef = useRef<number | null>(null);
  const snapFrameRef = useRef<number | null>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const pointerSamplesRef = useRef<PointerSample[]>([]);
  const previewRef = useRef(activeIndex);
  const activeIndexRef = useRef(activeIndex);
  const draggingRef = useRef(false);
  const preserveReleaseMotionRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const [previewIndex, setPreviewIndex] = useState(activeIndex);
  const [isDragging, setIsDragging] = useState(false);

  const cancelSnap = useCallback(() => {
    if (snapFrameRef.current !== null) {
      cancelAnimationFrame(snapFrameRef.current);
      snapFrameRef.current = null;
    }
  }, []);

  const setLensPosition = useCallback((x: number) => {
    const rail = railRef.current;
    if (!rail) return;
    lensXRef.current = x;
    rail.style.setProperty("--lens-x", `${x.toFixed(3)}px`);
  }, []);

  const setPreview = useCallback((index: number) => {
    if (index === previewRef.current) return;
    previewRef.current = index;
    setPreviewIndex(index);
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

  const animateTo = useCallback((index: number, initialVelocity = 0) => {
    const slot = slotsRef.current[index];
    if (!slot) return;
    cancelSnap();
    setPreview(index);

    const startX = lensXRef.current;
    const targetX = slot.x;
    if (reducedMotionRef.current || Math.abs(targetX - startX) < 0.1) {
      setLensPosition(targetX);
      return;
    }

    // Exact critically damped solution. Starting from the presentation value and
    // carrying the release velocity removes the seam between drag and settling.
    const displacement = startX - targetX;
    const velocityTerm = initialVelocity + SPRING_OMEGA * displacement;
    const startedAt = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.max(0, (now - startedAt) / 1000);
      const decay = Math.exp(-SPRING_OMEGA * elapsed);
      const nextX = targetX + (displacement + velocityTerm * elapsed) * decay;
      setLensPosition(nextX);
      if (Math.abs(nextX - targetX) <= 0.12 || elapsed >= 0.68) {
        setLensPosition(targetX);
        snapFrameRef.current = null;
        return;
      }
      snapFrameRef.current = requestAnimationFrame(tick);
    };
    snapFrameRef.current = requestAnimationFrame(tick);
  }, [cancelSnap, setLensPosition, setPreview]);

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
    const target = slots[previewRef.current] ?? slots[0];
    rail.style.setProperty("--lens-width", `${target.width}px`);
    if (!draggingRef.current) setLensPosition(target.x);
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
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      reducedMotionRef.current = media.matches;
      if (media.matches && snapFrameRef.current !== null) {
        cancelSnap();
        const slot = slotsRef.current[previewRef.current];
        if (slot) setLensPosition(slot.x);
      }
    };
    syncPreference();
    media.addEventListener("change", syncPreference);
    return () => media.removeEventListener("change", syncPreference);
  }, [cancelSnap, setLensPosition]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    if (draggingRef.current) return;
    previewRef.current = activeIndex;
    setPreviewIndex(activeIndex);
    animateTo(activeIndex);
  }, [activeIndex, animateTo]);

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
    cancelSnap();
    if (dragFrameRef.current !== null) cancelAnimationFrame(dragFrameRef.current);
  }, [cancelSnap]);

  const applyDragPosition = useCallback((rawX: number) => {
    dragFrameRef.current = null;
    const slots = slotsRef.current;
    if (!slots.length) return;
    const minX = slots[0].x;
    const maxX = slots[slots.length - 1].x;
    const nextX = rubberBand(rawX, minX, maxX);
    setLensPosition(nextX);
    setPreview(nearestSlot(clamp(nextX, minX, maxX) + slots[0].width / 2));
  }, [nearestSlot, setLensPosition, setPreview]);

  const scheduleDrag = useCallback((x: number) => {
    dragTargetRef.current = x;
    if (dragFrameRef.current === null) {
      dragFrameRef.current = requestAnimationFrame(() => applyDragPosition(dragTargetRef.current));
    }
  }, [applyDragPosition]);

  const recordPointerSample = useCallback((x: number, time: number) => {
    const samples = pointerSamplesRef.current;
    const last = samples[samples.length - 1];
    if (last && time < last.time) samples.length = 0;
    if (!last || time > last.time || x !== last.x) samples.push({ x, time });
    const cutoff = time - VELOCITY_WINDOW_MS;
    while (samples.length > 2 && samples[0].time < cutoff) samples.shift();
    if (samples.length > 8) samples.splice(0, samples.length - 8);
  }, []);

  const releaseVelocity = useCallback(() => {
    const samples = pointerSamplesRef.current;
    if (samples.length < 2) return 0;
    const last = samples[samples.length - 1];
    let first = samples[0];
    for (let index = samples.length - 2; index >= 0; index -= 1) {
      if (last.time - samples[index].time >= 28) {
        first = samples[index];
        break;
      }
    }
    const duration = last.time - first.time;
    if (duration <= 0) return 0;
    return clamp((last.x - first.x) / duration, -MAX_RELEASE_VELOCITY, MAX_RELEASE_VELOCITY);
  }, []);

  const localPointerX = useCallback((clientX: number) => {
    if (!railRectRef.current) return lensXRef.current;
    return clientX - railRectRef.current.left - grabOffsetRef.current;
  }, []);

  const syncPointerEvent = useCallback((event: PointerEvent<HTMLButtonElement>) => {
    const native = event.nativeEvent;
    const coalesced = native.getCoalescedEvents?.() ?? [native];
    coalesced.forEach((sample) => {
      recordPointerSample(localPointerX(sample.clientX), sample.timeStamp);
    });
    const rawX = localPointerX(event.clientX);
    recordPointerSample(rawX, event.timeStamp);
    dragTargetRef.current = rawX;
    if (dragFrameRef.current !== null) {
      cancelAnimationFrame(dragFrameRef.current);
      dragFrameRef.current = null;
    }
    applyDragPosition(rawX);
    return rawX;
  }, [applyDragPosition, localPointerX, recordPointerSample]);

  const finishDrag = useCallback((navigate: boolean, releaseX?: number) => {
    const slots = slotsRef.current;
    if (!slots.length) return;
    const minX = slots[0].x;
    const maxX = slots[slots.length - 1].x;
    const presentationX = lensXRef.current;
    const currentX = clamp(releaseX ?? presentationX, minX, maxX);
    const baseIndex = nearestSlot(currentX + slots[0].width / 2);
    const velocity = releaseVelocity();
    const projectedX = clamp(currentX + velocity * MOMENTUM_HORIZON_MS, minX, maxX);
    let targetIndex = nearestSlot(projectedX + slots[0].width / 2);

    // A deliberate fling must advance at least one slot, even if it starts near
    // a slot centre. Directional gating also prevents a fast release selecting
    // the item behind the finger because of a stale animation frame.
    if (Math.abs(velocity) >= FLING_THRESHOLD && targetIndex === baseIndex) {
      targetIndex = clamp(baseIndex + Math.sign(velocity), 0, slots.length - 1);
    }

    pointerIdRef.current = null;
    pointerSamplesRef.current = [];
    draggingRef.current = false;
    setIsDragging(false);
    setLensPosition(presentationX);
    animateTo(targetIndex, velocity * 1000);
    if (navigate) {
      preserveReleaseMotionRef.current = true;
      linkRefs.current[targetIndex]?.click();
    }
  }, [animateTo, nearestSlot, releaseVelocity, setLensPosition]);

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (!event.isPrimary) return;
    event.preventDefault();
    cancelSnap();
    draggingRef.current = true;
    measure();
    const railRect = railRef.current?.getBoundingClientRect();
    if (!railRect) {
      draggingRef.current = false;
      return;
    }
    railRectRef.current = railRect;
    pointerIdRef.current = event.pointerId;
    grabOffsetRef.current = event.clientX - railRect.left - lensXRef.current;
    pointerSamplesRef.current = [{ x: lensXRef.current, time: event.timeStamp }];
    dragTargetRef.current = lensXRef.current;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current !== event.pointerId || !railRectRef.current) return;
    event.preventDefault();
    const native = event.nativeEvent;
    const coalesced = native.getCoalescedEvents?.() ?? [native];
    coalesced.forEach((sample) => {
      const rawX = localPointerX(sample.clientX);
      recordPointerSample(rawX, sample.timeStamp);
      scheduleDrag(rawX);
    });
    const rawX = localPointerX(event.clientX);
    recordPointerSample(rawX, event.timeStamp);
    scheduleDrag(rawX);
    const width = slotsRef.current[0]?.width ?? 1;
    const glare = clamp(((event.clientX - railRectRef.current.left - lensXRef.current) / width) * 100, 14, 86);
    railRef.current?.style.setProperty("--pointer-x", `${glare}%`);
  };

  const handlePointerUp = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    const releaseX = syncPointerEvent(event);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    finishDrag(true, releaseX);
  };

  const handlePointerCancel = (event: PointerEvent<HTMLButtonElement>) => {
    if (pointerIdRef.current !== event.pointerId) return;
    syncPointerEvent(event);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    pointerIdRef.current = null;
    pointerSamplesRef.current = [];
    draggingRef.current = false;
    setIsDragging(false);
    animateTo(activeIndexRef.current);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let target = previewRef.current;
    if (event.key === "ArrowLeft") target = Math.max(0, target - 1);
    else if (event.key === "ArrowRight") target = Math.min(items.length - 1, target + 1);
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = items.length - 1;
    else if (event.key === "Escape") target = activeIndexRef.current;
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      linkRefs.current[previewRef.current]?.click();
      return;
    } else return;
    event.preventDefault();
    animateTo(target);
  };

  const handleBlur = (event: FocusEvent<HTMLButtonElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    animateTo(activeIndexRef.current);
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
              onClick={() => {
                if (preserveReleaseMotionRef.current) {
                  preserveReleaseMotionRef.current = false;
                  return;
                }
                animateTo(index);
              }}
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
          onBlur={handleBlur}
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
