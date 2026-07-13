"use client";

import { ArrowSquareOut, Pause, Play, SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { GlassButton } from "./ui/glass";
import styles from "./home.module.css";

const CLIP_SECONDS = 12;
const PREVIEW_URL = "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/66/93/db/6693db9a-845f-6555-0d3b-f0f4657583e7/mzaf_1259440865553332177.plus.aac.p.m4a";
const SOURCE_URL = "https://music.apple.com/cn/album/%E8%9D%89%E4%B9%8B%E6%AD%8C/1227593711?i=1227593853";

type SoundscapePlayerProps = {
  onPlayingChange: (playing: boolean) => void;
};

function formatTime(seconds: number) {
  const safeSeconds = Math.max(0, Math.min(CLIP_SECONDS, Math.floor(seconds)));
  return `00:${safeSeconds.toString().padStart(2, "0")}`;
}

export function SoundscapePlayer({ onPlayingChange }: SoundscapePlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [volume, setVolume] = useState(0.72);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    const pauseForPageChange = () => audio?.pause();
    const pauseWhenHidden = () => {
      if (document.hidden) pauseForPageChange();
    };

    document.addEventListener("visibilitychange", pauseWhenHidden);
    window.addEventListener("pagehide", pauseForPageChange);
    return () => {
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      window.removeEventListener("pagehide", pauseForPageChange);
      audio?.pause();
    };
  }, []);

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

    try {
      await audio.play();
    } catch {
      setStatus("试听暂时无法播放，请检查网络后重试，或打开来源页面聆听。 ");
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

  const progress = `${Math.min(100, (elapsed / CLIP_SECONDS) * 100)}%`;
  const buttonLabel = isPlaying ? "暂停声景" : isComplete ? "再听一次" : elapsed > 0 ? "继续声景" : "点亮声景";

  return (
    <>
      <audio
        id="dong-grand-song-preview"
        ref={audioRef}
        preload="metadata"
        src={PREVIEW_URL}
        onPlay={() => {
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
          setStatus("试听载入失败，可打开来源页面继续聆听。 ");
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
        onClick={handleToggle}
      >
        {isPlaying ? <Pause weight="fill" /> : <Play weight="fill" />}
        {buttonLabel}
      </GlassButton>

      {isRevealed && (
        <section
          id="soundscape-details"
          className={`${styles.soundscapePanel} glass-surface`}
          data-glass-tone="ink"
          aria-label="侗族大歌试听控制"
        >
          <div className={styles.soundscapeCopy}>
            <span>侗族大歌 · 12 秒官方试听</span>
            <p><strong>《蝉之歌》</strong>　低声部托住轮替的高声部；没有指挥与器乐，众声在呼吸间彼此听见。</p>
          </div>

          <div className={styles.soundscapeControls}>
            <div className={styles.soundProgress} aria-hidden="true">
              <span style={{ width: progress }} />
            </div>
            <div className={styles.soundscapeControlRow}>
              <output aria-live="off">{formatTime(elapsed)} / 00:12</output>
              <label className={styles.volumeControl}>
                {volume === 0 ? <SpeakerSlash weight="fill" /> : <SpeakerHigh weight="fill" />}
                <span className={styles.srOnly}>音量</span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  aria-label={`音量 ${Math.round(volume * 100)}%`}
                  onChange={(event) => setVolume(Number(event.target.value))}
                />
                <span>{Math.round(volume * 100)}%</span>
              </label>
              <a href={SOURCE_URL} target="_blank" rel="noreferrer">
                黎平侗族大歌歌队 · Apple Music <ArrowSquareOut />
              </a>
            </div>
          </div>

          <p className={styles.soundStatus} role="status">{status}</p>
        </section>
      )}
    </>
  );
}
