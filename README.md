# HOMIQ Systems

Smart home company website built with Astro 5, Tailwind CSS, Turso database, and deployed on Netlify.

**Live:** [homiq.cz](https://homiq.cz)

## Tech Stack

- **Framework:** [Astro 5](https://astro.build) (static + SSR for API routes)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com) with dark mode (class-based)
- **Database:** [Turso](https://turso.tech) (libSQL) + [Drizzle ORM](https://orm.drizzle.team)
- **Email:** [Resend](https://resend.com) for contact form notifications
- **Deployment:** [Netlify](https://netlify.com) with SSR adapter
- **Sitemap:** Auto-generated via `@astrojs/sitemap`

## Features

- **Multi-language (i18n):** Czech (default), Slovak, English
- **Dark mode:** System preference detection + manual toggle
- **Content collections:** Blog posts managed via Markdown files (4 posts × 3 languages)
- **Contact form:** Async submission → saves to Turso DB + sends email via Resend
- **Security:** Rate limiting, CSRF protection, input validation, HTML escaping, field length limits
- **SEO:** Per-locale meta tags, Open Graph, alternate language links, sitemap

## Project Structure

```
src/
├── components/
│   ├── pages/              # Full page templates (shared across locales)
│   │   ├── HomePage.astro
│   │   ├── ServicesPage.astro
│   │   ├── ProjectsPage.astro
│   │   ├── AboutPage.astro
│   │   ├── ContactPage.astro
│   │   └── BlogPage.astro
│   ├── Header.astro
│   ├── Footer.astro
│   ├── LanguageSwitcher.astro
│   ├── SEOHead.astro
│   ├── ServiceCard.astro
│   ├── StatItem.astro
│   └── TestimonialCard.astro
├── content/
│   └── blog/
│       ├── cs/             # Czech blog posts (4 articles)
│       ├── en/             # English blog posts (4 articles)
│       └── sk/             # Slovak blog posts (4 articles)
├── i18n/
│   ├── ui.ts               # Flat-key translations (cs/sk/en)
│   ├── data.ts             # Structured locale data (services, projects, testimonials, etc.)
│   └── utils.ts            # Helper functions (getLocale, useTranslations, getLocalizedPath, etc.)
├── layouts/
│   └── BaseLayout.astro
├── lib/
│   ├── turso.ts            # Turso client
│   ├── db.ts               # Drizzle instance
│   └── schema.ts           # DB schema (contacts, projects, blog_posts tables)
├── pages/
│   ├── api/
│   │   └── contact.ts      # POST endpoint (SSR) — saves to DB + sends email
│   ├── en/                 # English pages
│   ├── sk/                 # Slovak pages
│   ├── index.astro         # CS homepage (default locale, no prefix)
│   ├── sluzby.astro        # CS services
│   ├── projekty.astro      # CS projects
│   ├── o-nas.astro         # CS about
│   ├── kontakt.astro       # CS contact
│   └── blog/
│       └── index.astro     # CS blog listing
├── styles/
│   └── global.css
├── content.config.ts       # Astro content collections config
└── env.d.ts                # TypeScript env types
```

## URL Structure

| Page     | CS (default)  | EN             | SK             |
|----------|---------------|----------------|----------------|
| Home     | `/`           | `/en`          | `/sk`          |
| Services | `/sluzby`     | `/en/services` | `/sk/sluzby`   |
| Projects | `/projekty`   | `/en/projects` | `/sk/projekty` |
| About    | `/o-nas`      | `/en/about`    | `/sk/o-nas`    |
| Contact  | `/kontakt`    | `/en/contact`  | `/sk/kontakt`  |
| Blog     | `/blog`       | `/en/blog`     | `/sk/blog`     |

## Setup

```bash
# Install dependencies
npm install

# Create .env file from example
cp .env.example .env
# Fill in your values: TURSO_DATABASE_URL, TURSO_AUTH_TOKEN, RESEND_API_KEY, CONTACT_EMAIL

# Push database schema to Turso
npm run db:push

# Start dev server
npm run dev
```

## Commands

| Command              | Action                                      |
|:---------------------|:--------------------------------------------|
| `npm run dev`        | Start dev server at `localhost:4321`         |
| `npm run build`      | Build production site to `./dist/`           |
| `npm run preview`    | Preview production build locally             |
| `npm run db:generate`| Generate Drizzle migrations                  |
| `npm run db:migrate` | Run Drizzle migrations                       |
| `npm run db:push`    | Push schema directly to Turso                |
| `npm run db:studio`  | Open Drizzle Studio (DB browser)             |

## Environment Variables

| Variable             | Description                                  |
|:---------------------|:---------------------------------------------|
| `TURSO_DATABASE_URL` | Turso database URL (`libsql://...`)          |
| `TURSO_AUTH_TOKEN`   | Turso authentication token                   |
| `RESEND_API_KEY`     | Resend API key for sending emails            |
| `CONTACT_EMAIL`      | Recipient email for contact form submissions |

## Database Schema

- **contacts** — Contact form submissions (name, email, phone, service, message)
- **projects** — Portfolio projects (title, slug, category, description, tags)
- **blog_posts** — Blog entries (title, slug, category, excerpt, content)

## Deployment

Configured for Netlify via `@astrojs/netlify` adapter. Static pages are prerendered at build time. The `/api/contact` endpoint runs as a Netlify serverless function.

The `netlify.toml` and `_redirects` are auto-generated by the adapter.
