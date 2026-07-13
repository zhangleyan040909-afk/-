"use client";

import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react";
import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { AnimatedImageHero, type AnimatedHeroProfile } from "./AnimatedImageHero";
import { FullscreenVillageHero } from "./FullscreenVillageHero";
import type { MediaAsset, Topic } from "./site-data";
import { GlassChapterLabel, GlassIconButton, type GlassShape } from "./ui/glass";
import styles from "./topic.module.css";

const AUTOPLAY_MS = 5200;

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
  const pointerStartRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [interactionPaused, setInteractionPaused] = useState(false);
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
  const isPaused = Boolean(reduceMotion) || autoplayPaused || interactionPaused || !pageVisible || !inView || slideCount < 2;

  const showSlide = useCallback(
    (index: number) => {
      if (!slideCount) return;
      setActiveIndex((index + slideCount) % slideCount);
    },
    [slideCount],
  );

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
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(intervalId);
  }, [isPaused, slideCount, activeIndex]);

  if (!slideCount) return null;

  const activeSlide = uniqueSlides[activeIndex] ?? uniqueSlides[0];

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || slideCount < 2 || event.button !== 0) return;
    pointerStartRef.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (start === null) return;
    const distance = event.clientX - start;
    if (Math.abs(distance) < 48) return;
    showSlide(activeIndex + (distance < 0 ? 1 : -1));
  };

  return (
    <div
      ref={carouselRef}
      className={`${styles.storyCarousel} ${hasVillagePanorama ? styles.storyCarouselPanorama : ""} ${isPaused ? styles.storyCarouselPaused : ""}`}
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
        className={styles.storyViewport}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartRef.current = null;
        }}
      >
        <div
          className={styles.storyTrack}
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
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
