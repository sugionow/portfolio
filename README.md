# Sugiono Portfolio

Personal portfolio of Sugiono, a fullstack developer who builds enterprise web systems end to end: database design and REST APIs with Laravel, through to responsive React dashboards used by operational teams.

Live site: [https://sugiono.my.id](https://sugiono.my.id)

## Preview

| Light | Dark |
| --- | --- |
| ![Hero, light mode](public/preview.png) | ![Hero, dark mode](public/preview-dark.png) |
| ![About section, light mode](public/preview-about.png) | ![About section, dark mode](public/preview-about-dark.png) |
| ![Portfolio, light mode](public/preview-portfolio.png) | ![Portfolio, dark mode](public/preview-portfolio-dark.png) |
| ![Experience timeline, light mode](public/preview-experience.png) | ![Experience timeline, dark mode](public/preview-experience-dark.png) |
| ![Certificates and learning, light mode](public/preview-growth.png) | ![Certificates and learning, dark mode](public/preview-growth-dark.png) |
| ![Blog list, light mode](public/preview-blog.png) | ![Blog list, dark mode](public/preview-blog-dark.png) |
| ![Blog article, light mode](public/preview-article.png) | ![Blog article, dark mode](public/preview-article-dark.png) |

## Design

The layout follows the Developer X template as its reference, re-colored to Sugiono's brand guideline.

- **Hero**: a centered "Fullstack Developer" headline with the portrait in the middle on a navy-to-slate circle, eight floating skill chips, a short intro with Hire me and CV buttons, stat cards, and a running keyword band
- **About**: a half-body portrait on a neutral card with a fine grid, a "Based in Jakarta" tag, the bio, stat cards and previous companies
- **Sections**: Quick links, About, Services (frontend, backend, data) with a two-row tools marquee, Portfolio, a call-to-action band, the Experience timeline, Growth (certificates and what I'm learning), Contact, and Footer
- **Hero skills**: eight skill chips with real logos around the portrait (React, TypeScript, Tailwind CSS, MySQL, Laravel, PHP, REST API, SQL Server)
- **Tools marquee**: two rows of the tech stack; the first runs right to left, the second left to right, and both pause on hover
- **Portfolio**: a compact project grid (four columns on desktop) with filters for All, Solo build, Collaboration and Maintained. Each filter shows four cards first, and a "Show more" button reveals the rest. Every card shows whether I built it end to end, built it with a team (with my role), or maintain and extend an existing system, public systems get a "Live site" link, and the tech tags follow what Wappalyzer detects on each live system.
- **Growth**: a copyright registration and eight certificates with issuer and date (Dicoding certificates link to their public verification page), plus three topics I'm currently learning. The first four certificates are shown, and the rest open with "Show more"
- **Experience**: a timeline that shows the two latest roles, with earlier roles behind a "Show more" button
- **Show more lists**: hidden items stay in the HTML so search engines still read them; the button reports `aria-expanded`, and collapsing scrolls back to the top of the list
- **Blog**: articles at `/blog` ([sugiono.my.id/blog](https://sugiono.my.id/blog)), written in a Sanity Studio embedded at `/studio`. Article pages use a readable column with headings, lists, quotes, images and code blocks with a language label, plus the cover as the social share image
- **Light / dark mode**: follows the system setting on the first visit and remembers the visitor's choice
- **Motion** (Framer Motion, in `components/animated-text.tsx` and `components/reveal.tsx`):
  - "Fullstack" flips in letter by letter in 3D, and "Developer" rises out of a mask with a 3D tilt
  - Stat numbers (4+, 14+, 5) count up from 0 when they scroll into view
  - Section headings rise in word by word, and content blocks fade in on scroll
  - Every animation and marquee turns off when `prefers-reduced-motion` is set, so text and numbers show immediately
- **Typography**: Plus Jakarta Sans for the interface and JetBrains Mono for code-style labels

### Brand

The logo mark is two 45° pills that form an "S". It appears in the navbar and as the favicon (`app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`). The SVG favicon switches to its dark version automatically.

| Token | Color | Use |
| --- | --- | --- |
| Ink | `#151413` | Headings, logo, dark-mode background |
| Navy | `#2A4365` | Accent, primary buttons, bands and panels |
| Slate | `#64748B` | Secondary tone, gradient end |
| Ground | `#F5F2EB` | Light-mode background, dark-mode text |

All colors are defined as CSS variables in `app/globals.css` (`:root` for light mode, `.dark` for dark mode) and exposed to Tailwind through `@theme inline`. They were checked against WCAG contrast:

- Muted text uses a deeper slate, `#5B6577`, so it reaches 4.5:1 on the ground color.
- In dark mode the accent becomes a light navy, `#9DB2D3`, with dark text on primary buttons.

## Profile

- Name: Sugiono
- Role: Full-Stack Developer (Laravel, React, TypeScript, SQL Server)
- Website: [https://sugiono.my.id](https://sugiono.my.id)
- GitHub: [https://github.com/sugionow](https://github.com/sugionow)
- LinkedIn: [https://linkedin.com/in/sugiono-gio-b92b2617b](https://linkedin.com/in/sugiono-gio-b92b2617b)
- Email: [soegiono1998@gmail.com](mailto:soegiono1998@gmail.com)

## Featured Work

| Project | Built | Stack | What it does |
| --- | --- | --- | --- |
| [GOC Career Portal](https://career.goc.co.id/) | Solo | Laravel, React, React Router, MySQL | Online applications, hiring pipeline and auto-scored psychometric tests |
| [Magnum Ink Tattoo Studio](https://magnumink.com.au/) | Solo (freelance) | Laravel, Filament, Tailwind CSS | Tattoo studio site for an Australian client: portfolio, artists, styles, pricing, enquiries and FAQs, with an admin panel |
| [Nerman Brand Website](https://nerman.id/) | Solo | WordPress, Elementor, PHP, Swiper | Men's personal care brand site with products, articles and store info |
| SAP Integration Hub | Solo | Laravel, Filament, Livewire, Tailwind CSS, Pusher, SAP | REST API layer over SAP functions with request logging, monitoring and CSV export |
| E-Retur Management System | Solo | Laravel, Filament, Livewire, Tailwind CSS, Pusher, MySQL | 8 tracked approval stages for 490+ returns from 50+ distributor branches |
| [GOECLAIM Claim Management](https://promo.goc.co.id/) | Team (Fullstack Web Developer) | Laravel, MySQL, Bootstrap, jQuery | Online promo claims with document checks and tracking for 200+ distributor branches |
| GOC Sales Info | Team (Fullstack Web Developer) | Laravel, Bootstrap, jQuery, Select2 | Portal where around 400 beauty advisors record attendance with location checks, plus promotions and transactions |
| Sales Monitoring Dashboard | Solo | Laravel, SQL Server | Sales reporting in seconds instead of hours in Excel |
| IT Asset Management System | Solo | Laravel, Bootstrap, MySQL, jQuery | Asset registration, lifecycle tracking and reporting |
| GoBIP Budgeting System | Maintained | Laravel, Bootstrap, jQuery, D3.js | GOC budgeting information system (Go-BIP v3.0) |
| STM Uploader | Maintained | PHP, Bootstrap, jQuery, Chart.js, SAP | Pulls SAP data and generates SAP cubes |
| DDP Weekly Reporting | Maintained | PHP, Bootstrap, jQuery, Chart.js, Moment.js | Weekly DDP input and targets per salesperson and focus product |
| Outlet Apps | Maintained | Laravel, Bootstrap, jQuery, Select2 | Outlet CRM with regional, distributor, area, city and outlet master data |
| Incentive Management System | Maintained | Laravel, Bootstrap, jQuery, Chart.js | Monthly sales incentives with processing, locking and reports |
| Deposit Slip Management System | Maintained | Laravel, Bootstrap, jQuery, D3.js | Bank deposit and transfer slips with recaps and usage charts |


## Experience

| Company | Role | Period |
| --- | --- | --- |
| PT Gloria Origita Cosmetics, Jakarta | IT Programmer | Aug 2023 - Present |
| Magnum Ink Tattoo Studio, Australia | Full-Stack Developer (Freelance) | Dec 2026 - Present |
| Speedlab Indonesia, Jakarta | IT Staff (Contract) | Dec 2022 - Jun 2023 |
| Maeum K-Food, Tegal | Full-Stack Developer (Freelance) | Oct 2021 - Dec 2021 |
| CAN Creative, Semarang | Backend Developer (Intern) | Aug 2020 - Oct 2020 |

## Certificates and Copyright

- Copyright: Sistem Manajemen Restoran dengan Menu Kode QR pada Ma-eum K-Food (No. EC00202240341, 2022)
- Belajar Penerapan Data Science dengan Microsoft Fabric dan Membangun Aplikasi Gen AI dengan Microsoft Azure (Microsoft Elevate, 2026)
- Membangun Aplikasi Gen AI dengan Microsoft Azure (Dicoding, 2026)
- Belajar Penerapan Data Science dengan Microsoft Fabric (Dicoding, 2026)
- Belajar Machine Learning untuk Pemula (Dicoding, 2026)
- Belajar Dasar Cloud dan Gen AI di AWS (Dicoding, 2026)
- Memulai Pemrograman dengan Python (Dicoding, 2026)
- IELTS Introduction (MySkill, 2026)
- Spec-Driven Development dengan Kiro (Dicoding, 2026)

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide and React Icons
- Self-hosted Devicon SVGs for the tools marquee
- Sanity (headless CMS) for the blog, via `next-sanity`

## Editing Content

All text lives in `lib/data.ts`. This includes the profile, stats, hero skills, services, tech stack, projects, experience, certificates, learning topics and navigation links. Edit that file to update the site without touching the layout.

- **Projects**: set `ownership` to `"solo"` (built end to end by me), `"team"` (collaboration) or `"maintained"` (an existing system I maintain and extend), give team projects a `role`, and add `url` for a "Live site" link. Leave `image` as `null` until a screenshot is ready.
- **Certificates**: `title`, `kind` (`"Certificate"` or `"Copyright"`), optional `issuer` and `year`, and a `url` (or `null`) for the "Verify" link.
- **Learning**: `topic`, a short `note`, and a `status` of `Learning`, `Exploring` or `Building`.

Entries marked `placeholder: true` with `[isi]` text are slots waiting for real content. They are hidden on the site until the placeholder flag is removed, and a team `role` that still contains `[isi]` is hidden too. The Growth section only appears when it has real certificates or learning topics.

The photos are transparent WebP files in `public/images/`:

- `sugiono-hero.webp`
- `sugiono-pose-1.webp`
- `sugiono-pose-3.webp`
- `sugiono-pose-4.webp`

## Project Structure

```text
app/
  layout.tsx          fonts, metadata, theme script
  page.tsx            all page sections
  globals.css         brand color tokens, marquee and utility styles
  icon.svg            favicon (adapts to light/dark)
  favicon.ico         fallback favicon
  apple-icon.png      iOS home-screen icon
  blog/               /blog list and /blog/[slug] article pages (ISR, 60 s)
  studio/             embedded Sanity Studio at /studio
components/
  navbar.tsx          header, logo, mobile menu
  logo-mark.tsx       S pill logo mark
  theme-toggle.tsx    light/dark switch
  contact-form.tsx    contact form (opens the mail app)
  reveal.tsx          scroll fade-in wrapper
  animated-text.tsx   3D headline letters, heading word reveal, stat counters
  hero-chips.tsx      skill chips around the hero photo
  projects-grid.tsx   portfolio grid with Solo / Collaboration / Maintained filters
  show-more.tsx       "Show more" button and collapsible list (projects, certificates, experience)
  post-card.tsx       blog article card
lib/
  data.ts             site content
sanity/
  env.ts              Sanity project settings (project ID default, overridable by env)
  client.ts           queries for posts, image URLs
  schemaTypes/        blog post schema used by the Studio
sanity.config.ts      Studio configuration
public/
  images/             photos and project previews
  icons/              tech stack icons
  sugiono-cv.pdf      resume (English, full-stack), downloaded as Sugiono-CV-English-FullStack.pdf
```

## Local Development

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve the production build
npm run lint
```

## Blog (Sanity)

The blog is connected to the Sanity project **Myblog** (Project ID `ukcdjvqm`, public dataset `production`). It reads published posts and refreshes every 60 seconds, so a new post goes live without a redeploy. If Sanity is unreachable, `/blog` shows "No articles yet" and the site still builds.

### Writing a post

1. Open [sugiono.my.id/studio](https://sugiono.my.id/studio) and sign in with the account that owns the Sanity project.
2. Create a **Blog post**: title, slug (click Generate), a short excerpt, cover image with alt text, publish date, tags and the body.
3. Click **Publish**. The post appears on `/blog` within a minute. Posts with a future publish date stay hidden until that date.

### Setup (for a new Sanity project)

1. The Project ID is public, so it is set as the default in `sanity/env.ts`. To use another project, set `NEXT_PUBLIC_SANITY_PROJECT_ID` in `.env.local` (copy `.env.example`) and in Vercel → Project → Settings → Environment Variables.
2. In [sanity.io/manage](https://www.sanity.io/manage), make sure that project has a public dataset named `production`.
3. Redeploy after changing environment variables.
4. In Sanity → API → CORS origins, add `http://localhost:3000` and `https://sugiono.my.id`, both with credentials allowed.
5. Note: the Project ID is shown on the project's overview page in sanity.io/manage. Do not confuse it with the Organization ID next to it.

## Deployment

The site is deployed on Vercel. The production branch is `main`, which serves [https://sugiono.my.id](https://sugiono.my.id). Each push to `main` triggers a new deployment.
