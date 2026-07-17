"use client";

import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react";
import { useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { AnimatedImageHero, type AnimatedHeroProfile } from "./AnimatedImageHero";
import { FullscreenVillageHero } from "./FullscreenVillageHero";
import type { MediaAsset, Topic } from "./site-data";
import { GlassChapterLabel, GlassIconButton, type GlassShape } from "./ui/glass";
import styles from "./topic.module.css";

const AUTOPLAY_MS = 5200;
const DRAG_INTENT_PX = 9;
const MOMENTUM_SECONDS = 0.18;
const RUBBER_BAND_FACTOR = 0.28;
const SPRING_STIFFNESS = 310;
const SPRING_DAMPING = 2 * Math.sqrt(SPRING_STIFFNESS);

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type DragGesture = {
  pointerId: number;
  startX: number;
  startPosition: number;
  lastX: number;
  lastTime: number;
  velocity: number;
  intentional: boolean;
};

const PROFILE_SHAPES: Record<AnimatedHeroProfile, GlassShape> = {
  weave: "shuttle",
  song: "wave",
  build: "joinery",
  field: "pin",
};

export type TopicStorySlide = {
  chapter: Topic["chapters"][number];
  media: Pick<MediaAsset, "src" | "alt" | "width" | "height">;
};

export function TopicStoryCarousel({
  mark,
  title,
  profile,
  slides,
}: {
  mark: string;
  title: string;
  profile: AnimatedHeroProfile;
  slides: TopicStorySlide[];
}) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportWidthRef = useRef(0);
  const positionRef = useRef(0);
  const motionFrameRef = useRef<number | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const dragRef = useRef<DragGesture | null>(null);
  const activeIndexRef = useRef(0);
  const reduceMotionRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [autoplayPaused, setAutoplayPaused] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [inView, setInView] = useState(true);
  const reduceMotion = useReducedMotion();

  const uniqueSlides = useMemo(
    () => slides.filter((slide, index, list) => list.findIndex((item) => item.media.src === slide.media.src) === index),
    [slides],
  );

  const slideCount = uniqueSlides.length;
  const hasVillagePanorama = uniqueSlides.some(
    (slide) => slide.media.src === "/heritage/song/dong-grand-song-liping-panorama-hero.webp",
  );
  const isPaused = Boolean(reduceMotion) || autoplayPaused || interactionPaused || dragging || !pageVisible || !inView || slideCount < 2;

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    reduceMotionRef.current = Boolean(reduceMotion);
  }, [reduceMotion]);

  const setTrackPosition = useCallback((position: number) => {
    positionRef.current = position;
    if (trackRef.current) trackRef.current.style.transform = `translate3d(${position.toFixed(3)}px, 0, 0)`;
  }, []);

  const cancelMotion = useCallback(() => {
    if (motionFrameRef.current !== null) cancelAnimationFrame(motionFrameRef.current);
    motionFrameRef.current = null;
  }, []);

  const cancelFade = useCallback(() => {
    if (fadeFrameRef.current !== null) cancelAnimationFrame(fadeFrameRef.current);
    fadeFrameRef.current = null;
    if (trackRef.current) trackRef.current.style.opacity = "1";
  }, []);

  const settleAt = useCallback((index: number, initialVelocity = 0) => {
    const width = viewportWidthRef.current;
    const nextIndex = clamp(index, 0, Math.max(0, slideCount - 1));
    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);
    cancelMotion();
    cancelFade();

    if (!width) return;
    const target = -nextIndex * width;
    if (reduceMotionRef.current) {
      setTrackPosition(target);
      return;
    }

    let velocity = initialVelocity;
    let lastTime = performance.now();
    const tick = (now: number) => {
      const delta = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      const displacement = positionRef.current - target;
      const acceleration = -SPRING_STIFFNESS * displacement - SPRING_DAMPING * velocity;
      velocity += acceleration * delta;
      const nextPosition = positionRef.current + velocity * delta;
      setTrackPosition(nextPosition);

      if (Math.abs(nextPosition - target) <= 0.35 && Math.abs(velocity) <= 4) {
        setTrackPosition(target);
        motionFrameRef.current = null;
        return;
      }
      motionFrameRef.current = requestAnimationFrame(tick);
    };
    motionFrameRef.current = requestAnimationFrame(tick);
  }, [cancelFade, cancelMotion, setTrackPosition, slideCount]);

  const crossfadeTo = useCallback((index: number) => {
    const width = viewportWidthRef.current;
    const track = trackRef.current;
    const nextIndex = clamp(index, 0, Math.max(0, slideCount - 1));
    if (!track || !width || reduceMotionRef.current) {
      settleAt(nextIndex);
      return;
    }

    cancelMotion();
    cancelFade();
    const startedAt = performance.now();
    const fadeOutMs = 130;
    const fadeInMs = 190;

    const fadeIn = (now: number) => {
      const progress = clamp((now - (startedAt + fadeOutMs)) / fadeInMs, 0, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      track.style.opacity = eased.toFixed(4);
      if (progress < 1) fadeFrameRef.current = requestAnimationFrame(fadeIn);
      else {
        track.style.opacity = "1";
        fadeFrameRef.current = null;
      }
    };

    const fadeOut = (now: number) => {
      const progress = clamp((now - startedAt) / fadeOutMs, 0, 1);
      track.style.opacity = (1 - progress).toFixed(4);
      if (progress < 1) {
        fadeFrameRef.current = requestAnimationFrame(fadeOut);
        return;
      }
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
      setTrackPosition(-nextIndex * width);
      track.style.opacity = "0";
      fadeFrameRef.current = requestAnimationFrame(fadeIn);
    };

    fadeFrameRef.current = requestAnimationFrame(fadeOut);
  }, [cancelFade, cancelMotion, setTrackPosition, settleAt, slideCount]);

  const showSlide = useCallback(
    (index: number) => {
      if (!slideCount) return;
      const normalizedIndex = (index + slideCount) % slideCount;
      const wraps = index < 0 || index >= slideCount;
      if (wraps && slideCount > 1) crossfadeTo(normalizedIndex);
      else settleAt(normalizedIndex);
    },
    [crossfadeTo, settleAt, slideCount],
  );

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const measure = () => {
      const width = viewport.clientWidth;
      if (!width || Math.abs(width - viewportWidthRef.current) < 0.5) return;
      cancelFade();
      viewportWidthRef.current = width;
      if (!dragRef.current) {
        cancelMotion();
        setTrackPosition(-activeIndexRef.current * width);
      }
    };

    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(viewport);
    window.addEventListener("resize", measure, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [cancelFade, cancelMotion, setTrackPosition, slideCount]);

  useEffect(() => () => {
    cancelMotion();
    cancelFade();
  }, [cancelFade, cancelMotion]);

  useEffect(() => {
    const handleVisibility = () => setPageVisible(!document.hidden);
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    const node = carouselRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const intervalId = window.setInterval(() => showSlide(activeIndexRef.current + 1), AUTOPLAY_MS);
    return () => window.clearInterval(intervalId);
  }, [activeIndex, isPaused, showSlide]);

  if (!slideCount) return null;

  const activeSlide = uniqueSlides[activeIndex] ?? uniqueSlides[0];

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || slideCount < 2 || event.button !== 0) return;
    cancelMotion();
    cancelFade();
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: positionRef.current,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
      intentional: false,
    };
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = dragRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const now = performance.now();
    const elapsed = Math.max(1, now - gesture.lastTime);
    const instantaneousVelocity = ((event.clientX - gesture.lastX) / elapsed) * 1000;
    gesture.velocity = gesture.velocity * 0.68 + instantaneousVelocity * 0.32;
    gesture.lastX = event.clientX;
    gesture.lastTime = now;

    const distance = event.clientX - gesture.startX;
    if (!gesture.intentional && Math.abs(distance) < DRAG_INTENT_PX) return;
    gesture.intentional = true;
    event.preventDefault();

    const width = viewportWidthRef.current;
    const minimum = -(slideCount - 1) * width;
    let nextPosition = gesture.startPosition + distance;
    if (nextPosition > 0) nextPosition *= RUBBER_BAND_FACTOR;
    else if (nextPosition < minimum) nextPosition = minimum + (nextPosition - minimum) * RUBBER_BAND_FACTOR;
    setTrackPosition(nextPosition);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = dragRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);

    if (!gesture.intentional || !viewportWidthRef.current) {
      settleAt(activeIndexRef.current);
      return;
    }

    const releaseIdle = Math.max(0, performance.now() - gesture.lastTime - 16);
    const releaseVelocity = clamp(gesture.velocity * Math.exp(-releaseIdle / 70), -2400, 2400);
    const projected = positionRef.current + releaseVelocity * MOMENTUM_SECONDS;
    const projectedIndex = clamp(
      Math.round(-projected / viewportWidthRef.current),
      0,
      slideCount - 1,
    );
    settleAt(projectedIndex, releaseVelocity);
  };

  const handlePointerCancel = () => {
    dragRef.current = null;
    setDragging(false);
    settleAt(activeIndexRef.current);
  };

  return (
    <div
      ref={carouselRef}
      className={`${styles.storyCarousel} ${hasVillagePanorama ? styles.storyCarouselPanorama : ""} ${isPaused ? styles.storyCarouselPaused : ""} ${dragging ? styles.storyCarouselDragging : ""} ${reduceMotion ? styles.storyCarouselReduced : ""}`}
      data-profile={profile}
      role="region"
      aria-roledescription="轮播"
      aria-label={`${title}文化线索图文轮播`}
      onMouseEnter={() => setInteractionPaused(true)}
      onMouseLeave={() => setInteractionPaused(false)}
      onFocusCapture={() => setInteractionPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setInteractionPaused(false);
      }}
    >
      <div
        ref={viewportRef}
        className={styles.storyViewport}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <div
          ref={trackRef}
          className={styles.storyTrack}
          style={{ "--story-index": activeIndex } as CSSProperties}
        >
          {uniqueSlides.map((slide, index) => {
            const isVillagePanorama = slide.media.src === "/heritage/song/dong-grand-song-liping-panorama-hero.webp";
            const chapterPanel = (
              <>
                <div className={styles.storyChapterMark} data-village-panel-part="0">
                  <GlassChapterLabel shape={PROFILE_SHAPES[profile]} aria-hidden="true">{mark}</GlassChapterLabel>
                  <p>{slide.chapter.eyebrow}</p>
                </div>
                <div className={styles.storyChapterCopy}>
                  <p className={styles.storyCount} data-village-panel-part="1">
                    线索 {String(index + 1).padStart(2, "0")} / {String(slideCount).padStart(2, "0")}
                  </p>
                  <h3 data-village-panel-part="2">{slide.chapter.title}</h3>
                  <p data-village-panel-part="3">{slide.chapter.body}</p>
                </div>
              </>
            );
            return (
              <article
                className={`${styles.storySlide} ${isVillagePanorama ? styles.storySlideWide : ""}`}
                key={slide.media.src}
                data-active={index === activeIndex ? "true" : "false"}
                role="group"
                aria-roledescription="幻灯片"
                aria-label={`第 ${index + 1} 条，共 ${slideCount} 条：${slide.chapter.title}`}
                aria-hidden={index !== activeIndex}
                inert={index !== activeIndex}
              >
                {isVillagePanorama ? (
                  <FullscreenVillageHero
                    src={slide.media.src}
                    alt={slide.media.alt}
                    active={index === activeIndex}
                  >
                    {chapterPanel}
                  </FullscreenVillageHero>
                ) : (
                  <>
                    <figure className={styles.storyMediaPanel}>
                      <div className={styles.storyImageWrap}>
                        <AnimatedImageHero
                          src={slide.media.src}
                          alt={slide.media.alt}
                          width={slide.media.width}
                          height={slide.media.height}
                          active={index === activeIndex}
                          priority={index === 0}
                        />
                      </div>
                    </figure>

                    <div className={styles.storyCopyPanel}>
                      {chapterPanel}
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <div className={styles.storyControls}>
        <div className={styles.storyButtons}>
          <GlassIconButton
            className={styles.storyGlassControl}
            label="上一条文化线索"
            shape={PROFILE_SHAPES[profile]}
            onClick={() => showSlide(activeIndex - 1)}
          >
            <CaretLeft weight="bold" aria-hidden="true" />
          </GlassIconButton>
          <GlassIconButton
            className={styles.storyGlassControl}
            label={reduceMotion ? "已根据系统动态偏好关闭自动播放" : autoplayPaused ? "继续自动播放" : "暂停自动播放"}
            aria-pressed={autoplayPaused}
            aria-disabled={Boolean(reduceMotion) || slideCount < 2}
            title={reduceMotion ? "已根据系统动态偏好关闭自动播放" : autoplayPaused ? "继续自动播放" : "暂停自动播放"}
            shape={PROFILE_SHAPES[profile]}
            onClick={() => {
              if (reduceMotion || slideCount < 2) return;
              setAutoplayPaused((current) => !current);
            }}
          >
            {autoplayPaused || reduceMotion ? (
              <Play weight="fill" aria-hidden="true" />
            ) : (
              <Pause weight="fill" aria-hidden="true" />
            )}
          </GlassIconButton>
          <GlassIconButton
            className={styles.storyGlassControl}
            label="下一条文化线索"
            shape={PROFILE_SHAPES[profile]}
            onClick={() => showSlide(activeIndex + 1)}
          >
            <CaretRight weight="bold" aria-hidden="true" />
          </GlassIconButton>
        </div>

        <div className={styles.storyDots} aria-label="选择文化线索">
          {uniqueSlides.map((slide, index) => (
            <button
              type="button"
              className={index === activeIndex ? styles.storyDotActive : ""}
              key={slide.media.src}
              aria-label={`查看第 ${index + 1} 条：${slide.chapter.title}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => showSlide(index)}
            >
              <span aria-hidden="true">
                {index === activeIndex ? <i key={activeIndex} /> : null}
              </span>
            </button>
          ))}
        </div>

        <p className={styles.storyNow}>
          <span>正在阅读</span>
          {activeSlide.chapter.title}
        </p>
      </div>

      <p className={styles.storyLive} aria-live="polite" aria-atomic="true">
        第 {activeIndex + 1} 条，共 {slideCount} 条：{activeSlide.chapter.title}
      </p>
    </div>
  );
}
