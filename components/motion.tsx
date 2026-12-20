"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/*
 * Motion for the portfolio. One easing curve, small distances, and every
 * effect falls back to the final state when the visitor prefers reduced
 * motion. Elements that start hidden carry data-reveal so the <noscript>
 * rule in the layout can show them without JavaScript.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

/* Scroll progress bar under the header ------------------------------------ */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent"
    />
  );
}

/* Reveal on scroll -------------------------------------------------------- */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-reveal
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Children wrapped in <RevealItem> come in one after another. */
export function RevealGroup({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={groupVariants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </Tag>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Tag = motion[as];
  return (
    <Tag data-reveal className={className} variants={itemVariants}>
      {children}
    </Tag>
  );
}

/* Hero: headline lines rise from a mask on load --------------------------- */

export function HeadlineLines({ lines, className }: { lines: string[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            data-reveal
            className="block"
            initial={reduce ? false : { y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-reveal
      className={className}
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* Hero: the logo pills draw in, then drift with scroll -------------------- */

export function HeroPills({ pills, stroke }: { pills: readonly { x1: number; y1: number; x2: number; y2: number }[]; stroke: number }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // Decorative layer only: a slow drift and a slight turn as the page scrolls
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 90]);
  const rotate = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 8]);

  return (
    <motion.svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      style={{ y, rotate }}
      className="absolute bottom-[2%] left-1/2 z-0 w-[124%] -translate-x-1/2"
    >
      {pills.map((p, i) => (
        <motion.line
          key={p.y1}
          {...p}
          stroke={i === 0 ? "#64748B" : "#2A4365"}
          strokeWidth={stroke}
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.35 + i * 0.15, ease: EASE }}
        />
      ))}
    </motion.svg>
  );
}

export function HeroPhoto({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 40]);
  // Outer layer follows the scroll, inner layer plays the entrance
  return (
    <motion.div style={{ y }} className="relative z-20">
      <motion.div
        data-reveal
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* Numbers count up when they come into view ------------------------------- */

export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [shown, setShown] = useState(target);

  useEffect(() => {
    if (!match || reduce || !inView) return;
    const controls = animate(0, target, {
      duration: 1.1,
      ease: EASE,
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, target]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">
        {match ? shown : value}
        {suffix}
      </span>
    </span>
  );
}

/* Experience rail fills as you scroll through it -------------------------- */

export function TimelineRail() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-line-strong">
      <motion.div
        style={{ scaleY: reduce ? 1 : scaleY }}
        className="absolute inset-0 origin-top bg-accent"
      />
    </div>
  );
}

/* A visual that rises a little as its section scrolls into view ----------- */

export function ScrollRise({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, reduce ? 0 : -30]);
  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
