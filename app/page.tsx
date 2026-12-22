import Image from "next/image";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Database,
  Download,
  Mail,
  MapPin,
  MonitorSmartphone,
  Server,
  Award,
  BadgeCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Navbar from "@/components/navbar";
import Reveal from "@/components/reveal";
import ContactForm from "@/components/contact-form";
import HeroChips from "@/components/hero-chips";
import ProjectsGrid from "@/components/projects-grid";
import { CountUp, RiseWord, SplitChars, WordsReveal } from "@/components/animated-text";
import {
  certificates,
  companies,
  learning,
  maintainedSystems,
  experiences,
  navLinks,
  profile,
  projects,
  services,
  stats,
  techStack,
} from "@/lib/data";

const socials = [
  { label: "GitHub", href: profile.github, icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

// Entries still holding "[isi]" placeholder text stay hidden until real data is filled in lib/data.ts.
const isFilled = (text?: string) => Boolean(text) && !text!.includes("[isi");
const liveProjects = projects
  .filter((p) => !p.placeholder)
  .map((p) => (isFilled(p.role) ? p : { ...p, role: undefined }));
const liveCertificates = certificates.filter((c) => !c.placeholder);
const liveLearning = learning.filter((l) => !l.placeholder);
const showGrowth = liveCertificates.length > 0 || liveLearning.length > 0;

const serviceIcons = {
  frontend: MonitorSmartphone,
  backend: Server,
  data: Database,
} as const;

const bandWords = [
  "Fullstack Developer",
  "Laravel",
  "React",
  "REST API",
  "TypeScript",
  "MySQL",
  "SQL Server",
  "Enterprise Systems",
];

const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-on-primary shadow-card transition hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const btnSecondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-card px-7 py-3.5 font-semibold text-ink shadow-card transition hover:-translate-y-0.5 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-4 text-lg font-semibold text-accent">
      / {children}
    </p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl leading-[1.15] font-extrabold tracking-tight text-ink sm:text-5xl">
      {typeof children === "string" ? <WordsReveal text={children} /> : children}
    </h2>
  );
}

function SocialButtons() {
  return (
    <div className="flex gap-3">
      {socials.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={label}
          className="grid size-11 place-items-center rounded-xl bg-primary text-on-primary transition hover:-translate-y-0.5 hover:bg-primary-hover"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  // Tools marquee: two rows moving in opposite directions, each list doubled for a seamless loop
  const half = Math.ceil(techStack.length / 2);
  const toolRows = [techStack.slice(0, half), techStack.slice(half)];
  const band = [...bandWords, ...bandWords];

  return (
    <>
      <Navbar />

      <main>
        {/* ---------------- Hero ---------------- */}
        <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--line)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-body shadow-card">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                </span>
                Hi, I&apos;m Sugiono, available for new projects
              </span>
            </Reveal>

            <h1 className="relative z-0 mt-6 text-center text-[clamp(3.1rem,11vw,9rem)] leading-[0.88] font-extrabold tracking-[-0.045em]">
              <span className="sr-only">Sugiono, Fullstack Developer</span>
              <SplitChars text="Fullstack" className="block text-ink" delay={0.1} />
              <RiseWord className="text-gradient inline-block" delay={0.45}>
                Developer
              </RiseWord>
            </h1>

            {/* Photo, centered and overlapping the headline */}
            <div className="relative z-10 mx-auto -mt-[clamp(1.5rem,6vw,5.5rem)] w-[min(82vw,380px)]">
              <div
                aria-hidden
                className="absolute inset-x-[4%] bottom-0 aspect-square rounded-full bg-brand-gradient opacity-90 dark:opacity-80"
              />
              <div
                aria-hidden
                className="absolute inset-x-[-10%] bottom-[-6%] aspect-square rounded-full bg-panel/30 blur-3xl"
              />
              <Image
                src={profile.photo}
                alt="Sugiono, fullstack developer, in a navy suit with arms crossed"
                width={1200}
                height={1600}
                preload
                sizes="(min-width: 640px) 380px, 82vw"
                className="relative w-full [mask-image:linear-gradient(to_bottom,black_82%,transparent)]"
              />

              {/* Floating skill chips around the photo */}
              <HeroChips />
            </div>

            {/* Side content: below the photo on mobile, flanking it on desktop */}
            <div className="relative z-20 -mt-10 grid gap-5 pb-14 lg:absolute lg:inset-x-8 lg:bottom-16 lg:mt-0 lg:grid-cols-[minmax(0,300px)_1fr_minmax(0,260px)] lg:items-end lg:pb-0">
              <Reveal delay={0.15} className="rounded-3xl border border-line bg-card/90 p-6 shadow-card-lg backdrop-blur lg:bg-transparent lg:p-0 lg:shadow-none lg:border-0 lg:backdrop-blur-none">
                <p className="flex flex-wrap gap-x-2 font-mono text-sm font-medium text-accent">
                  {["<Frontend />", "<Backend />", "<Database />"].map((t) => (
                    <span key={t} className="whitespace-nowrap">{t}</span>
                  ))}
                </p>
                <p className="mt-3 text-base leading-relaxed text-body">{profile.intro}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#contact" className={btnPrimary}>
                    Hire me <ArrowUpRight className="size-5" />
                  </a>
                  <a href={profile.resume} download className={btnSecondary}>
                    CV <Download className="size-5" />
                  </a>
                </div>
              </Reveal>
              <div className="hidden lg:block" />
              <Reveal delay={0.25} className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                {stats.slice(0, 2).map((s) => (
                  <div key={s.label} className="rounded-3xl border border-line bg-card/90 p-5 shadow-card-lg backdrop-blur">
                    <p className="text-4xl font-extrabold text-ink"><CountUp value={s.value} /></p>
                    <p className="mt-1 text-sm text-muted">{s.label}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>

          {/* Keyword band */}
          <div className="relative z-30 overflow-hidden bg-panel py-4 text-white">
            <ul className="marquee-track-fast flex w-max items-center gap-8 font-mono text-sm font-medium tracking-wider uppercase sm:text-base">
              {band.map((w, i) => (
                <li key={`${w}-${i}`} aria-hidden={i >= bandWords.length} className="flex items-center gap-8">
                  {w}
                  <Code2 className="size-4 opacity-70" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- Quick links ---------------- */}
        <section aria-label="Quick links" className="py-16">
          <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-3">
            {[
              { title: "About me", text: "Fullstack developer based in Jakarta, Indonesia.", href: "#about", cta: "Learn more" },
              { title: "My work", text: "Enterprise platforms used by real operational teams.", href: "#portfolio", cta: "Browse portfolio" },
            ].map((item) => (
              <div key={item.title}>
                <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-line bg-card p-7 shadow-card transition hover:-translate-y-1 hover:shadow-card-lg">
                  <div>
                    <h2 className="text-xl font-bold text-ink">{item.title}</h2>
                    <p className="mt-2 text-muted">{item.text}</p>
                  </div>
                  <a href={item.href} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
                    {item.cta} <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            ))}
            <div>
              <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-line bg-card p-7 shadow-card transition hover:-translate-y-1 hover:shadow-card-lg">
                <div>
                  <h2 className="text-xl font-bold text-ink">Follow me</h2>
                  <p className="mt-2 text-muted">Code, career updates, and contact.</p>
                </div>
                <SocialButtons />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- About ---------------- */}
        <section id="about" className="bg-soft py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="relative mx-auto w-full max-w-md lg:mx-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-card">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:32px_32px]"
                />
                <Image
                  src={profile.photoAbout}
                  alt="Sugiono smiling, hands in pockets"
                  width={672}
                  height={1422}
                  sizes="(min-width: 1024px) 420px, 85vw"
                  className="absolute top-[6%] left-1/2 h-auto w-[92%] max-w-none -translate-x-1/2"
                />
              </div>
              <div className="absolute -right-3 bottom-8 rounded-2xl border border-line bg-card px-5 py-4 shadow-card-lg sm:-right-8">
                <p className="text-sm text-muted">Based in</p>
                <p className="mt-1 flex items-center gap-1.5 font-bold text-ink">
                  <MapPin className="size-4 text-accent" /> Jakarta, ID
                </p>
              </div>
            </div>

            <div>
              <Eyebrow>About me</Eyebrow>
              <SectionTitle>
                One developer for the whole stack, since 2020
              </SectionTitle>
              {profile.about.map((p) => (
                <p key={p.slice(0, 20)} className="mt-6 text-lg leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              <div className="mt-9 grid grid-cols-3 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-3xl border border-line bg-card p-5 shadow-card">
                    <p className="text-3xl font-extrabold text-ink sm:text-4xl"><CountUp value={s.value} /></p>
                    <p className="mt-2 text-sm text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-9 font-semibold text-ink">Previously worked at</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {companies.map((c) => (
                  <li
                    key={c}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink"
                  >
                    <Briefcase className="size-4 text-accent" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------------- Services / skills ---------------- */}
        <section id="services" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Eyebrow>What I do</Eyebrow>
              <SectionTitle>
                Fullstack, from the database to the interface
              </SectionTitle>
              <p className="mt-5 text-lg text-muted">
                I take a feature from requirement to production across every layer, so nothing gets lost between teams.
              </p>
            </div>

            <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
              {services.map((s) => {
                const Icon = serviceIcons[s.key as keyof typeof serviceIcons];
                return (
                  <div key={s.title}>
                    <article className="relative h-full rounded-3xl border border-line bg-card p-8 shadow-card transition hover:-translate-y-1 hover:border-accent hover:shadow-card-lg">
                      <span className="grid size-14 place-items-center rounded-2xl bg-panel text-white shadow-card">
                        <Icon className="size-6" />
                      </span>
                      <h3 className="mt-6 text-2xl font-bold text-ink">{s.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {s.tools.map((tool) => (
                          <li key={tool} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs font-medium text-body">
                            {tool}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          <div id="skills" className="mt-20">
            <p className="text-center text-lg font-semibold text-ink">
              Tools I use every day
            </p>
            <div className="marquee relative mt-8 space-y-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              {toolRows.map((row, r) => (
                <ul key={r} className={`flex w-max gap-5 py-1 ${r === 0 ? "marquee-track" : "marquee-track-reverse"}`}>
                  {[...row, ...row].map((t, i) => (
                    <li
                      key={`${t.name}-${i}`}
                      aria-hidden={i >= row.length}
                      className="flex w-60 shrink-0 items-center gap-4 rounded-3xl border border-line bg-card p-4 shadow-card"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-soft">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={t.icon} alt="" width={26} height={26} className="size-[26px]" />
                      </span>
                      <span>
                        <span className="block font-bold text-ink">{t.name}</span>
                        <span className="block text-sm text-muted">{t.note}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Portfolio ---------------- */}
        <section id="portfolio" className="bg-soft py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <Eyebrow>My portfolio</Eyebrow>
                <SectionTitle>Take a look at the latest projects I&apos;ve done</SectionTitle>
                <p className="mt-5 text-lg leading-relaxed text-muted">
                  Systems I built end to end on my own, and team projects where I owned my part.
                </p>
              </div>
              <a href={profile.github} target="_blank" rel="noreferrer" className={`${btnSecondary} shrink-0`}>
                <FaGithub className="size-5" /> View GitHub
              </a>
            </div>

            <div className="mt-12">
              <ProjectsGrid projects={liveProjects} />
            </div>

            <Reveal className="mt-12">
              <h3 className="flex items-center gap-2.5 text-lg font-bold text-ink">
                <Wrench className="size-5 text-accent" aria-hidden /> Also maintained and extended
              </h3>
              <p className="mt-2 max-w-2xl text-muted">
                Live systems I keep running and grow with new features.
              </p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {maintainedSystems.map((m) => (
                  <li key={m.title} className="rounded-3xl border border-line bg-card p-5 shadow-card">
                    <p className="font-bold text-ink">{m.title}</p>
                    <p className="mt-1 font-mono text-sm text-muted">{m.note}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ---------------- CTA band ---------------- */}
        <section aria-label="Work with me" className="py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div>
              <div className="relative overflow-hidden rounded-[2rem] bg-panel px-8 pt-12 text-white sm:px-14 md:pb-0 lg:pt-16">
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] [background-size:36px_36px]"
                />
                <div className="relative grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
                  <div className="pb-12 lg:pb-16">
                    <p className="text-lg font-semibold opacity-90">/ Let&apos;s work together</p>
                    <h2 className="mt-4 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">
                      Need one developer who can ship the whole feature?
                    </h2>
                    <p className="mt-5 max-w-xl text-lg opacity-90">
                      From database tables to the button your users click, I can build it, connect it, and keep it running.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href="#contact"
                        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-panel transition hover:-translate-y-0.5"
                      >
                        Start a project <ArrowUpRight className="size-5" />
                      </a>
                      <a
                        href={profile.resume}
                        download
                        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                      >
                        Download CV <Download className="size-5" />
                      </a>
                    </div>
                  </div>
                  <div className="relative hidden h-[440px] overflow-hidden md:block">
                    <Image
                      src={profile.photoCta}
                      alt=""
                      width={672}
                      height={1422}
                      sizes="320px"
                      className="absolute top-0 left-1/2 h-auto w-full max-w-[310px] -translate-x-1/2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Experience ---------------- */}
        <section id="experience" className="bg-soft py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <Eyebrow>Experience</Eyebrow>
              <SectionTitle>Where I&apos;ve worked and what I delivered</SectionTitle>
            </div>

            <ol className="relative mt-14 space-y-8 border-l-2 border-line pl-8 sm:pl-12">
              {experiences.map((e) => (
                <li key={`${e.company}-${e.period}`} className="relative">
                  <span className="absolute top-8 -left-[41px] size-4 rounded-full border-4 border-soft bg-accent ring-2 ring-accent sm:-left-[57px]" />
                  <div>
                    <article className="rounded-3xl border border-line bg-card p-7 shadow-card sm:p-9">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold text-ink">{e.position}</h3>
                          <p className="mt-1 font-semibold text-accent">{e.company}</p>
                        </div>
                        <div className="sm:text-right">
                          <span className="rounded-full bg-accent-soft px-4 py-1.5 font-mono text-sm font-medium text-accent">
                            {e.period}
                          </span>
                          <p className="mt-2 text-sm text-muted">{e.location}</p>
                        </div>
                      </div>
                      <p className="mt-5 leading-relaxed text-muted">{e.description}</p>
                      <ul className="mt-5 space-y-2">
                        {e.points.map((pt) => (
                          <li key={pt} className="flex gap-3 text-body">
                            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                      {e.tech.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {e.tech.map((t) => (
                          <li key={t} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs font-medium text-body">
                            {t}
                          </li>
                        ))}
                      </ul>
                      )}
                    </article>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- Certificates & learning ---------------- */}
        {showGrowth && (
        <section id="growth" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>Growth</Eyebrow>
              <SectionTitle>
                {liveLearning.length > 0
                  ? "Certificates and what I'm learning now"
                  : "Certificates and recognition"}
              </SectionTitle>
            </Reveal>

            <div className="mt-14 grid gap-14">
              {liveCertificates.length > 0 && (
              <Reveal>
                <h3 className="flex items-center gap-2.5 text-xl font-bold text-ink">
                  <Award className="size-5 text-accent" aria-hidden /> Certificates
                </h3>
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {liveCertificates.map((c, i) => (
                    <li key={`${c.title}-${i}`} className="flex items-center gap-4 rounded-3xl border border-line bg-card p-5 shadow-card">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
                        {c.kind === "Patent" ? (
                          <Award className="size-5" aria-hidden />
                        ) : (
                          <BadgeCheck className="size-5" aria-hidden />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-ink">{c.title}</p>
                        <p className="mt-0.5 font-mono text-sm text-muted">
                          {[c.kind, c.issuer, c.year].filter(Boolean).join(" · ")}
                        </p>
                      </div>
                      {c.url ? (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border border-line px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          Verify <ArrowUpRight className="size-4" aria-hidden />
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </Reveal>
              )}

              {liveLearning.length > 0 && (
              <Reveal delay={0.1}>
                <h3 className="flex items-center gap-2.5 text-xl font-bold text-ink">
                  <Sparkles className="size-5 text-accent" aria-hidden /> Currently learning
                </h3>
                <ul className="mt-6 grid gap-4 md:grid-cols-3">
                  {liveLearning.map((l, i) => (
                    <li key={`${l.topic}-${i}`} className="rounded-3xl border border-line bg-card p-5 shadow-card">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-bold text-ink">{l.topic}</p>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-medium text-accent">
                          <span className="size-1.5 rounded-full bg-accent" aria-hidden /> {l.status}
                        </span>
                      </div>
                      <p className="mt-2 leading-relaxed text-muted">{l.note}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
              )}
            </div>
          </div>
        </section>
        )}

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className={`${showGrowth ? "bg-soft " : ""}py-24 lg:py-32`}>
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Eyebrow>Contact</Eyebrow>
              <SectionTitle>
                Interested in working together? Let&apos;s talk
              </SectionTitle>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Have a system to build, an API to integrate, or a workflow to digitize? Send me a message and I&apos;ll get back to you soon.
              </p>

              <div className={`relative mt-10 overflow-hidden rounded-[2rem] border border-line ${showGrowth ? "bg-card" : "bg-soft"}`}>
                <div className="grid grid-cols-[1fr_auto] items-end">
                  <div className="space-y-4 p-6 sm:p-8">
                    <a href={`mailto:${profile.email}`} className="group block">
                      <span className="flex items-center gap-2 text-sm text-muted">
                        <Mail className="size-4 text-accent" /> Email me
                      </span>
                      <span className="mt-1 block font-semibold break-all text-ink group-hover:text-accent">
                        {profile.email}
                      </span>
                    </a>
                    <div>
                      <span className="flex items-center gap-2 text-sm text-muted">
                        <MapPin className="size-4 text-accent" /> Location
                      </span>
                      <span className="mt-1 block font-semibold text-ink">{profile.location}</span>
                    </div>
                    <div className="pt-2">
                      <SocialButtons />
                    </div>
                  </div>
                  <div className="relative h-60 w-36 overflow-hidden sm:h-80 sm:w-60">
                    <Image
                      src={profile.photoContact}
                      alt=""
                      width={672}
                      height={1422}
                      sizes="(min-width: 640px) 240px, 144px"
                      className="absolute top-3 left-0 h-auto w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <div className="rounded-3xl border border-line bg-card p-7 shadow-card-lg sm:p-10">
                <ContactForm email={profile.email} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- Footer ---------------- */}
      <footer className="border-t border-line bg-soft">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="size-16 overflow-hidden rounded-full bg-brand-gradient">
                <Image
                  src={profile.photo}
                  alt=""
                  width={128}
                  height={170}
                  className="mt-1 w-full scale-[1.9] object-cover object-top [transform-origin:50%_8%]"
                />
              </span>
              <div>
                <p className="text-xl font-bold text-ink">{profile.name}</p>
                <p className="text-muted">{profile.title}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-muted">
              Building stable, maintainable systems, from the database to the interface.
            </p>
            <a href="#contact" className={`${btnPrimary} mt-6`}>
              Get in touch
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="font-bold text-ink">Pages</p>
            <ul className="mt-5 grid grid-cols-2 gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-muted transition hover:text-accent">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-bold text-ink">Contact</p>
            <p className="mt-5 text-sm text-muted">Email me:</p>
            <a href={`mailto:${profile.email}`} className="font-semibold break-all text-ink hover:text-accent">
              {profile.email}
            </a>
            <div className="mt-6">
              <SocialButtons />
            </div>
          </div>
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-7xl px-5 py-6 text-center font-mono text-xs text-muted sm:px-8">
            © {new Date().getFullYear()} Sugiono, Fullstack Developer
          </p>
        </div>
      </footer>
    </>
  );
}
