import Image from "next/image";
import { ArrowUpRight, Briefcase, Download, Mail, MapPin, Server, Layers } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Navbar from "@/components/navbar";
import Reveal from "@/components/reveal";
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

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-accent-hover";
const btnSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-7 py-4 font-semibold text-ink shadow-card transition hover:-translate-y-0.5 hover:border-accent hover:text-accent";

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-4 text-lg font-medium text-accent">
      <span className="mr-1">/</span> {children}
    </p>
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
          className="grid size-11 place-items-center rounded-xl bg-accent text-white transition hover:-translate-y-0.5 hover:bg-accent-hover"
        >
          <Icon className="size-[18px]" />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  const marquee = [...techStack, ...techStack];

  return (
    <>
      <Navbar />

      <main>
        {/* ---------------- Hero ---------------- */}
        <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--line)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
          />
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium text-body shadow-card">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                </span>
                Available for new projects
              </span>
              <h1 className="mt-6 text-5xl leading-[1.1] font-bold tracking-tight text-ink sm:text-6xl lg:text-7xl">
                I&apos;m Sugiono, a <span className="text-accent">Backend Web Developer</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
                {profile.intro}
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#contact" className={btnPrimary}>
                  Get in touch <ArrowUpRight className="size-5" />
                </a>
                <a href={profile.resume} download className={btnSecondary}>
                  Download CV <Download className="size-5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-accent/25 via-accent-soft to-transparent blur-2xl" />
              <div className="overflow-hidden rounded-[2rem] border border-line bg-card shadow-card-lg">
                <Image
                  src={profile.photo}
                  alt="Portrait of Sugiono"
                  width={1792}
                  height={2390}
                  preload
                  sizes="(min-width: 1024px) 448px, 90vw"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <div className="absolute -left-4 bottom-10 rounded-2xl border border-line bg-card px-5 py-4 shadow-card-lg sm:-left-10">
                <p className="text-3xl font-bold text-ink">3+</p>
                <p className="text-sm text-muted">Years of experience</p>
              </div>
              <div className="absolute -right-3 top-10 flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 shadow-card-lg sm:-right-8">
                <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Server className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">Laravel · REST API</p>
                  <p className="text-xs text-muted">Enterprise systems</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Quick links row */}
          <div className="mx-auto mt-20 grid max-w-7xl gap-5 px-5 sm:px-8 md:grid-cols-3">
            {[
              { title: "About me", text: "Backend developer based in Jakarta, Indonesia.", href: "#about", cta: "Learn more" },
              { title: "My work", text: "Enterprise platforms for real operational teams.", href: "#portfolio", cta: "Browse portfolio" },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-line bg-card p-7 shadow-card">
                  <div>
                    <h2 className="text-xl font-bold text-ink">{item.title}</h2>
                    <p className="mt-2 text-muted">{item.text}</p>
                  </div>
                  <a href={item.href} className="inline-flex items-center gap-1.5 font-semibold text-accent hover:underline">
                    {item.cta} <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.16}>
              <div className="flex h-full flex-col justify-between gap-5 rounded-3xl border border-line bg-card p-7 shadow-card">
                <div>
                  <h2 className="text-xl font-bold text-ink">Follow me</h2>
                  <p className="mt-2 text-muted">Code, career updates, and contact.</p>
                </div>
                <SocialButtons />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- About ---------------- */}
        <section id="about" className="bg-soft py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <Eyebrow>About me</Eyebrow>
              <h2 className="text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
                I&apos;ve been building web systems since 2020
              </h2>
              {profile.about.map((p) => (
                <p key={p.slice(0, 20)} className="mt-6 text-lg leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              <div className="mt-9 flex flex-wrap items-center gap-5 text-muted">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="size-5 text-accent" /> {profile.location}
                </span>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-accent">
                  <Mail className="size-5 text-accent" /> {profile.email}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-3xl border border-line bg-card p-7 shadow-card">
                    <p className="text-5xl font-bold text-ink">{s.value}</p>
                    <p className="mt-3 text-muted">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-3xl border border-line bg-card p-7 shadow-card">
                <p className="text-sm font-semibold tracking-wider text-muted uppercase">Previously worked at</p>
                <ul className="mt-5 flex flex-wrap gap-3">
                  {companies.map((c) => (
                    <li
                      key={c}
                      className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-2 text-sm font-semibold text-accent"
                    >
                      <Briefcase className="size-4" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Skills ---------------- */}
        <section id="skills" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>My skills</Eyebrow>
              <h2 className="text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
                My extensive list of skills
              </h2>
            </Reveal>
          </div>

          <div className="marquee relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <ul className="marquee-track flex w-max gap-5 py-3">
              {marquee.map((t, i) => (
                <li
                  key={`${t.name}-${i}`}
                  aria-hidden={i >= techStack.length}
                  className="flex w-64 shrink-0 items-center gap-4 rounded-3xl border border-line bg-card p-5 shadow-card"
                >
                  <span className="grid size-14 shrink-0 place-items-center rounded-full bg-soft">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.icon} alt="" width={30} height={30} loading="lazy" className="size-[30px]" />
                  </span>
                  <span>
                    <span className="block text-lg font-bold text-ink">{t.name}</span>
                    <span className="block text-sm text-muted">{t.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto mt-14 grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-2">
            {services.map((s, i) => {
              const Icon = i === 0 ? Server : Layers;
              return (
                <Reveal key={s.title} delay={i * 0.1}>
                  <article className="h-full rounded-3xl border border-line bg-card p-8 shadow-card transition hover:-translate-y-1 hover:shadow-card-lg">
                    <span className="grid size-14 place-items-center rounded-2xl bg-accent text-white">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-6 text-2xl font-bold text-ink">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {s.tools.map((tool) => (
                        <li key={tool} className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-body">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ---------------- Portfolio ---------------- */}
        <section id="portfolio" className="bg-soft py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <Eyebrow>My portfolio</Eyebrow>
                <h2 className="text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
                  Take a look at the latest projects I&apos;ve done
                </h2>
              </div>
              <a href={profile.github} target="_blank" rel="noreferrer" className={`${btnSecondary} shrink-0`}>
                <FaGithub className="size-5" /> View GitHub
              </a>
            </Reveal>

            <div className="mt-14 grid gap-8 md:grid-cols-2">
              {projects.map((p, i) => (
                <Reveal key={p.title} delay={(i % 2) * 0.1}>
                  <article className="group h-full overflow-hidden rounded-3xl border border-line bg-card shadow-card transition hover:-translate-y-1 hover:shadow-card-lg">
                    <div className="overflow-hidden border-b border-line bg-soft">
                      <Image
                        src={p.image}
                        alt={`${p.title} preview`}
                        width={1200}
                        height={750}
                        sizes="(min-width: 768px) 600px, 100vw"
                        className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-7 sm:p-8">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-white">
                          {p.category}
                        </span>
                        {p.tags.map((t) => (
                          <span key={t} className="rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-semibold text-accent">
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3 className="mt-5 text-2xl font-bold text-ink">{p.title}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{p.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Experience ---------------- */}
        <section id="experience" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>Experience</Eyebrow>
              <h2 className="text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
                Where I&apos;ve worked and what I delivered
              </h2>
            </Reveal>

            <ol className="relative mt-14 space-y-8 border-l-2 border-line pl-8 sm:pl-12">
              {experiences.map((e, i) => (
                <li key={`${e.company}-${e.period}`} className="relative">
                  <span className="absolute top-8 -left-[41px] size-4 rounded-full border-4 border-bg bg-accent ring-2 ring-accent sm:-left-[57px]" />
                  <Reveal delay={i * 0.05}>
                    <article className="rounded-3xl border border-line bg-card p-7 shadow-card sm:p-9">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold text-ink">{e.position}</h3>
                          <p className="mt-1 font-semibold text-accent">{e.company}</p>
                        </div>
                        <div className="text-right">
                          <span className="rounded-full bg-accent-soft px-4 py-1.5 text-sm font-semibold text-accent">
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
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {e.tech.map((t) => (
                          <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-body">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className="bg-soft py-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <Eyebrow>Contact</Eyebrow>
              <h2 className="text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
                Interested in working together?{" "}
                <span className="text-accent">Let&apos;s talk</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                Have a system to build, an API to integrate, or a workflow to digitize? Send me a message and I&apos;ll get back to you soon.
              </p>
              <div className="mt-9 space-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 shadow-card transition hover:border-accent"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Mail className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">Email me</span>
                    <span className="block font-semibold text-ink">{profile.email}</span>
                  </span>
                </a>
                <div className="flex items-center gap-4 rounded-2xl border border-line bg-card p-5 shadow-card">
                  <span className="grid size-12 place-items-center rounded-xl bg-accent-soft text-accent">
                    <MapPin className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">Location</span>
                    <span className="block font-semibold text-ink">{profile.location}</span>
                  </span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-line bg-card p-7 shadow-card-lg sm:p-10">
                <ContactForm email={profile.email} />
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------------- Footer ---------------- */}
      <footer className="border-t border-line bg-bg">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={profile.photo}
                alt=""
                width={64}
                height={64}
                className="size-16 rounded-full object-cover object-top"
              />
              <div>
                <p className="text-xl font-bold text-ink">{profile.name}</p>
                <p className="text-muted">{profile.title}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-muted">
              Building stable, maintainable systems for real operational teams.
            </p>
            <a href="#contact" className={`${btnPrimary} mt-6`}>
              Get in touch
            </a>
          </div>
          <div>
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
          </div>
          <div>
            <p className="font-bold text-ink">Contact</p>
            <p className="mt-5 text-sm text-muted">Email me:</p>
            <a href={`mailto:${profile.email}`} className="font-semibold text-ink hover:text-accent">
              {profile.email}
            </a>
            <div className="mt-6">
              <SocialButtons />
            </div>
          </div>
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-7xl px-5 py-6 text-center text-sm text-muted sm:px-8">
            © {new Date().getFullYear()} Sugiono. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
