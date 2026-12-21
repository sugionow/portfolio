"use client";

import Image from "next/image";
import { useState, type PointerEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, UserRound, UsersRound } from "lucide-react";
import type { Project } from "@/lib/data";

type Filter = "all" | "solo" | "team";

const OWNERSHIP = {
  solo: { label: "Solo build", hint: "Built end to end by me", Icon: UserRound },
  team: { label: "Collaboration", hint: "Built with a team", Icon: UsersRound },
} as const;

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const counts = {
    all: projects.length,
    solo: projects.filter((p) => p.ownership === "solo").length,
    team: projects.filter((p) => p.ownership === "team").length,
  };
  const visible = filter === "all" ? projects : projects.filter((p) => p.ownership === filter);

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: "All projects" },
    { key: "solo", label: "Solo build" },
    { key: "team", label: "Collaboration" },
  ];

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.key)}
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

      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p, i) => (
            <motion.div
              key={p.title + p.ownership}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={i === 0 ? "md:col-span-2" : undefined}
            >
              <TiltCard>
                <ProjectCard project={p} featured={i === 0} />
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/** Tilts toward the mouse with a soft glare. Off for touch input and reduced motion. */
function TiltCard({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [7, -7]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(520px circle at ${glareX} ${glareY}, rgb(255 255 255 / 0.16), transparent 55%)`;

  if (reduce) return <div className="h-full">{children}</div>;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className="group/tilt relative h-full [transform-style:preserve-3d]"
    >
      {children}
      <motion.div
        aria-hidden
        style={{ backgroundImage: glare }}
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
      />
    </motion.div>
  );
}

function ProjectCard({ project: p, featured }: { project: Project; featured: boolean }) {
  const own = OWNERSHIP[p.ownership];
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-card p-3 shadow-card transition-[border-color,box-shadow] duration-300 [transform-style:preserve-3d] hover:border-accent/40 hover:shadow-[0_24px_48px_-20px_rgb(21_20_19/0.35)]">
      <div className="relative h-56 overflow-hidden rounded-2xl border border-line bg-soft transition-transform duration-300 [transform:translateZ(0)] group-hover:[transform:translateZ(36px)] lg:h-60">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${p.title} preview`}
            fill
            sizes={featured ? "(min-width: 1024px) 800px, (min-width: 768px) 100vw, 100vw" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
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

      <div className="flex flex-1 flex-col px-3 pt-5 pb-3 transition-transform duration-300 group-hover:[transform:translateZ(18px)]">
        <p className="font-mono text-xs tracking-wide text-muted">{p.category}</p>
        <h3 className={`mt-2 font-bold text-ink ${featured ? "text-2xl sm:text-3xl" : "text-xl"}`}>{p.title}</h3>
        <p className={`mt-3 leading-relaxed text-muted ${featured ? "max-w-2xl" : "line-clamp-3"}`}>{p.description}</p>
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
