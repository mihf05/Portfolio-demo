# Portfolio

A personal portfolio site built with Next.js 14, TypeScript and Tailwind CSS v4 — an
editorial, type-led design with a warm paper palette, a serif display face, scroll
reveals and a full dark mode.

![Homepage](./demo/preview-home.png)
![Case study](./demo/preview-case-study.png)

## What's in it

| Route | What it is |
| --- | --- |
| `/` | Hero, marquee, selected work, capabilities, about, process, testimonials, journal preview, CTA |
| `/work` | Full project index |
| `/work/[slug]` | Case study: problem, approach, outcome, results, gallery, next project |
| `/about` | Long-form bio, client marquee, stats, experience timeline, FAQs |
| `/blog` and `/blog/[slug]` | Journal index and article pages |
| `/contact` | Contact form (SMTP-backed), direct details, availability |

Everything under `/work` and `/blog` is statically generated from `lib/data.ts` via
`generateStaticParams`.

### Design notes

- **Typography** — Instrument Serif for display, Inter for body, Geist Mono for labels,
  all loaded through `next/font` (no layout shift, no external request at runtime).
- **Theming** — CSS custom properties in `app/globals.css`, light and dark defined as
  token sets. `next-themes` follows the system preference by default; the header toggle
  overrides it.
- **Motion** — One `Reveal` component built on `IntersectionObserver`, with the CSS in
  `globals.css` so `prefers-reduced-motion` is honoured in one place.
- **Artwork** — The project covers in `public/work/` are generated SVGs, so the repo
  stays light. Swap them for real screenshots when you have them.

## Getting started

```sh
npm install     # or: bun install
npm run dev     # http://localhost:3000
```

Build and serve a production bundle:

```sh
npm run build
npm start
```

> If the build fails with `Failed to load native binding` or a missing `lightningcss`
> module, install the platform binaries for your machine:
> `npm install lightningcss-linux-x64-gnu @tailwindcss/oxide-linux-x64-gnu`
> (substitute your own platform suffix, e.g. `darwin-arm64`).

### Contact form

The form at `/contact` posts to `app/api/contact/route.tsx`, which sends mail over SMTP
and auto-replies to the sender. Add a `.env.local`:

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=you@example.com
SMTP_PASSWORD=your_app_password
```

Without these the form still renders and validates; sending will return an error the UI
surfaces, pointing people at the email address instead.

## Making it yours

All copy, projects, posts and links live in one file: **`lib/data.ts`**.

```ts
export const siteData = {
  personal: { name, role, email, phone, location, availability, tagline, intro, bio, avatar },
  social:   [{ name, href }],
  navigation, marquee, clients, stats,
  services: [{ title, description, deliverables }],
  process:  [{ title, description }],
  projects: [{ slug, title, client, year, summary, cover, challenge, approach, outcome, results, gallery }],
  experience, testimonials, faqs,
  posts:    [{ slug, title, excerpt, date, readTime, category, cover, body }],
}
```

1. Replace the placeholder persona in `personal` with your own details.
2. Rewrite `projects` — a case study needs a `slug`, a `cover` image and the
   `challenge` / `approach` / `outcome` trio; `featured: true` puts it on the homepage.
3. Drop your own images into `public/` and point `cover`, `gallery` and `avatar` at them.
4. Adjust the palette by editing the `:root` and `.dark` token blocks in
   `app/globals.css` — the accent colour is the `--accent` token.

## Folder structure

```
app/          Routes, layout, API route, global styles
components/   Page sections and shared UI (components/ui = shadcn primitives)
lib/data.ts   All site content
lib/utils.ts  cn() and date formatting
public/work/  Generated project artwork
```
