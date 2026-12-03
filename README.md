# Inches to Pixel

Source code of [InchestoPixel.com](https://inchestopixel.com): a free inches-to-pixels converter with topic pages, reference charts and information pages in 10 languages.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript and Tailwind CSS 4.

## Getting started

Requirements: Node.js 22.18 or newer (the tests run TypeScript directly), npm.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script                 | What it does                                         |
| ---------------------- | ---------------------------------------------------- |
| `npm run dev`          | Development server with hot reload                   |
| `npm run build`        | Production build (every page in every language)      |
| `npm start`            | Serve the production build                           |
| `npm run lint`         | ESLint (Next.js rules)                               |
| `npm run typecheck`    | TypeScript, no output files                          |
| `npm test`             | Unit tests in `tests/` with the Node.js test runner  |
| `npm run format`       | Format the code with Prettier                        |
| `npm run format:check` | Check formatting without changing files (used in CI) |

GitHub Actions (`.github/workflows/ci.yml`) runs format check, lint, typecheck, tests and build on every push to `main` and on pull requests.

## Environment variables

Set these on the server (for local work, in `.env.local`, which Git ignores). Never commit keys.

| Variable               | Required             | Purpose                                                                                                                                                           |
| ---------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`       | For the contact form | API key from [Resend](https://resend.com). Without it the form answers "not configured" and visitors are shown the email address instead.                         |
| `CONTACT_FROM_EMAIL`   | Recommended          | Sender, e.g. `Inches to Pixel <noreply@inchestopixel.com>`, on a domain verified in Resend. If unset, Resend's test sender is used and the server logs a warning. |
| `CONTACT_TO_EMAIL`     | No                   | Inbox for form messages. Defaults to the address in `app/api/contact/route.ts`.                                                                                   |
| `NEXT_PUBLIC_SITE_URL` | No                   | Public URL without a trailing slash, for staging domains. Defaults to `https://inchestopixel.com`. Used for canonical, hreflang, Open Graph and sitemap URLs.     |

## Project structure

```
app/
  [lang]/                 Every page, once per language (en, es, ru, fr, de, it, pt, id, ar, sv)
    layout.tsx            Root layout: fonts, site metadata, Organization/WebSite structured data
    page.tsx              Homepage converter
    <slug>/page.tsx       Topic and information pages (thin wrappers around hubRoute / infoRoute)
  api/contact/route.ts    Contact form endpoint (validation, honeypot, rate limit, Resend)
  sitemap.xml/route.ts    XML sitemap with per-page <lastmod>
  robots.ts               robots.txt
  components/             UI: converter, navbar, footer, topic page (hub/) and information page (info/) layouts
  i18n/
    config.ts             Language list, URL helpers (localePath, splitLocale)
    messages/<lang>.ts    All text per language: `ui` (sent to the browser) and `content` (server only)
    build.ts              Builders that turn content plus numbers into tables and sections per language
  lib/
    hubs.ts               Page structure: slugs, section ids, calculator settings, page dates
    seo.ts                Metadata (title, canonical, hreflang, Open Graph, Twitter) and JSON-LD helpers
    site.ts               Site name, domain, indexing switch, search console verification codes
    units.ts              Conversion math
public/og-image.png       Share image (Open Graph / Twitter) for every page
proxy.ts                  Language routing: English at plain URLs, /en/... redirects, other languages prefixed
tests/                    Unit tests (node --test)
```

## Languages and URLs

English lives at the root (`/inches-to-pixels-chart/`), every other language under its code (`/es/inches-to-pixels-chart/`). `proxy.ts` rewrites plain URLs to the internal `/en` route and redirects `/en/...` to the plain URL so English has one address. All URLs end in a slash.

To change text, edit the same key in every file in `app/i18n/messages/`. TypeScript fails the build if a language is missing a key. Numbers inside content use the language's own formatting (`{#8.5}` placeholders in topic pages).

## SEO checklist when you change content

- Update the page's date in `PAGE_UPDATED` or `INFO_UPDATED` (`app/lib/hubs.ts`). It feeds the sitemap `<lastmod>`, the structured data `dateModified` and the "Last updated" line on information pages.
- New page: add it to `app/lib/hubs.ts` (key, path, section ids, date), add its text to all 10 message files and create `app/[lang]/<slug>/page.tsx`. The sitemap, navigation, hreflang and breadcrumbs pick it up automatically.
- Moved page: add a permanent redirect in `next.config.ts`.
- `ALLOW_INDEXING` in `app/lib/site.ts` hides the whole site from search engines when set to `false`.

## Security

`next.config.ts` sends HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` and a Content Security Policy (`frame-ancestors`, `object-src`, `base-uri`, `form-action`) on every response, and hides the `X-Powered-By` header. The contact endpoint allows 5 messages per IP address every 10 minutes (in memory, per server instance).
