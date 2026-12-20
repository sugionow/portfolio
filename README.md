<p>
  <img src="app/icon.svg" alt="Sugiono logo" width="64" height="64" />
</p>

# Sugiono Portfolio

Portfolio website for Sugiono, a fullstack developer who builds enterprise web systems end to end: database design and REST APIs with Laravel, through to React dashboards for operational teams.

Live site: [https://sugiono.my.id](https://sugiono.my.id)

## Preview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/preview-dark.png" />
  <img src="public/preview.png" alt="Sugiono Portfolio hero: the headline Fullstack Developer with Sugiono's portrait over the two-pill logo shape" />
</picture>

The preview follows your GitHub theme. Both versions: [light](public/preview.png) and [dark](public/preview-dark.png).

The page has these sections, in order:

- **Hero**: "Fullstack Developer" headline with the portrait centered over the logo's two pills, a short intro, and the main figures
- **About**: background, figures, and previous companies
- **What I do**: frontend, backend & API, database & deployment, plus the everyday tools
- **Portfolio**: a featured project and four more, each shown in a window frame
- **Experience**: work history as a timeline
- **Contact**: email, location, social links, and a form that opens the visitor's mail app

Light and dark mode follow the visitor's system setting, and the toggle in the header remembers their choice.

## Brand

### Logo

The mark is two equal pills at 45°, offset by one pill width, forming an "S". It is drawn on a 64 × 64 grid with a 15-unit stroke and round caps.

| File | Use |
| --- | --- |
| [components/logo-mark.tsx](components/logo-mark.tsx) | Logo in the header and footer; takes its color from `currentColor` |
| [app/icon.svg](app/icon.svg) | Browser tab icon; switches to a dark tile when the browser is in dark mode |
| [app/favicon.ico](app/favicon.ico) | Fallback icon for older browsers (16, 32 and 48 px) |
| [app/apple-icon.png](app/apple-icon.png) | iOS home screen icon (180 px) |

### Color

| Role | Hex | Where |
| --- | --- | --- |
| Ink | `#151413` | Text and logo in light mode |
| Navy | `#2A4365` | Accent: primary buttons, links, section labels |
| Slate | `#64748B` | Second pill behind the hero portrait |
| Ground | `#F5F2EB` | Page background in light mode |

Dark mode uses the same warm ramp at night (`#161513` page, `#EFE9DE` text). All colors are CSS variables in [app/globals.css](app/globals.css).

### Type

- **Plus Jakarta Sans** for headings and text
- **JetBrains Mono** for small technical labels and tech tags

Both load through `next/font` in [app/layout.tsx](app/layout.tsx).

## Profile

- Name: Sugiono
- Role: Fullstack Developer (Laravel & React)
- Location: Jakarta, Indonesia
- Website: [https://sugiono.my.id](https://sugiono.my.id)
- GitHub: [https://github.com/sugionow](https://github.com/sugionow)
- LinkedIn: [https://linkedin.com/in/sugiono-gio-b92b2617b](https://linkedin.com/in/sugiono-gio-b92b2617b)
- Email: [soegiono1998@gmail.com](mailto:soegiono1998@gmail.com)

## Featured Work

- **GOC Career Portal**: recruitment platform for vacancies, candidate pipelines, and hiring workflows
- **E-Retur Management System**: distributor return submission, tracking, and history
- **GOECLAIM Claim Management**: promo claim portal with document requirements and validation
- **Sales Monitoring Dashboard**: sales performance tracking and reporting
- **IT Asset Management System**: asset registration, lifecycle tracking, and reporting

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion (one entrance animation in the hero)
- Lucide and React Icons

## Editing Content

All text lives in [lib/data.ts](lib/data.ts): profile, figures, services, projects, experience, and navigation. Photos are in `public/images/`, project screenshots in `public/`, and tech icons in `public/icons/`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Commands

```bash
npm run build   # build
npm run start   # start the production server
npm run lint    # lint
```

## Project Structure

```text
app/
  layout.tsx       fonts, metadata, theme script
  page.tsx         all page sections
  globals.css      color tokens for light and dark mode
  icon.svg         tab icon (also favicon.ico, apple-icon.png)
components/
  logo-mark.tsx    the S pill logo
  navbar.tsx       header with menu and theme toggle
  contact-form.tsx mailto contact form
  reveal.tsx       hero entrance animation
  theme-toggle.tsx light / dark switch
lib/
  data.ts          site content
public/
  images/          portraits
  icons/           self-hosted tech icons (Devicon, MIT)
  sugiono-cv.docx  resume
```

## Deployment

The site deploys to Vercel from the `main` branch, on the custom domain [sugiono.my.id](https://sugiono.my.id). Every push to `main` triggers a production deploy.
