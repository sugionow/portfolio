# Sugiono Portfolio

Personal portfolio of Sugiono, a fullstack developer who builds enterprise web systems end to end: database design and REST APIs with Laravel, through to responsive React dashboards used by operational teams.

Live site: [https://sugiono.my.id](https://sugiono.my.id)

## Preview

| Light | Dark |
| --- | --- |
| ![Hero, light mode](public/preview.png) | ![Hero, dark mode](public/preview-dark.png) |
| ![About section, light mode](public/preview-about.png) | ![About section, dark mode](public/preview-about-dark.png) |

## Design

The layout follows the Developer X template as its reference, re-colored to Sugiono's brand guideline.

- **Hero**: a centered "Fullstack Developer" headline with the portrait in the middle on a navy-to-slate circle, floating React / Laravel / MySQL chips, a short intro with Hire me and CV buttons, stat cards, and a running keyword band
- **About**: a half-body portrait on a neutral card with a fine grid, a "Based in Jakarta" tag, the bio, stat cards and previous companies
- **Sections**: Quick links, About, Services (frontend, backend, data) with a tools marquee, Portfolio (one featured project plus four cards), a call-to-action band, the Experience timeline, Contact, and Footer
- **Light / dark mode**: follows the system setting on the first visit and remembers the visitor's choice
- **Motion** (Framer Motion, in `components/animated-text.tsx` and `components/reveal.tsx`):
  - "Fullstack" flips in letter by letter in 3D, and "Developer" rises out of a mask with a 3D tilt
  - Stat numbers (3+, 7+, 3) count up from 0 when they scroll into view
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
- Role: Fullstack Developer (Laravel, React, MySQL / SQL Server)
- Website: [https://sugiono.my.id](https://sugiono.my.id)
- GitHub: [https://github.com/sugionow](https://github.com/sugionow)
- LinkedIn: [https://linkedin.com/in/sugiono-gio-b92b2617b](https://linkedin.com/in/sugiono-gio-b92b2617b)
- Email: [soegiono1998@gmail.com](mailto:soegiono1998@gmail.com)

## Featured Work

- **GOC Career Portal**: a recruitment platform for vacancies, candidate pipelines and hiring workflows
- **E-Retur Management System**: distributor return submission, tracking and history
- **GOECLAIM Claim Management**: promo claim submission with document validation
- **Sales Monitoring Dashboard**: reporting on sales performance and distribution
- **IT Asset Management System**: asset registration, lifecycle tracking and reporting

## Tech Stack

- Next.js 16 (App Router, Turbopack)
- React 19 and TypeScript
- Tailwind CSS 4
- Framer Motion
- Lucide and React Icons
- Self-hosted Devicon SVGs for the tools marquee

## Editing Content

All text lives in `lib/data.ts`. This includes the profile, stats, services, tech stack, projects, experience and navigation links. Edit that file to update the site without touching the layout.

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
components/
  navbar.tsx          header, logo, mobile menu
  logo-mark.tsx       S pill logo mark
  theme-toggle.tsx    light/dark switch
  contact-form.tsx    contact form (opens the mail app)
  reveal.tsx          scroll fade-in wrapper
  animated-text.tsx   3D headline letters, heading word reveal, stat counters
lib/
  data.ts             site content
public/
  images/             photos and project previews
  icons/              tech stack icons
  sugiono-cv.docx     resume
```

## Local Development

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve the production build
npm run lint
```

## Deployment

The site is deployed on Vercel. The production branch is `main`, which serves [https://sugiono.my.id](https://sugiono.my.id). Each push to `main` triggers a new deployment.
