"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/** Toggle button shared by every collapsible list on the page. */
export function ShowMoreButton({
  expanded,
  hiddenCount,
  noun,
  controls,
  onToggle,
}: {
  expanded: boolean;
  hiddenCount: number;
  noun: string;
  controls: string;
  onToggle: () => void;
}) {
  return (
    <div className="mt-8 flex justify-center">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={controls}
        onClick={onToggle}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-6 text-sm font-semibold text-ink shadow-card transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        {expanded ? "Show less" : `Show ${hiddenCount} more ${noun}`}
        <ChevronDown
          className={`size-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>
    </div>
  );
}

/** Scroll the list back into view after collapsing, so the reader is not left far below it. */
export function scrollBackTo(el: HTMLElement | null) {
  if (!el) return;
  const top = el.getBoundingClientRect().top;
  if (top < 0) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: window.scrollY + top - 120, behavior: reduce ? "auto" : "smooth" });
  }
}

/**
 * A list that shows its first items and hides the rest until expanded.
 * Hidden items stay in the HTML (only hidden with CSS), so they remain indexable.
 * `collapsedClassName` hides the extra children, e.g. "[&>li:nth-child(n+5)]:hidden".
 */
export default function ShowMoreList({
  as: Tag = "ul",
  className,
  collapsedClassName,
  total,
  initial,
  noun,
  children,
}: {
  as?: "ul" | "ol";
  className?: string;
  collapsedClassName: string;
  total: number;
  initial: number;
  noun: string;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const canCollapse = total > initial;

  return (
    <div ref={ref}>
      <Tag id={id} className={`${className ?? ""} ${canCollapse && !expanded ? collapsedClassName : ""}`}>
        {children}
      </Tag>
      {canCollapse ? (
        <ShowMoreButton
          expanded={expanded}
          hiddenCount={total - initial}
          noun={noun}
          controls={id}
          onToggle={() => {
            if (expanded) scrollBackTo(ref.current);
            setExpanded(!expanded);
          }}
        />
      ) : null}
    </div>
  );
}
