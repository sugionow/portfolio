"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, UserRound, UsersRound, Wrench } from "lucide-react";
import type { Project } from "@/lib/data";
import { ShowMoreButton, scrollBackTo } from "@/components/show-more";

/** Cards shown before "Show more": one row on desktop, two rows on tablet. */
const INITIAL = 4;

type Filter = "all" | "solo" | "team" | "maintained";

const OWNERSHIP = {
  solo: { label: "Solo build", hint: "Built end to end by me", Icon: UserRound },
  team: { label: "Collaboration", hint: "Built with a team", Icon: UsersRound },
  maintained: { label: "Maintained", hint: "Maintained and extended with new features", Icon: Wrench },
} as const;

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const gridId = useId();
  const ref = useRef<HTMLDivElement>(null);
  const counts = {
    all: projects.length,
    solo: projects.filter((p) => p.ownership === "solo").length,
    team: projects.filter((p) => p.ownership === "team").length,
    maintained: projects.filter((p) => p.ownership === "maintained").length,
  };
  const matching = filter === "all" ? projects : projects.filter((p) => p.ownership === filter);
  const visible = expanded ? matching : matching.slice(0, INITIAL);

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All projects" },
    { key: "solo", label: "Solo build" },
    { key: "team", label: "Collaboration" },
    { key: "maintained", label: "Maintained" },
  ];

  return (
    <div ref={ref}>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(f.key);
                setExpanded(false);
              }}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                active
                  ? "border-transparent bg-primary text-on-primary"
                  : "border-line bg-card text-body hover:border-accent/40 hover:text-ink"
              }`}
            >
              {f.label}
              <span className={`font-mono text-xs tabular-nums ${active ? "opacity-80" : "text-muted"}`}>{counts[f.key]}</span>
            </button>
          );
        })}
      </div>

      <motion.div id={gridId} layout className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <motion.div
              key={p.title + p.ownership}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {matching.length > INITIAL ? (
        <ShowMoreButton
          expanded={expanded}
          hiddenCount={matching.length - INITIAL}
          noun="projects"
          controls={gridId}
          onToggle={() => {
            if (expanded) scrollBackTo(ref.current);
            setExpanded(!expanded);
          }}
        />
      ) : null}
    </div>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  const own = OWNERSHIP[p.ownership];
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-card p-2.5 shadow-card transition-colors hover:border-accent/40">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-soft">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.title} preview`}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:28px_28px]">
            <span className="rounded-full border border-dashed border-line bg-card px-4 py-2 font-mono text-sm text-muted">
              [isi] Screenshot project
            </span>
          </div>
        )}
        <span
          title={own.hint}
          className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-card/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-card backdrop-blur"
        >
          <own.Icon className="size-3.5 text-accent" aria-hidden />
          {own.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pt-4 pb-2.5">
        <p className="font-mono text-xs tracking-wide text-muted">{p.category}</p>
        <h3 className="mt-1.5 text-lg leading-snug font-bold text-ink">{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">{p.description}</p>
        {p.ownership === "team" && p.role ? (
          <p className="mt-4 flex gap-2 rounded-xl bg-accent-soft px-3.5 py-2.5 text-sm text-ink">
            <span className="shrink-0 font-semibold">My role</span>
            <span className="text-body">{p.role}</span>
          </p>
        ) : null}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <ul className="flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-body">
                {t}
              </li>
            ))}
          </ul>
          {p.url ? (
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${p.title} live site`}
              className="inline-flex min-h-11 items-center gap-1 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/40 hover:text-accent"
            >
              Live site <ArrowUpRight className="size-4" aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
