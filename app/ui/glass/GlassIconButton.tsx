"use client";

import {
  type ButtonHTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import styles from "./glass.module.css";
import { type GlassShape, type GlassVariant } from "./GlassButton";
import { useGlassPointer } from "./useGlassPointer";

export interface GlassIconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> {
  /** Required accessible name for the icon-only control. */
  label: string;
  children: ReactNode;
  className?: string;
  variant?: GlassVariant;
  shape?: GlassShape;
  maxPointerShift?: number;
}

/** A keyboard-accessible 44px icon control for audio, carousel and route actions. */
export function GlassIconButton({
  label,
  children,
  className,
  variant = "subtle",
  shape = "wave",
  maxPointerShift,
  onPointerMove,
  onPointerLeave,
  type = "button",
  title,
  ...buttonProps
}: GlassIconButtonProps) {
  const { trackPointer, resetPointer } = useGlassPointer({ maxShift: maxPointerShift });
  const classNames = [
    styles.glass,
    styles.iconButton,
    styles[variant],
    styles[shape],
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    trackPointer(
      event.currentTarget,
      event.clientX,
      event.clientY,
      event.pointerType,
    );
    onPointerMove?.(event);
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLButtonElement>) => {
    resetPointer(event.currentTarget);
    onPointerLeave?.(event);
  };

  return (
    <button
      {...buttonProps}
      type={type}
      aria-label={label}
      title={title ?? label}
      className={classNames}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className={styles.content} aria-hidden="true">
        {children}
      </span>
    </button>
  );
}
