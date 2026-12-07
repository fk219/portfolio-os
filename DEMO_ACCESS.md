# Demo access

Every live project is reviewable without creating an account. Seeded accounts are for demos only; do not enter personal, medical, or payment information.

For the step-by-step route, exact credentials, the first three clicks in each app, and the theme switch, see [`../DEMO_GUIDE.md`](../DEMO_GUIDE.md). Every app has a floating sun/moon switch at the bottom-right; PortfolioOS uses **System Settings → Appearance**, Control Center, or the Terminal `theme light` command.

## Source access

Twelve repositories are public, and every project page links its source next to the live demo. Hooked on Cakes is public; its repository was recreated from a clean single-commit snapshot on 2026-12-07, and the old history is retained only in the private `HookedOnCakes-archive` repository. Each public repository has a full README covering the stack, architecture, setup, and API.

## Featured product demos

### PhotoSocial

- Live: https://photosocial.furqankhan.dev
- Demo: `demo_photo` / `DemoPhotoSocial2026!`
- Press **Use demo account** on the sign-in page. The account is shared and has six seeded posts, a comment, and a clean feed. The direct-message inbox is intentionally empty; the profile and Explore grid are the best tour.
- The API runs on Render's free plan, so the first request after idle may take up to a minute. The sign-in screen and project page assume that; direct links still work once the API wakes.

### ModelCompare

- Live: https://modelcompare.furqankhan.dev
- No login. Choose a starter prompt or write one, then send it.
- The deployed demo runs the fixed Cohere vs Groq pair. The OpenRouter model catalog and selectors are wired and activate when an OpenRouter key is configured.
- On the free plan the arena can be asleep. The UI shows a "waking the arena" state, retries on its own, and offers a Retry button if the first wake takes too long; a queued bout starts as soon as the API answers.

### ResearchDesk

- Live: https://researchdesk.furqankhan.dev
- Press **Open the demo desk** on the sign-in page. No credentials are required.
- The shared demo desk is seeded with three sample research notes, each with numbered sources.
- The API runs on Render's free plan, so the first request after idle may take up to a minute.

### MoodMusic

- Live: https://moodmusic.furqankhan.dev
- Press **Enter the demo room** on the sign-in page for one-click access.
- Fallback credentials: `demo@moodmusic.local` / `DemoRoom2026!`
- The demo room is shared and already has a seeded weekly journal. The camera is optional; the manual check-in works without it.

## Hooked on Cakes

- Source: https://github.com/fk219/HookedOnCakes
- Storefront: https://hookedoncakes.furqankhan.dev
- Owner dashboard: https://hookedoncakes-admin.furqankhan.dev/admin/
- Demo shopper: `demo@hookedoncakes.example` / `CakeDemo123!`
- Demo owner: `admin@hookedoncakes.example` / `CakeDemo123!`
- Use the demo buttons on either sign-in page, or enter the credentials manually.

## Klinikly

- Patient site: https://klinikly.furqankhan.dev
- Hospital portal: https://klinikly-admin.furqankhan.dev
- Demo patient: `patient@klinikly.example` / `Patient123!`
- City Care Hospital: `admin@city-care-hospital.example.com` / `Admin123!`
- Green Valley Clinic: `admin@green-valley-clinic.example.com` / `Admin123!`
- Use the demo buttons on either sign-in page.

## FolioFind

- Marketplace: https://foliofind.furqankhan.dev
- Admin ledger: https://foliofind.furqankhan.dev/admin/dashboard
- Demo reader: `reader@foliofind.example` / `FolioFind123!`
- Demo admin: `admin@example.com` / `admin123`
- The sign-in page has an Enter button for both sides.

## LearnHub

- Learner site: https://learnhub.furqankhan.dev
- Admin ledger: https://learnhub-admin.furqankhan.dev
- Demo learner: `demo@learnhub.example` / `LearnHubDemo123!`
- Demo admin: `admin@learnhub.example` / `LearnHub123!`
- Use the demo buttons on either sign-in page.

## MeshPay

- App: https://meshpay.furqankhan.dev
- No login. Four seeded accounts: `alice@demo`, `bob@demo`, `carol@demo`, `dave@demo`.
- Any 4+ digit PIN works. Use **Reset demo** to restore balances.

## PacketAnalyzer

- App: https://packetanalyzer.furqankhan.dev
- No login. Press **Analyze demo capture** to load the built-in synthetic capture.

## VectorSearch

- App: https://vectorsearch.furqankhan.dev
- No login. The library and demo vectors are seeded; Ask and benchmark work immediately.

## PortfolioOS

- Portfolio: https://furqankhan.dev
- No login. Press **Enter desktop** on the lock screen.
