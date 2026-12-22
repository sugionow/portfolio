"use client";

import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/**
 * Short headline split into characters that flip up in 3D.
 * Keep it to headline-length copy; the parent should carry the accessible text.
 */
export function SplitChars({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className} aria-hidden="true">{text}</span>;

  return (
    <span className={className} style={{ perspective: "800px" }} aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block origin-bottom will-change-transform"
          initial={{ opacity: 0, y: "0.45em", rotateX: -70 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: delay + i * 0.035, ease: EASE_OUT_EXPO }}
        >
          {ch === " " ? "\u00a0" : ch}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * One word (or a gradient-clipped phrase) that rises out of a mask with a 3D tilt.
 * Animating the whole word keeps background-clip gradients intact.
 */
export function RiseWord({
  children,
  className,
  delay = 0,
}: {
  children: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <span className={`block ${className ?? ""}`} aria-hidden="true">{children}</span>;

  return (
    <span className="block overflow-hidden pb-[0.08em]" style={{ perspective: "900px" }} aria-hidden="true">
      <motion.span
        className={`${className ?? ""} origin-bottom will-change-transform`}
        initial={{ y: "105%", rotateX: -45, opacity: 0 }}
        animate={{ y: 0, rotateX: 0, opacity: 1 }}
        transition={{ duration: 1, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Section heading words that rise one by one when scrolled into view.
 * The in-view trigger sits on the unclipped parent; each word is clipped by its own mask.
 */
const wordVariants = {
  hidden: { y: "100%", rotateX: -50, opacity: 0 },
  show: (i: number) => ({
    y: 0,
    rotateX: 0,
    opacity: 1,
    transition: { duration: 0.7, delay: Math.min(i, 8) * 0.06, ease: EASE_OUT_EXPO },
  }),
};

export function WordsReveal({ text }: { text: string }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{text}</>;

  const words = text.split(" ");
  return (
    <motion.span
      className="block"
      style={{ perspective: "800px" }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block origin-bottom will-change-transform"
            variants={wordVariants}
            custom={i}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </motion.span>
  );
}

/**
 * Counts a stat like "14+" up from 0 when it enters the viewport.
 * The final value is server-rendered, so it reads correctly without JS.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!inView || reduce || !match || !ref.current) return;
    const el = ref.current;
    const target = Number(match[1]);
    const suffix = match[2];
    el.textContent = `0${suffix}`;
    const controls = animate(0, target, {
      duration: 2,
      delay: 0.3,
      ease: [0.33, 1, 0.68, 1],
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {value}
    </span>
  );
}
