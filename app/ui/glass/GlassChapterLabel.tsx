"use client";

import {
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import styles from "./glass.module.css";
import { type GlassShape, type GlassVariant } from "./GlassButton";
import { useGlassPointer } from "./useGlassPointer";

export interface GlassChapterLabelProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children" | "className"> {
  children: ReactNode;
  className?: string;
  variant?: GlassVariant;
  shape?: GlassShape;
}

/** A non-interactive glass label for the weave, song, build and field chapters. */
export function GlassChapterLabel({
  children,
  className,
  variant = "subtle",
  shape = "shuttle",
  onPointerMove,
  onPointerLeave,
  ...spanProps
}: GlassChapterLabelProps) {
  const { trackPointer, resetPointer } = useGlassPointer({ maxShift: 0 });
  const classNames = [
    styles.glass,
    styles.chapterLabel,
    styles[variant],
    styles[shape],
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const handlePointerMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    trackPointer(
      event.currentTarget,
      event.clientX,
      event.clientY,
      event.pointerType,
    );
    onPointerMove?.(event);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLSpanElement>) => {
    resetPointer(event.currentTarget);
    onPointerLeave?.(event);
  };

  return (
    <span
      {...spanProps}
      className={classNames}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className={styles.content}>{children}</span>
    </span>
  );
}
