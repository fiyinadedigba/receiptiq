# ReceiptIQ (Frontend MVP)

ReceiptIQ is a polished, mobile-first frontend prototype that helps users understand **why** their grocery and everyday spending is increasing by analyzing uploaded receipts (mock data only for now).

## Tech

- Next.js (App Router)
- React
- Tailwind CSS
- Framer Motion
- Lightweight i18n (English + German via JSON)
- PostHog (analytics)
- Formspree (waitlist storage via API route)

## Local dev

```bash
cd receiptiq
npm install
# copy env template
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## MVP flow (routes)

- `/` Welcome
- `/upload` Upload / sample receipt
- `/processing` Animated processing state
- `/summary` Spending summary
- `/breakdown` What drove the increase
- `/savings` Smart savings opportunities (probabilistic wording)
- `/subscribe` Weekly insight waitlist (no backend)
- `/settings` Language switcher

## i18n

- Translation files: `i18n/en.json`, `i18n/de.json`
- Auto-detects from browser language, persists selection in localStorage
- All UI text is loaded via `useI18n().t(...)`

## Validation: waitlist + analytics setup

### 1) Formspree (waitlist)

- Create a Formspree form and copy the **form id** (the part after `/f/`).
- Set it in `.env.local`:

```bash
FORMSPREE_FORM_ID=xxxxx
```

Alternatively, set the full endpoint:

```bash
FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxx
```

Waitlist submission is handled by `app/api/waitlist/route.ts` (server-side forward to Formspree).

### 2) PostHog (analytics)

Set:

```bash
NEXT_PUBLIC_POSTHOG_KEY=phc_xxx
# optional
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
```

### Tracked events

- `clicked_try_demo`
- `viewed_summary_screen`
- `clicked_savings_opportunities`
- `joined_waitlist` (properties: `pricing`)
- `clicked_would_pay`
- `clicked_free_version`
- `selected_interest_option` (properties: `option`)

## Deploy to Vercel

- Push the project to GitHub.
- Import into Vercel.
- Add Environment Variables in Vercel project settings:
  - `FORMSPREE_FORM_ID`
  - `NEXT_PUBLIC_POSTHOG_KEY`
  - `NEXT_PUBLIC_POSTHOG_HOST` (optional)
- Deploy.
