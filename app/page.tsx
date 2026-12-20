import Image from "next/image";
import {
  ArrowUpRight,
  Briefcase,
  Database,
  Download,
  Mail,
  MapPin,
  MonitorSmartphone,
  Server,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import LogoMark, { MARK_PILLS, MARK_STROKE } from "@/components/logo-mark";
import Navbar from "@/components/navbar";
import {
  CountUp,
  FadeIn,
  HeadlineLines,
  HeroPhoto,
  HeroPills,
  Reveal,
  RevealGroup,
  RevealItem,
  ScrollProgress,
  ScrollRise,
  TimelineRail,
} from "@/components/motion";
import ContactForm from "@/components/contact-form";
import {
  companies,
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

const serviceIcons = {
  frontend: MonitorSmartphone,
  backend: Server,
  data: Database,
} as const;

/* Shared pieces ------------------------------------------------------------ */

const card = "rounded-2xl border border-line bg-card";
const panel = "rounded-[20px] border border-line bg-card";
const btnPrimary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-primary px-5 font-medium text-on-primary transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.98]";
const btnSecondary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-[10px] border border-line bg-card px-5 font-medium text-ink transition-[border-color,transform] duration-150 hover:border-line-strong active:scale-[0.98]";

// Signature: the 45° pill from the logo, standing in for the "/" before each section label
function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-4 flex items-center gap-2 text-base font-medium text-accent">
      <svg viewBox="0 0 12 16" aria-hidden="true" className="h-4 w-3">
        <line x1="3" y1="13" x2="9" y2="3" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
      {children}
    </p>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-4xl leading-[1.12] font-medium tracking-[-0.02em] text-ink sm:text-5xl">
      {children}
    </h2>
  );
}

function SocialButtons() {
  return (
    <div className="flex gap-2">
      {socials.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={label}
          className="grid size-11 place-items-center rounded-[10px] border border-line bg-card text-body transition-colors duration-150 hover:border-line-strong hover:text-ink"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}
    </div>
  );
}

function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-md border border-line px-2 py-1 font-mono text-xs text-body">{children}</span>
  );
}

// A project screenshot inside a plain window frame
function WindowFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden border-b border-line bg-soft">
      <div className="flex h-8 items-center gap-1.5 border-b border-line px-4" aria-hidden="true">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
      </div>
      {children}
    </div>
  );
}

/* Page --------------------------------------------------------------------- */

export default function Home() {
  const [featured, ...otherProjects] = projects;
  // Three rows for the zigzag marquee
  const toolRows = [techStack.slice(0, 5), techStack.slice(5, 10), techStack.slice(10)];

  return (
    <>
      <Navbar />
      <ScrollProgress />

      <main>
        {/* ---------------- Hero ---------------- */}
        <section id="home" className="relative overflow-hidden border-b border-line pt-24 sm:pt-28 lg:pt-24">
          {/* Sizes follow the viewport height so the whole hero fits on a laptop screen */}
          <div className="relative mx-auto flex max-w-7xl flex-col px-6 sm:px-8 lg:block">
            <div className="relative z-10 order-1">
              <FadeIn>
                <p className="text-center text-base text-body">I&apos;m Sugiono, open to new projects</p>
              </FadeIn>
              <h1 className="mt-3 text-center text-[clamp(2.75rem,min(10.5vw,15svh),8.5rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-ink">
                <span className="sr-only">Sugiono, </span>
                <HeadlineLines lines={["Fullstack", "Developer"]} />
              </h1>
            </div>

            {/* The moment: portrait over the logo's two pills, which draw in and drift on scroll */}
            <div className="relative order-3 mx-auto mt-10 w-[min(76vw,340px)] lg:-mt-[clamp(1rem,4.5vw,4.5rem)] lg:w-[min(380px,44svh)]">
              <HeroPills pills={MARK_PILLS} stroke={MARK_STROKE} />
              <HeroPhoto>
                <Image
                  src={profile.photo}
                  alt="Sugiono in a navy suit with arms crossed"
                  width={1200}
                  height={1600}
                  preload
                  sizes="(min-width: 1024px) 380px, 76vw"
                  className="w-full [mask-image:linear-gradient(to_bottom,black_86%,transparent)]"
                />
              </HeroPhoto>
            </div>

            {/* Intro and figures: under the headline on mobile, beside the photo on desktop */}
            <div className="relative z-30 order-2 mt-8 grid gap-6 lg:absolute lg:inset-x-8 lg:bottom-12 lg:mt-0 lg:grid-cols-[minmax(0,360px)_1fr_minmax(0,240px)] lg:items-end">
              <FadeIn delay={0.55}>
                <p className="flex flex-wrap gap-x-2 font-mono text-sm text-accent">
                  {["<Frontend />", "<Backend />", "<Database />"].map((t) => (
                    <span key={t} className="whitespace-nowrap">{t}</span>
                  ))}
                </p>
                <p className="mt-3 text-base leading-relaxed text-body">{profile.intro}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#contact" className={btnPrimary}>
                    Get in touch <ArrowUpRight className="size-[18px]" />
                  </a>
                  <a href={profile.resume} download className={btnSecondary}>
                    Download CV <Download className="size-[18px]" />
                  </a>
                </div>
              </FadeIn>
              <div className="hidden lg:block" />
              <FadeIn delay={0.7} className="grid grid-cols-2 gap-4 lg:grid-cols-1">
                {stats.slice(0, 2).map((s) => (
                  <div key={s.label} className={`${card} bg-card/90 p-5 backdrop-blur-sm`}>
                    <CountUp value={s.value} className="text-3xl font-medium tabular-nums text-ink" />
                    <p className="mt-1 text-sm text-muted">{s.label}</p>
                  </div>
                ))}
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ---------------- Quick links ---------------- */}
        <section aria-label="Quick links" className="py-16">
          <RevealGroup className="mx-auto grid max-w-7xl gap-4 px-6 sm:px-8 md:grid-cols-3">
            {[
              { title: "About me", text: "Fullstack developer based in Jakarta, Indonesia", href: "#about", cta: "Learn more" },
              { title: "My work", text: "Enterprise platforms used by real operational teams", href: "#portfolio", cta: "Browse portfolio" },
            ].map((item) => (
              <RevealItem key={item.title} className={`${card} flex flex-col justify-between gap-6 p-6 transition-colors duration-150 hover:border-line-strong`}>
                <div>
                  <h2 className="text-lg font-medium text-ink">{item.title}</h2>
                  <p className="mt-1 text-body">{item.text}</p>
                </div>
                <a href={item.href} className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
                  {item.cta} <ArrowUpRight className="size-4" />
                </a>
              </RevealItem>
            ))}
            <RevealItem className={`${card} flex flex-col justify-between gap-6 p-6 transition-colors duration-150 hover:border-line-strong`}>
              <div>
                <h2 className="text-lg font-medium text-ink">Follow me</h2>
                <p className="mt-1 text-body">Code, career updates and contact</p>
              </div>
              <SocialButtons />
            </RevealItem>
          </RevealGroup>
        </section>

        {/* ---------------- About ---------------- */}
        <section id="about" className="border-y border-line bg-soft py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
            <Reveal className="relative mx-auto w-full max-w-md">
              <div className={`${panel} overflow-hidden pt-8`}>
                <Image
                  src={profile.photoAbout}
                  alt="Sugiono smiling, hands in pockets"
                  width={672}
                  height={1422}
                  sizes="(min-width: 1024px) 448px, 90vw"
                  className="mx-auto h-[520px] w-auto object-contain object-bottom"
                />
              </div>
              <div className={`${card} absolute right-4 bottom-4 px-4 py-3 shadow-card-lg`}>
                <p className="text-sm text-muted">Based in</p>
                <p className="mt-0.5 flex items-center gap-1.5 font-medium text-ink">
                  <MapPin className="size-4 text-muted" /> Jakarta, Indonesia
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <Eyebrow>About me</Eyebrow>
              <SectionTitle>One developer for the whole stack, since 2020</SectionTitle>
              {profile.about.map((p) => (
                <p key={p.slice(0, 20)} className="mt-6 text-lg leading-relaxed text-body">
                  {p}
                </p>
              ))}
              <dl className="mt-8 grid grid-cols-3 gap-4">
                {stats.map((s) => (
                  <div key={s.label} className={`${card} flex flex-col-reverse p-5`}>
                    <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                    <dd>
                      <CountUp value={s.value} className="text-3xl font-medium tabular-nums text-ink" />
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 text-sm font-medium text-ink">Previously worked at</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {companies.map((c) => (
                  <li key={c} className="inline-flex items-center gap-2 rounded-[10px] border border-line bg-card px-3 py-2 text-sm text-ink">
                    <Briefcase className="size-4 text-muted" /> {c}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Services / tools ---------------- */}
        <section id="services" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>What I do</Eyebrow>
              <SectionTitle>Fullstack, from the database to the interface</SectionTitle>
              <p className="mt-5 text-lg text-body">
                I take a feature from requirement to production across every layer, so nothing gets lost between teams.
              </p>
            </Reveal>

            <RevealGroup className="mt-12 grid gap-4 lg:grid-cols-3">
              {services.map((s) => {
                const Icon = serviceIcons[s.key as keyof typeof serviceIcons];
                return (
                  <RevealItem as="article" key={s.title} className={`${card} group p-6 transition-colors duration-150 hover:border-line-strong`}>
                    <span className="grid size-10 place-items-center rounded-[10px] border border-line bg-soft text-ink transition-[background-color,color,transform] duration-300 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-on-primary">
                      <Icon className="size-[18px]" />
                    </span>
                    <h3 className="mt-5 text-xl font-medium text-ink">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-body">{s.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {s.tools.map((tool) => (
                        <li key={tool}>
                          <Tag>{tool}</Tag>
                        </li>
                      ))}
                    </ul>
                  </RevealItem>
                );
              })}
            </RevealGroup>

          </div>

          <div id="skills" className="mt-16">
            <Reveal className="mx-auto max-w-7xl px-6 sm:px-8">
              <h3 className="text-lg font-medium text-ink">Tools I use every day</h3>
            </Reveal>
            <div className="marquee mt-6 space-y-3 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              {toolRows.map((row, r) => (
                <ul
                  key={r}
                  data-dir={r % 2 ? "right" : "left"}
                  style={{ "--marquee-speed": `${36 + r * 6}s` } as React.CSSProperties}
                  className="marquee-row flex w-max gap-3 py-1.5"
                >
                  {[...row, ...row, ...row, ...row].map((t, i) => (
                    <li
                      key={`${t.name}-${i}`}
                      aria-hidden={i >= row.length}
                      className="marquee-item flex w-52 shrink-0 items-center gap-3 rounded-[10px] border border-line bg-card px-4 py-3"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={t.icon} alt="" width={24} height={24} className="size-6" />
                      <span>
                        <span className="block text-sm font-medium text-ink">{t.name}</span>
                        <span className="block text-xs text-muted">{t.note}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Portfolio ---------------- */}
        <section id="portfolio" className="border-y border-line bg-soft py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <Eyebrow>My portfolio</Eyebrow>
                <SectionTitle>Take a look at the latest projects I&apos;ve done</SectionTitle>
              </div>
              <a href={profile.github} target="_blank" rel="noreferrer" className={`${btnSecondary} shrink-0`}>
                <FaGithub className="size-[18px]" /> View GitHub
              </a>
            </Reveal>

            {/* Featured project */}
            <Reveal className="mt-12">
            <article className={`${card} group grid overflow-hidden transition-colors duration-150 hover:border-line-strong lg:grid-cols-[1.3fr_1fr]`}>
              <div className="lg:border-r lg:border-line">
                <WindowFrame>
                  <Image
                    src={featured.image}
                    alt={`${featured.title} preview`}
                    width={1200}
                    height={750}
                    sizes="(min-width: 1024px) 720px, 100vw"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </WindowFrame>
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="text-sm font-medium text-accent">{featured.category}</p>
                <h3 className="mt-2 text-3xl font-medium tracking-[-0.02em] text-ink">{featured.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-body">{featured.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </article>
            </Reveal>

            <RevealGroup className="mt-4 grid gap-4 md:grid-cols-2">
              {otherProjects.map((p) => (
                <RevealItem as="article" key={p.title} className={`${card} group overflow-hidden transition-colors duration-150 hover:border-line-strong`}>
                  <WindowFrame>
                    <Image
                      src={p.image}
                      alt={`${p.title} preview`}
                      width={1200}
                      height={750}
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </WindowFrame>
                  <div className="p-6">
                    <p className="text-sm text-muted">{p.category}</p>
                    <h3 className="mt-1 text-xl font-medium text-ink">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-body">{p.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* ---------------- Work with me ---------------- */}
        <section aria-label="Work with me" className="py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <Reveal className="relative overflow-hidden rounded-[20px] border border-line bg-panel px-6 pt-12 text-on-panel sm:px-12 lg:pt-16">
              <div className="grid items-end gap-8 md:grid-cols-[1.3fr_1fr]">
                <div className="pb-12 lg:pb-16">
                  <SectionTitle>
                    <span className="text-on-panel">Need one developer who can ship the whole feature?</span>
                  </SectionTitle>
                  <p className="mt-5 max-w-xl text-lg text-on-panel-muted">
                    From database tables to the button your users click, I can build it, connect it, and keep it running.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href="#contact"
                      className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-on-panel px-5 font-medium text-panel transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.98]"
                    >
                      Start a project <ArrowUpRight className="size-[18px]" />
                    </a>
                    <a
                      href={profile.resume}
                      download
                      className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-white/20 px-5 font-medium text-on-panel transition-colors duration-150 hover:bg-white/10"
                    >
                      Download CV <Download className="size-[18px]" />
                    </a>
                  </div>
                </div>
                <ScrollRise className="hidden md:block">
                  <Image
                    src={profile.photoCta}
                    alt=""
                    width={672}
                    height={1422}
                    sizes="320px"
                    className="mx-auto h-[420px] w-auto object-contain object-bottom"
                  />
                </ScrollRise>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Experience ---------------- */}
        <section id="experience" className="border-y border-line bg-soft py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 sm:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>Experience</Eyebrow>
              <SectionTitle>Where I&apos;ve worked and what I delivered</SectionTitle>
            </Reveal>

            {/* The rail fills with the accent as you scroll through the timeline */}
            <div className="relative mt-12 pl-8 sm:pl-12">
              <TimelineRail />
            <RevealGroup as="ol" className="space-y-4">
              {experiences.map((e) => (
                <RevealItem as="li" key={`${e.company}-${e.period}`} className="relative">
                  {/* Centered on the timeline rule */}
                  <span className="absolute top-8 -left-[36.5px] size-2.5 rounded-full bg-accent ring-4 ring-soft sm:-left-[52.5px]" />
                  <article className={`${card} p-6 transition-colors duration-150 hover:border-line-strong sm:p-8`}>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-medium text-ink">{e.position}</h3>
                        <p className="mt-1 font-medium text-accent">{e.company}</p>
                      </div>
                      <div className="sm:text-right">
                        <p className="font-mono text-sm tabular-nums text-ink">{e.period}</p>
                        <p className="mt-1 text-sm text-muted">{e.location}</p>
                      </div>
                    </div>
                    <p className="mt-4 leading-relaxed text-body">{e.description}</p>
                    <ul className="mt-4 space-y-2">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-body">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-muted" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.tech.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
            </div>
          </div>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className="py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <Reveal>
              <Eyebrow>Contact</Eyebrow>
              <SectionTitle>Interested in working together? Let&apos;s talk</SectionTitle>
              <p className="mt-6 text-lg leading-relaxed text-body">
                Have a system to build, an API to integrate, or a workflow to digitize? Send me a message and I&apos;ll get back to you soon.
              </p>

              <div className={`${panel} mt-10 overflow-hidden`}>
                <div className="grid grid-cols-[1fr_auto] items-end">
                  <div className="space-y-5 p-6 sm:p-8">
                    <a href={`mailto:${profile.email}`} className="group block">
                      <span className="flex items-center gap-2 text-sm text-muted">
                        <Mail className="size-4" /> Email me
                      </span>
                      <span className="mt-1 block font-medium break-all text-ink group-hover:underline">
                        {profile.email}
                      </span>
                    </a>
                    <div>
                      <span className="flex items-center gap-2 text-sm text-muted">
                        <MapPin className="size-4" /> Location
                      </span>
                      <span className="mt-1 block font-medium text-ink">{profile.location}</span>
                    </div>
                    <SocialButtons />
                  </div>
                  <Image
                    src={profile.photoContact}
                    alt=""
                    width={672}
                    height={1422}
                    sizes="160px"
                    className="h-64 w-auto object-contain object-bottom sm:h-72"
                  />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1} className={`${panel} p-6 shadow-card-lg sm:p-8`}>
              <ContactForm email={profile.email} />
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------------- Footer ---------------- */}
      <footer className="border-t border-line bg-soft">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <span className="size-14 overflow-hidden rounded-full border border-line bg-card">
                <Image
                  src={profile.photo}
                  alt=""
                  width={128}
                  height={170}
                  className="mt-1 w-full scale-[1.9] object-cover object-top [transform-origin:50%_8%]"
                />
              </span>
              <div>
                <p className="text-lg font-medium text-ink">{profile.name}</p>
                <p className="text-sm text-muted">{profile.title}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-body">
              Building stable, maintainable systems, from the database to the interface.
            </p>
            <a href="#contact" className={`${btnPrimary} mt-6`}>
              Get in touch
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="font-medium text-ink">Pages</p>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-body transition-colors duration-150 hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-medium text-ink">Contact</p>
            <p className="mt-4 text-sm text-muted">Email me</p>
            <a href={`mailto:${profile.email}`} className="font-medium break-all text-ink hover:underline">
              {profile.email}
            </a>
            <div className="mt-6">
              <SocialButtons />
            </div>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2.5 px-6 py-6 text-sm text-muted sm:px-8">
            <LogoMark className="size-5 text-ink" />
            <p>© {new Date().getFullYear()} Sugiono, Fullstack Developer</p>
          </div>
        </div>
      </footer>
    </>
  );
}
