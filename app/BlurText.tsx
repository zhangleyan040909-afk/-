"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type BlurTextProps = {
  id?: string;
  text: string;
  segments?: string[];
  className?: string;
};

export function BlurText({ id, text, segments, className }: BlurTextProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();
  const words = segments ?? text.split(" ").filter(Boolean);

  useEffect(() => {
    const element = rootRef.current;
    if (!element || reduceMotion) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <h1 id={id} ref={rootRef} className={className} aria-label={text}>
      {words.map((word, index) => (
        <motion.span
          aria-hidden="true"
          key={`${word}-${index}`}
          initial={reduceMotion ? false : { filter: "blur(10px)", opacity: 0, y: 50 }}
          animate={
            visible
              ? reduceMotion
                ? { filter: "blur(0px)", opacity: 1, y: 0 }
                : {
                    filter: ["blur(10px)", "blur(5px)", "blur(0px)"],
                    opacity: [0, 0.5, 1],
                    y: [50, -5, 0],
                  }
              : undefined
          }
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            times: [0, 0.5, 1],
            ease: "easeOut",
            delay: reduceMotion ? 0 : (index * 100) / 1000,
          }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}
