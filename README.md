# Abdul Ghaffar — Full Stack Developer Portfolio

A production-oriented personal portfolio built with Next.js (App Router), React,
TypeScript and Tailwind CSS v4. It combines an editorial cream-and-vermilion
design language with a skippable theatre-curtain intro, a lazily loaded 3D
technology sphere cluster, an interactive "field notes" book, verified project
case studies, a premium Connect section and a Neon PostgreSQL contact form.

The visual and structural foundation is adapted from the local `Portfolio`
reference project (MIT), then re-authored around Abdul Ghaffar's identity,
verified repositories and real social accounts.

---

## What is implemented

### Identity and content

- Every name, handle, link and project description has been replaced with real,
  verified information. The GitHub inventory was checked against
  `github.com/abdulghaffarcode` and each repository's package manifest / README.
- Eight verified projects are presented. `Gernal-Remote-Management` was supplied
  in the brief but its repository and live URL both return 404, so it was not
  included rather than invented.
- No years of experience, employment history, clients, certifications,
  education, testimonials, metrics or screenshots were fabricated.
- No profile photograph is used. The About section uses an "I'm an Engineer"
  typographic identity panel instead.

### Motion and 3D

- **Theatre curtain intro** (`src/components/shared/TheatreCurtain.tsx`):
  burgundy velvet panels, a valance, a centre spotlight, an Enter button and a
  visible Skip intro control. It runs for about 2.6 seconds, starts opening
  automatically, responds to `Escape`, writes `localStorage.intro-seen-at` and
  does not replay for seven days. Reduced-motion visitors skip it entirely.
- **3D technology spheres**
  (`src/components/three/TechSpheresScene.tsx`): React Three Fiber with one
  generated badge for every unique skill in the stack (45 in total). The balls
  drift inside their container, push smoothly away from the cursor, and spring
  back into place. The scene is `next/dynamic` imported with `ssr: false`,
  mounts only when scrolled into view, pauses its render loop outside the
  viewport, and falls back to a scrollable badge grid on small screens, reduced
  motion, or when WebGL is unavailable.
- **Field notes book** (`src/components/sections/FieldNotes.tsx`): an accessible
  three-page notebook with tab buttons, arrow-key support and a CSS/GSAP page
  turn.
- GSAP ScrollTrigger and Lenis remain from the primary reference for reveal
  animations and smooth scrolling.

### Projects

Each project has a case-study page at `/projects/[slug]`, generated statically
from `src/lib/projects.ts`. Because no product screenshots were supplied, the
interface renders designed editorial covers
(`src/components/project/ProjectCover.tsx`) and labels them as such. It does not
pretend they are application screenshots.

| # | Project | Type | Live |
|---|---|---|---|
| 01 | Liaise Shop Ledger | Offline-first Expo ledger | — |
| 02 | Loom Data Monitoring System | Industrial WebSocket dashboard | — |
| 03 | School Management System | Next.js + Express + Prisma | yes |
| 04 | Codemation Studio Site | Agency site + AWS IaC | — (old URL 404) |
| 05 | Class Recorder Uploader | Kotlin Android + Google Drive | — |
| 06 | Kharcha Manager | Expo expense tracker | — |
| 07 | TFSS E-Commerce | Next.js + Prisma storefront | yes |
| 08 | FindParlour | Booking marketplace | yes |

### Connect and contact

- Six real accounts: WhatsApp (`https://wa.me/923373096516`), LinkedIn,
  Instagram, Facebook, TikTok and GitHub. All icons come from `react-icons/si`
  (Simple Icons) and all external links use `target="_blank"` with
  `rel="noopener noreferrer"`.
- The contact form has Name, Email, Subject and Message fields, shared Zod
  validation on the client and server, a honeypot, disposable-domain rejection,
  a 15-minute rate limit (in-memory plus database-backed), and real success and
  failure states.
- Messages are written to Neon PostgreSQL through Prisma. If `DATABASE_URL` is
  missing or the insert fails, the form reports an error and points to WhatsApp;
  it never shows a fake success.
- Resend email notification is optional. It runs after the database insert and
  its failure does not affect the stored message.

### SEO and accessibility

- Metadata, canonical URL, Open Graph and Twitter cards, generated
  `og-image.png`, sitemap, robots, web manifest, JSON-LD `Person`, semantic
  landmarks and heading order.
- Skip link, focus-visible styles, keyboard support in the menu, tabs and intro,
  reduced-motion handling, and accessible labels on icon-only actions.
- Self-hosted Geist and Fraunces fonts via Fontsource.

---

## Folder structure

```text
Portfolio/
├── prisma/
│   ├── schema.prisma              # ContactMessage model
│   └── migrations/                # init migration SQL
├── public/
│   ├── fonts/                     # Geist/Fraunces support fonts
│   ├── icons/                     # generated app icons
│   ├── resume/                    # Abdul-Ghaffar-Resume.pdf
│   ├── textures/skills/           # one medallion per skill (45)
│   ├── og-image.png               # generated social card
│   └── Services/, Projects/       # legacy reference assets (not used by data)
├── scripts/
│   ├── build-brand-assets.mjs     # regenerates OG image and app icons
│   └── build-skill-badges.mjs     # regenerates every skill medallion
└── src/
    ├── app/
    │   ├── api/contact/route.ts   # validated Neon contact endpoint
    │   ├── projects/[slug]/       # static case-study pages + OG image
    │   ├── globals.css            # Tailwind v4 theme, curtain/book styles
    │   ├── layout.tsx             # metadata, JSON-LD, intro pre-paint script
    │   ├── page.tsx               # home composition
    │   ├── manifest.ts, robots.ts, sitemap.ts
    │   └── ClientLayout.tsx       # intro lifecycle, cursor, smooth scroll
    ├── components/
    │   ├── canvas/                # hero aurora, flow field
    │   ├── home/                  # scroll orchestration
    │   ├── project/               # ProjectDetails, ProjectCover
    │   ├── providers/             # Lenis + transition router
    │   ├── sections/              # Hero, About, Services, FieldNotes,
    │   │                          # TechStack, Projects, Connect, Contact
    │   ├── shared/                # Navbar, Footer, TheatreCurtain, cursor
    │   ├── three/                 # 3D spheres scene, wrapper, logo data
    │   └── ui/                    # animated primitives
    └── lib/
        ├── site.ts                # identity, socials, nav, resume
        ├── skills.tsx             # single source of truth for the stack
        ├── projects.ts            # verified project data
        ├── contact-schema.ts      # shared Zod schema
        ├── db.ts                  # lazy Prisma client
        ├── metadata.ts, motion.ts, navigation.ts, gsap.ts
        └── useReducedMotion.ts
```

---

## Getting started

Requirements: Node.js 18.17+ (tested on Node 24), npm, and a Neon PostgreSQL
database for the contact form.

```bash
cd Portfolio
npm install
cp .env.example .env.local
# fill DATABASE_URL in .env.local, then:
npx prisma migrate deploy   # creates ContactMessage + indexes
npm run dev
```

Open http://localhost:3000.

`npm install` runs `prisma generate` through the `postinstall` script. If your
package manager blocks install scripts, run `npx prisma generate` manually.

### Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `DATABASE_URL` | Yes, for contact | Neon pooled PostgreSQL connection string (`sslmode=require`). |
| `CONTACT_IP_SALT` | Recommended | Salt used to hash visitor IPs for rate limiting. Use a long random value. |
| `RESEND_API_KEY` | Optional | Sends an email copy of each stored message. |
| `CONTACT_EMAIL` | Optional | Recipient for the Resend notification. |
| `NEXT_PUBLIC_GA_ID` | Optional | Google Analytics measurement ID. |

Secrets live only in `.env.local` / the hosting provider's environment. `.env*`
is git-ignored except `.env.example`.

### Neon setup

1. Create a project at [neon.tech](https://neon.tech) and open
   **Connect** in the dashboard.
2. Copy the **pooled** connection string and set it as `DATABASE_URL`. Keep
   `sslmode=require`.
3. Apply the migration:
   ```bash
   npx prisma migrate deploy
   ```
   For a fresh local database during development you can use
   `npx prisma migrate dev` or `npm run db:push`.
4. Start the app and submit the contact form. Confirm the row:
   ```bash
   npx prisma studio
   ```
5. On Vercel, add the same variables for Production/Preview and redeploy.
   `prisma generate` runs automatically during the install step; run
   `prisma migrate deploy` as a one-off (locally against the production database,
   or in a release step) before expecting inserts to succeed.

### Development commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint with autofix |
| `npm run format` | Prettier |
| `npm run db:migrate` | Create/apply a development migration |
| `npm run db:push` | Push the schema without a migration file |
| `npm run db:studio` | Open Prisma Studio |

### Regenerating brand assets

```bash
node scripts/build-skill-badges.mjs   # 45 sphere badges
node scripts/build-brand-assets.mjs   # OG image and app icons
```

`build-skill-badges.mjs` renders the icons from `react-icons` plus the custom
marks for Antigravity, Lovable and WASender API. The outputs are committed, so
the build does not depend on any external asset folder.

---

## Deployment notes

- Recommended host: Vercel (Next.js App Router, server route for contact).
- Build command: `npm run build`; install command: `npm install`.
- Add `DATABASE_URL` (and optional email/analytics variables) before deploying.
- The contact route is `runtime = 'nodejs'` and `dynamic = 'force-dynamic'`.
- Replace `site.url` in `src/lib/site.ts` with the final domain so canonical
  URLs, sitemap and Open Graph metadata are correct.

---

## Verification

- `npx tsc --noEmit` — passed.
- `npm run build` — passed. 23 routes: the home page and project pages are
  static/SSG, `/api/contact` is dynamic, and the site compiles with no lint
  errors.
- Runtime smoke test against `next start`:
  - `/` returns 200 and renders the new identity.
  - Invalid contact payload returns HTTP 422 with per-field errors.
  - A valid payload with no `DATABASE_URL` returns HTTP 503 and the WhatsApp
    fallback message; no success response is fabricated.
  - The curtain intro completes, removes itself, writes `intro-seen-at`, and
    exposes the hero. No console exceptions were recorded.
  - Desktop renders the WebGL canvas; a 390 px viewport renders the static logo
    fallback. `document.body.scrollWidth === window.innerWidth` at 1440 px and
    390 px (no horizontal overflow).
  - Headless screenshots were reviewed for the intro, hero, About, Skills (3D),
    Projects, Connect and the mobile contact form.
- Contact insertion into a live Neon database could not be tested because no
  credentials were supplied in this environment. The migration is included in
  `prisma/migrations` and the Prisma schema validates.

## Known limitations / information still needed

1. **Deployment URL** — `site.url` is a placeholder
   (`https://abdulghaffarcode.vercel.app`). Change it to the real domain.
2. **Database credentials** — no Neon `DATABASE_URL` was supplied, so the
   migration has not been applied to a live database.
3. **Email notifications** — no Resend key or contact inbox was supplied.
   Messages are stored in PostgreSQL without email delivery until those are set.
4. **Screenshots** — no project screenshots were provided. Covers are clearly
   labelled editorial plates, not screenshots.
5. **Résumé** — the supplied PDF is served from `/resume/Abdul-Ghaffar-Resume.pdf`
   and linked from the hero and footer.
6. **Removed project** — `Gernal-Remote-Management` could not be verified
   (GitHub 404 and live URL 404) and is intentionally absent.
7. **Codemation** — repository verified, but its previously listed live URL now
   returns 404; only the GitHub link is shown.
8. **Public email** — none was provided; WhatsApp and the contact form are the
   contact routes.

---

## License

MIT. The original reference portfolio's LICENSE is retained; the design
foundation and several primitives were adapted from it, with identity, content,
data, 3D, intro, book, Connect and backend work re-authored for this project.
