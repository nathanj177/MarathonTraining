# Nathan Coach

A personal AI marathon training coach built for Nathan's sub-4:00 goal at the **August 16, 2026 marathon**.

## What it does

Nathan Coach pulls your Strava runs, factors in your daily check-in (sleep, soreness, mood, body battery), and uses Claude AI to give you a smart daily recommendation: train as planned, modify today's session, or rest. It also generates a 15-week periodized training plan and produces a weekly review with a goal viability score.

## Features (built incrementally)

| Feature | Status |
|---|---|
| Strava OAuth + activity sync | Planned |
| Supabase database (activities, check-ins, plan) | Planned |
| Morning check-in form | Planned |
| AI 15-week training plan (sub-4 goal) | Planned |
| Daily brief: train / modify / rest | Planned |
| Weekly review + goal viability score | Planned |

## Tech stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Database + Auth**: Supabase (Postgres)
- **AI**: Anthropic Claude (claude-opus-4-7)
- **External API**: Strava v3
- **Hosting**: Vercel

## Folder structure

```
app/
  (auth)/           # login, strava OAuth callback
  (dashboard)/      # main app pages (check-in, plan, history)
  api/
    strava/         # webhook + manual sync endpoints
    checkin/        # check-in submission
    coach/          # daily-brief + weekly-review AI endpoints
components/
  ui/               # shared UI primitives
  checkin/          # check-in form components
  dashboard/        # daily brief, stats
  plan/             # training plan display
lib/
  supabase/         # browser + server Supabase clients
  strava/           # Strava API client + helpers
  anthropic/        # Anthropic client + prompt templates
  utils.ts
types/              # TypeScript types (Strava, Supabase, domain)
```

## Getting started

1. Copy `.env.local.example` to `.env.local` and fill in all values.
2. Install dependencies: `npm install`
3. Run dev server: `npm run dev`

## Goal

> Sub-4:00 marathon on August 16, 2026.
