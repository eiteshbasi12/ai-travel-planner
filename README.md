# Wanderwise — AI Travel Planner

An AI-powered travel planner built with **Next.js (App Router)**, **TypeScript**, and the
**Google Gemini API**. Enter a destination, trip length, and budget, and get a complete,
budget-optimized plan with a day-by-day itinerary, hotel suggestions, an interactive map,
and a smart budget breakdown.

## Features

- **Itinerary generation** — day-by-day schedule with times, durations, costs, and a logical geographic flow.
- **Budget optimization** — Gemini keeps total costs within your budget and returns a category breakdown (with a donut chart) plus money-saving tips.
- **Hotel suggestions** — 3–5 real hotel options across price points, with ratings, amenities, and nightly + total pricing.
- **Interactive maps** — a Leaflet/OpenStreetMap map with numbered, per-day route lines for activities and dedicated hotel markers. No Google Maps key required.
- **Structured AI output** — Gemini is constrained by a response schema, so the UI always receives well-formed JSON.

## Tech stack

| Layer    | Choice                                  |
| -------- | --------------------------------------- |
| Framework| Next.js 14 (App Router)                 |
| Language | TypeScript                              |
| AI       | Google Gemini (`@google/generative-ai`) |
| Styling  | Tailwind CSS                            |
| Maps     | Leaflet + React-Leaflet + OpenStreetMap |
| Charts   | Recharts                                |
| Icons    | Lucide                                  |

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Gemini API key

Create a free key at [Google AI Studio](https://aistudio.google.com/app/apikey), then copy
the example env file and paste your key:

```bash
cp .env.local.example .env.local
```

```env
GEMINI_API_KEY=your_api_key_here
# Optional — defaults to gemini-2.0-flash
GEMINI_MODEL=gemini-2.0-flash
```

> The key is only ever read **server-side** in `app/api/plan/route.ts`; it is never exposed to the browser.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

```
TripForm (client)
   └── POST /api/plan ──► Gemini (structured JSON via responseSchema)
                              └── TripPlan ──► Itinerary / Map / Hotels / Budget views
```

1. `components/TripForm.tsx` collects destination, days, budget, travelers, interests, and travel style.
2. `app/api/plan/route.ts` validates input, builds a prompt (`lib/gemini.ts`), and calls Gemini with a strict `responseSchema`.
3. The returned `TripPlan` (`lib/types.ts`) is rendered across four tabs: **Itinerary**, **Map**, **Hotels**, and **Budget**.

## Project structure

```
ai-travel-planner/
├── app/
│   ├── api/plan/route.ts      # Server route → Gemini (key stays server-side)
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Orchestrates form + tabbed results
├── components/
│   ├── TripForm.tsx
│   ├── ItineraryView.tsx
│   ├── BudgetBreakdown.tsx
│   ├── HotelSuggestions.tsx
│   ├── TripMap.tsx            # Dynamically imported (ssr: false)
│   └── LoadingState.tsx
├── lib/
│   ├── gemini.ts              # Prompt builder + response schema
│   └── types.ts               # Shared types + formatting helpers
└── ...config files
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start the dev server     |
| `npm run build` | Production build         |
| `npm run start` | Run the production build |
| `npm run lint`  | Lint the project         |

## Notes

- All prices, coordinates, and suggestions are **AI-generated estimates** — verify availability and pricing before booking.
- The map uses free OpenStreetMap tiles, so no additional API key is needed beyond Gemini.
