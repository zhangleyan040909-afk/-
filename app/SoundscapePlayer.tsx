"use client";

import { ArrowSquareOut, Pause, Play, SpeakerHigh, SpeakerSlash, X } from "@phosphor-icons/react";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { GlassButton } from "./ui/glass";
import styles from "./home.module.css";

const CLIP_SECONDS = 12;
const PREVIEW_URL = "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/66/93/db/6693db9a-845f-6555-0d3b-f0f4657583e7/mzaf_1259440865553332177.plus.aac.p.m4a";
const SOURCE_URL = "https://music.apple.com/cn/album/%E8%9D%89%E4%B9%8B%E6%AD%8C/1227593711?i=1227593853";

type SoundscapePlayerProps = {
  onPlayingChange: (playing: boolean) => void;
  onOpenChange?: (open: boolean) => void;
};
type MediaState = "idle" | "loading" | "ready" | "waiting" | "error";

function formatTime(seconds: number) {
  const safeSeconds = Math.max(0, Math.min(CLIP_SECONDS, Math.floor(seconds)));
  return `00:${safeSeconds.toString().padStart(2, "0")}`;
}

function meterStyle(value: number, name: "--sound-progress" | "--sound-volume") {
  return { [name]: `${Math.max(0, Math.min(100, value))}%` } as CSSProperties;
}

export function SoundscapePlayer({ onPlayingChange, onOpenChange }: SoundscapePlayerProps) {
  const dockRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const previousVolumeRef = useRef(0.72);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [volume, setVolume] = useState(0.72);
  const [mediaState, setMediaState] = useState<MediaState>("idle");
  const [status, setStatus] = useState("");

  const isBusy = isRevealed && (mediaState === "loading" || mediaState === "waiting");

  const dismiss = useCallback((restoreFocus: boolean) => {
    setIsRevealed(false);
    if (restoreFocus) {
      dockRef.current?.querySelector<HTMLButtonElement>("[aria-controls='soundscape-details']")?.focus();
    }
  }, []);

  useEffect(() => {
    onOpenChange?.(isRevealed);
  }, [isRevealed, onOpenChange]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    const pause = () => audio?.pause();
    const pauseWhenHidden = () => { if (document.hidden) pause(); };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    window.addEventListener("pagehide", pause);
    return () => {
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      window.removeEventListener("pagehide", pause);
      audio?.pause();
    };
  }, []);

  useEffect(() => {
    if (!isRevealed) return;
    const handlePointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !dockRef.current?.contains(target)) dismiss(false);
    };
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") dismiss(true);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dismiss, isRevealed]);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    setIsRevealed(true);
    setStatus("");

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (isComplete || audio.currentTime >= CLIP_SECONDS - 0.05) {
      audio.currentTime = 0;
      setElapsed(0);
      setIsComplete(false);
    }

    setMediaState(mediaState === "ready" ? "ready" : "loading");
    try {
      await audio.play();
    } catch {
      setMediaState("error");
      setStatus("试听暂时无法播放，请检查网络后重试，或打开来源页面聆听。");
      setIsPlaying(false);
      onPlayingChange(false);
    }
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.currentTime >= CLIP_SECONDS) {
      setElapsed(CLIP_SECONDS);
      setIsComplete(true);
      audio.pause();
      return;
    }
    setElapsed(audio.currentTime);
  };

  const handleSeek = (nextTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clipped = Math.max(0, Math.min(CLIP_SECONDS, nextTime));
    audio.currentTime = clipped;
    setElapsed(clipped);
    setIsComplete(clipped >= CLIP_SECONDS - 0.05);
  };

  const handleVolume = (nextVolume: number) => {
    const clipped = Math.max(0, Math.min(1, nextVolume));
    if (clipped > 0) previousVolumeRef.current = clipped;
    setVolume(clipped);
  };

  const toggleMute = () => {
    if (volume > 0) {
      previousVolumeRef.current = volume;
      setVolume(0);
    } else {
      setVolume(previousVolumeRef.current || 0.72);
    }
  };

  const progress = Math.min(100, (elapsed / CLIP_SECONDS) * 100);
  const buttonLabel = isBusy ? "载入声景" : isPlaying ? "暂停声景" : isComplete ? "再听一次" : elapsed > 0 ? "继续声景" : "点亮声景";

  return (
    <div ref={dockRef} className={styles.soundscapeDock}>
      <audio
        id="dong-grand-song-preview"
        ref={audioRef}
        preload="metadata"
        src={PREVIEW_URL}
        onLoadStart={() => setMediaState("loading")}
        onLoadedMetadata={() => setMediaState("ready")}
        onCanPlay={() => setMediaState("ready")}
        onWaiting={() => setMediaState("waiting")}
        onPlaying={() => {
          setMediaState("ready");
          setIsPlaying(true);
          onPlayingChange(true);
        }}
        onPause={() => {
          setIsPlaying(false);
          onPlayingChange(false);
        }}
        onEnded={() => {
          setElapsed(CLIP_SECONDS);
          setIsComplete(true);
        }}
        onTimeUpdate={handleTimeUpdate}
        onError={() => {
          setMediaState("error");
          setStatus("试听载入失败，可打开来源页面继续聆听。");
          setIsPlaying(false);
          onPlayingChange(false);
        }}
      />

      <GlassButton
        className={styles.soundButton}
        variant="subtle"
        shape="wave"
        aria-controls="soundscape-details"
        aria-expanded={isRevealed}
        aria-pressed={isPlaying}
        aria-busy={isBusy}
        data-ambient-ripple="true"
        onClick={handleToggle}
      >
        {isBusy ? <span className={styles.soundSpinner} aria-hidden="true" /> : isPlaying ? <Pause weight="fill" /> : <Play weight="fill" />}
        {buttonLabel}
      </GlassButton>

      {isRevealed && (
        <section
          id="soundscape-details"
          className={`${styles.soundscapePanel} glass-surface`}
          data-glass-tone="ink"
          data-glass-weight="heavy"
          aria-label="侗族大歌试听控制"
          aria-busy={isBusy}
        >
          <button
            type="button"
            className={styles.soundscapeClose}
            aria-label="收起声景控制"
            onClick={() => dismiss(true)}
          >
            <X weight="bold" aria-hidden="true" />
          </button>
          <div className={styles.soundscapeCopy}>
            <span>侗族大歌 · 12 秒官方试听</span>
            <p><strong>《蝉之歌》</strong>　低声部托住轮替的高声部；没有指挥与器乐，众声在呼吸间彼此听见。</p>
          </div>

          <div className={styles.soundscapeControls}>
            <label className={styles.progressControl}>
              <span className={styles.srOnly}>试听进度</span>
              <input
                type="range"
                min="0"
                max={CLIP_SECONDS}
                step="0.05"
                value={elapsed}
                aria-valuetext={`${formatTime(elapsed)}，共 12 秒`}
                style={meterStyle(progress, "--sound-progress")}
                onChange={(event) => handleSeek(Number(event.target.value))}
              />
            </label>

            <div className={styles.soundscapeControlRow}>
              <output aria-live="off">{formatTime(elapsed)} / 00:12</output>
              <div className={styles.volumeControl}>
                <button type="button" className={styles.volumeToggle} onClick={toggleMute} aria-label={volume === 0 ? "恢复声音" : "静音"}>
                  {volume === 0 ? <SpeakerSlash weight="fill" /> : <SpeakerHigh weight="fill" />}
                </button>
                <label>
                  <span className={styles.srOnly}>音量</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    aria-label={`音量 ${Math.round(volume * 100)}%`}
                    style={meterStyle(volume * 100, "--sound-volume")}
                    onChange={(event) => handleVolume(Number(event.target.value))}
                  />
                </label>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <a href={SOURCE_URL} target="_blank" rel="noreferrer">
                黎平侗族大歌歌队 · Apple Music <ArrowSquareOut />
              </a>
            </div>
          </div>

          <p className={styles.soundStatus} role="status" aria-live="polite">
            {status || (isBusy ? "正在连接官方试听…" : "")}
          </p>
        </section>
      )}
    </div>
  );
}
