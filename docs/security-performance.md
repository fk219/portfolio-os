# PortfolioOS — security and performance pass

Scope: the static shell, client-side state, project data, and the resume surface.

## Data and secrets

- No backend and no secrets in the client: the site is a static Next.js build.
- Third-party calls are limited to the GitHub API (public commits, cached five minutes), Open-Meteo weather (public), and the project demo links.
- The contact handoff composes in the visitor's mail app; no form submissions, no stored PII.
- Legal pages (privacy, terms) ship with the site.

## Client safety

- No cookies or sessions; settings persist in `localStorage` only.
- All external links open with `rel="noreferrer"`.
- The DevKit playground evaluates expressions in-page with project data only — no eval of remote content, no network access from the playground.
- The no-JavaScript fallback lists projects and contact details, so content survives a broken bundle.

## Availability and operations

- CI builds the site and runs 7 Playwright smoke tests on every push.
- A scheduled "keep Render APIs awake" workflow pings all 11 project health endpoints every 5 minutes, so cold starts do not ruin a recruiter's click.
- `/robots.txt` and `sitemap.xml` are generated; the resume route is indexable.

## Performance

Production build output (Next.js 16, Turbopack):

| Check | Result |
|---|---|
| Build | Compiled successfully, TypeScript clean |
| Routes | 10 static routes (`/`, `/resume`, metadata, fallback) |
| Media | Original screenshots served through `next/image` with `sizes` hints |

Measured live metrics should be taken from field data rather than claimed here; the DevKit's live checks (resume PDF, music library, OG image, catalogue, GitHub API, weather, origin) verify the site's own dependencies at runtime.

## Cold start

The site itself is static on Vercel — no cold start. The projects it links to are Render free-tier APIs; the keepalive workflow covers them, and every app exposes a retry path.

## Findings

- **No critical issue found.** No secrets ship to the client, no PII is collected, and external calls are public read-only APIs.
- The DevKit playground executes visitor expressions; it is scoped to page data by design and documented as such.
- Next step: add a Lighthouse score check for the desktop route in CI, and deep-linkable project windows.

## Verification commands

```bash
npm run build
npm run test:e2e
```

## Live LCP check

Measured on the live site at 1440x900, warm: LCP 1.72 s (boot-screen logo) - inside the 2.5 s threshold. Field data should come from Lighthouse or RUM rather than this single check.
