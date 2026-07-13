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
};

export function FadingVideo({
  src,
  poster,
  className,
  style,
  preload = "auto",
}: FadingVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const resolvedSrc = siteAssetPath(src);
  const resolvedPoster = siteAssetPath(poster);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let restartTimer = 0;
    let fadingOut = false;

    const fadeTo = (target: number, duration = FADE_MS) => {
      cancelAnimationFrame(animationFrame);
      const startOpacity = Number(video.style.opacity || 0);

      if (reduceMotion || duration <= 0) {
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

    const onLoadedData = () => {
      video.style.opacity = "0";
      if (reduceMotion) {
        video.currentTime = 0;
        video.pause();
        video.style.opacity = "1";
        return;
      }
      void video.play().catch(() => {
        video.style.opacity = "0";
      });
      fadeTo(1);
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
      restartTimer = window.setTimeout(() => {
        video.currentTime = 0;
        void video.play().catch(() => {
          video.style.opacity = "0";
        });
        fadingOut = false;
        fadeTo(1);
      }, 100);
    };

    const onError = () => {
      cancelAnimationFrame(animationFrame);
      video.style.opacity = "0";
    };

    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("ended", onEnded);
    video.addEventListener("error", onError);

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) onLoadedData();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.clearTimeout(restartTimer);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("error", onError);
    };
  }, [resolvedSrc]);

  return (
    <video
      ref={videoRef}
      className={className}
      style={{ ...style, opacity: 0 }}
      src={resolvedSrc}
      poster={resolvedPoster}
      autoPlay
      muted
      playsInline
      preload={preload}
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
