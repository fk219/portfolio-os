# PortfolioOS — case study

**Live:** [furqankhan.dev](https://furqankhan.dev) · **Source:** [github.com/fk219/portfolio-os](https://github.com/fk219/portfolio-os) · **Resume:** [furqankhan.dev/resume](https://furqankhan.dev/resume)

![Architecture](architecture.svg)

| Proof | Where |
|---|---|
| Live portfolio | https://furqankhan.dev |
| Proof | 11 live projects, all public repos, all demos reachable from inside the shell |
| Tests | 7 Playwright smoke tests (desktop shell, Finder case study, overlays, iPhone surfaces, resume + PDF) |
| CI | Build + smoke tests on every push ([ci.yml](https://github.com/fk219/portfolio-os/actions/workflows/ci.yml)) |
| Keepalive | A scheduled workflow pings all 11 API health endpoints every 5 minutes |

## Problem

A portfolio that is a scrolling page makes every project look the same and hides the work behind screenshots. The requirement was different: let a recruiter *use* the projects from inside something closer to a real operating system — 11 live demos, case studies, an indexable resume, and a printable PDF — with one data source driving every surface.

## Constraints

- One codebase, two shells: a macOS desktop and a full iPhone experience over the same data.
- No backend: a static Next.js deployment with typed data modules, so content is isolated from the shell.
- Every project must be reachable in at most a few clicks (Dock, Spotlight, Finder, Store, Launchpad).
- Accessibility is a requirement, not a decoration: keyboard paths, visible focus, reduced-motion support, and a no-JavaScript fallback listing the work.
- The resume must be indexable and printable; the OS chrome must not print.

## Architecture

- **Shell:** a window manager with focus, drag, resize, minimize, zoom, stacking; a menu bar whose commands act on the active window; a Dock with running indicators; Mission Control, Launchpad, Spotlight, Control Center, and Notification Center as overlays.
- **Data isolation:** projects, profile, career, certifications, music, and wallpapers live in typed modules in `src/data`; the window manager, app registry, persistence, and loaders live in `src/lib`. That separation is why the same catalogue drives Finder, Store, Photos, Spotlight, the iPhone Projects app, and the print resume without duplicating content.
- **iPhone shell:** a second surface — Dynamic Island, home pages, App Library, Control Center, Notification Center, lock screen — over the same data and the same media player state.
- **Project views:** screenshots, stack-in-detail, highlights, live/source links, and (for the four flagship builds) a link to the repository case study.
- **Resume:** a dedicated `/resume` route, a print-only surface, and a two-page PDF.

## Failure handling

1. **No JavaScript:** a fallback lists the selected work, all projects, and contact details.
2. **Cold APIs:** the flagship demos are Render free-tier services; a scheduled GitHub Action pings all 11 health endpoints every 5 minutes, and every app surfaces a retry path.
3. **Wrong surface:** a phone opens the iPhone experience by default; explicit Mac/iPhone choice and `?experience=mac` override and persist.
4. **Lost settings:** appearance, wallpaper, Dock preferences, and experience mode persist in local storage; reset is available.
5. **Broken window state:** Mission Control tracks every window, and "Show desktop / Close all" recovers a cluttered session.

## Tests and evidence

- **7 Playwright smoke tests**: resume + PDF, desktop load with Dock and menu bar, Finder → case study open/close, Control Center, Mission Control, iPhone page switching and App Library, iPhone edge pulls for Notification/Control Center.
- `npm run build` (Next.js production build + TypeScript) and `npm run test:e2e`.

## Trade-offs

- **A metaphor as navigation.** More surface area to build and test than a scrolling page; the payoff is that every project is used, not viewed.
- **Static data, no CMS.** Content edits are commits; the reward is zero backend and full type safety across every app.
- **Two shells.** The iPhone is a second implementation, not a responsive squeeze — that doubles some UI work but keeps both surfaces native-feeling.
- **Client-side state for windows.** Session-scoped; a reload restores settings but not open windows.

## What I would change next

- Add deep links for individual project windows (`/#project/foliofind`) so a recruiter can share one project.
- Add Playwright coverage for the DevKit live checks and the Store product pages.
- Track Lighthouse scores for the desktop route in CI.

## Review path

See the [90-second walkthrough](walkthrough.md) for the recruiter tour and the [security and performance pass](security-performance.md).
