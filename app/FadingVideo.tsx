"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { siteAssetPath } from "./site-path";

export const FADE_MS = 500;
export const FADE_OUT_LEAD = 0.55;

type FadingVideoProps = {
  src: string;
  poster: string;
  className?: string;
  style?: CSSProperties;
  preload?: "auto" | "metadata" | "none";
  /**
   * Keep the media URL detached until the video is close to the viewport.
   * The poster remains available as the no-motion/data-saving fallback.
   */
  deferUntilVisible?: boolean;
  /** Coarse pointers default to the poster to avoid costly decorative playback. */
  staticOnCoarsePointer?: boolean;
};

type NetworkInformationLike = EventTarget & {
  saveData?: boolean;
};

type NavigatorWithConnection = Navigator & {
  connection?: NetworkInformationLike;
};

export function FadingVideo({
  src,
  poster,
  className,
  style,
  preload = "auto",
  deferUntilVisible = true,
  staticOnCoarsePointer = true,
}: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const resolvedSrc = siteAssetPath(src);
  const resolvedPoster = siteAssetPath(poster);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const connection = (navigator as NavigatorWithConnection).connection;

    let animationFrame = 0;
    let restartTimer = 0;
    let fadingOut = false;
    let sourceAttached = false;
    let mediaLoaded = false;
    let needsFadeIn = true;
    let isNearViewport = !deferUntilVisible || typeof IntersectionObserver === "undefined";
    let isInViewport = typeof IntersectionObserver === "undefined";
    let pageVisible = !document.hidden;
    let disposed = false;

    const prefersStaticFrame = () =>
      reduceMotionQuery.matches ||
      Boolean(connection?.saveData) ||
      (staticOnCoarsePointer && coarsePointerQuery.matches);

    const fadeTo = (target: number, duration = FADE_MS) => {
      cancelAnimationFrame(animationFrame);
      const startOpacity = Number.parseFloat(video.style.opacity || "0") || 0;

      if (prefersStaticFrame() || duration <= 0) {
        video.style.opacity = String(target);
        return;
      }

      const startedAt = performance.now();
      const draw = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        video.style.opacity = String(startOpacity + (target - startOpacity) * progress);
        if (progress < 1) animationFrame = requestAnimationFrame(draw);
      };
      animationFrame = requestAnimationFrame(draw);
    };

    const attachSource = () => {
      if (sourceAttached || prefersStaticFrame() || !isNearViewport) return;
      sourceAttached = true;
      video.preload = preload;
      video.src = resolvedSrc;
      video.load();
    };

    const showStaticFrame = () => {
      cancelAnimationFrame(animationFrame);
      window.clearTimeout(restartTimer);
      video.pause();
      fadingOut = false;
      needsFadeIn = true;
      if (mediaLoaded) {
        try {
          video.currentTime = 0;
        } catch {
          // Some engines reject a seek while metadata is still settling.
        }
      }
      video.style.opacity = "1";
    };

    const startPlayback = () => {
      if (disposed || !mediaLoaded || prefersStaticFrame() || !pageVisible || !isInViewport) return;

      if (needsFadeIn) {
        video.style.opacity = "0";
        needsFadeIn = false;
        fadeTo(1);
      } else if (!fadingOut && Number.parseFloat(video.style.opacity || "0") < 0.999) {
        // Resume an interrupted entrance fade from its current visual state.
        fadeTo(1);
      }

      void video.play().catch(() => {
        // A visible poster is a clearer fallback than an empty media layer.
        video.style.opacity = "1";
      });
    };

    const reconcilePlayback = () => {
      if (disposed) return;

      if (prefersStaticFrame()) {
        showStaticFrame();
        return;
      }

      attachSource();
      if (!pageVisible || !isInViewport) {
        cancelAnimationFrame(animationFrame);
        video.pause();
        return;
      }

      startPlayback();
    };

    const onLoadedData = () => {
      mediaLoaded = true;
      needsFadeIn = true;
      reconcilePlayback();
    };

    const onTimeUpdate = () => {
      const remaining = video.duration - video.currentTime;
      if (!fadingOut && remaining <= FADE_OUT_LEAD && remaining > 0) {
        fadingOut = true;
        fadeTo(0);
      }
    };

    const onEnded = () => {
      video.style.opacity = "0";
      window.clearTimeout(restartTimer);
      needsFadeIn = true;
      restartTimer = window.setTimeout(() => {
        if (disposed) return;
        video.currentTime = 0;
        fadingOut = false;
        reconcilePlayback();
      }, 100);
    };

    const onError = () => {
      cancelAnimationFrame(animationFrame);
      video.pause();
      // Keep the poster visible if the motion asset cannot be decoded.
      video.style.opacity = "1";
    };

    const onVisibilityChange = () => {
      pageVisible = !document.hidden;
      reconcilePlayback();
    };

    const onPreferenceChange = () => {
      reconcilePlayback();
    };

    const addMediaListener = (query: MediaQueryList) => {
      if (typeof query.addEventListener === "function") {
        query.addEventListener("change", onPreferenceChange);
      } else {
        query.addListener(onPreferenceChange);
      }
    };

    const removeMediaListener = (query: MediaQueryList) => {
      if (typeof query.removeEventListener === "function") {
        query.removeEventListener("change", onPreferenceChange);
      } else {
        query.removeListener(onPreferenceChange);
      }
    };

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);
    video.addEventListener("error", onError);
    document.addEventListener("visibilitychange", onVisibilityChange);
    addMediaListener(reduceMotionQuery);
    addMediaListener(coarsePointerQuery);
    connection?.addEventListener("change", onPreferenceChange);

    let loadObserver: IntersectionObserver | undefined;
    let visibilityObserver: IntersectionObserver | undefined;

    if (typeof IntersectionObserver !== "undefined") {
      visibilityObserver = new IntersectionObserver(
        ([entry]) => {
          isInViewport = entry.isIntersecting;
          reconcilePlayback();
        },
        { threshold: 0.05 },
      );
      visibilityObserver.observe(video);

      if (deferUntilVisible) {
        loadObserver = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            isNearViewport = true;
            attachSource();
            loadObserver?.disconnect();
          },
          { rootMargin: "70% 0px", threshold: 0 },
        );
        loadObserver.observe(video);
      }
    }

    if (!deferUntilVisible || typeof IntersectionObserver === "undefined") attachSource();

    if (prefersStaticFrame()) showStaticFrame();

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) onLoadedData();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      window.clearTimeout(restartTimer);
      loadObserver?.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      removeMediaListener(reduceMotionQuery);
      removeMediaListener(coarsePointerQuery);
      connection?.removeEventListener("change", onPreferenceChange);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("error", onError);
      video.pause();
    };
  }, [deferUntilVisible, preload, resolvedSrc, staticOnCoarsePointer]);

  return (
    <video
      ref={videoRef}
      className={className}
      style={{ ...style, opacity: 0 }}
      poster={resolvedPoster}
      autoPlay
      muted
      playsInline
      preload={deferUntilVisible ? "none" : preload}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
