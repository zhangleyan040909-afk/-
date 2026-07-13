"use client";

import Link, { type LinkProps } from "next/link";
import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import styles from "./glass.module.css";
import { useGlassPointer } from "./useGlassPointer";

export type GlassVariant = "primary" | "subtle";
export type GlassShape = "shuttle" | "wave" | "joinery" | "pin";

interface GlassButtonCommonProps {
  children: ReactNode;
  className?: string;
  variant?: GlassVariant;
  shape?: GlassShape;
  maxPointerShift?: number;
}

export type GlassButtonLinkProps = GlassButtonCommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "href"> &
  Pick<LinkProps, "href" | "prefetch" | "replace" | "scroll" | "shallow" | "locale">;

export type GlassButtonNativeProps = GlassButtonCommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: never;
  };

export type GlassButtonProps = GlassButtonLinkProps | GlassButtonNativeProps;

function classes(
  variant: GlassVariant,
  shape: GlassShape | undefined,
  className: string | undefined,
) {
  return [
    styles.glass,
    styles.button,
    styles[variant],
    shape ? styles[shape] : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}

/** A liquid-glass action that renders as a native button or a Next.js Link. */
export function GlassButton(props: GlassButtonProps) {
  const { trackPointer, resetPointer } = useGlassPointer({
    maxShift: props.maxPointerShift,
  });

  if (props.href !== undefined) {
    const {
      children,
      className,
      variant = "primary",
      shape,
      maxPointerShift,
      onPointerMove,
      onPointerLeave,
      ...linkProps
    } = props;

    void maxPointerShift;

    const handlePointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
      trackPointer(
        event.currentTarget,
        event.clientX,
        event.clientY,
        event.pointerType,
      );
      onPointerMove?.(event);
    };

    const handlePointerLeave = (event: ReactPointerEvent<HTMLAnchorElement>) => {
      resetPointer(event.currentTarget);
      onPointerLeave?.(event);
    };

    return (
      <Link
        {...linkProps}
        className={classes(variant, shape, className)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <span className={styles.content}>{children}</span>
      </Link>
    );
  }

  const {
    children,
    className,
    variant = "primary",
    shape,
    maxPointerShift,
    onPointerMove,
    onPointerLeave,
    type = "button",
    ...buttonProps
  } = props;

  void maxPointerShift;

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
      className={classes(variant, shape, className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className={styles.content}>{children}</span>
    </button>
  );
}
