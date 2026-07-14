# Headache Tracker

> A privacy-conscious pattern-exploration application for connecting daily symptom outcomes with routine, behavioral, calendar, and environmental context.

This repository is a portfolio-safe, fully interactive version of a private tracking application. The public build preserves the actual product workflow: capture structured daily observations, review recent history, add contextual events, and explore patterns visually, while replacing every private record and integration with deterministic synthetic data.

**[View the dashboard](#product-walkthrough)** | **[Run locally](#run-locally)** | **[Privacy and scope](#privacy-and-scope)**

---

## The problem

When someone is trying to understand recurring symptoms, the relevant context is rarely stored in one place. A daily outcome might relate to sleep, hydration, screen time, activity, stress, a change in routine, or external conditions, but a loose notes app makes those relationships difficult to see over time.

The product is designed to make that review practical:

1. Capture a small, consistent set of structured observations each day.
2. Keep the logging flow fast enough to use repeatedly.
3. Bring outcome history and contextual signals into the same review surface.
4. Surface descriptive patterns without presenting them as diagnoses or causal conclusions.

The point is not to produce a health score. It is to make longitudinal information legible enough to support a better conversation and better questions.

## Product walkthrough

### Dashboard: fast situational awareness

The dashboard is the home screen for the current state of the log. It presents recent outcome frequency, clear-day streaks, sleep comparisons, a 30-day timeline, and a compact editable entry history. Each day on the timeline links directly to its entry, making it easy to correct or complete a record without navigating through a separate admin workflow.

### Structured log: detail only when it matters

The log form starts with a single outcome question. When an event is reported, related fields such as severity, duration, routine disruption, and intervention become available. Broader daily context, including sleep, stress, activity, hydration, screen time, meals, schedule changes, and notes, remains available regardless of the outcome.

That conditional structure keeps "clear" days light to log while retaining enough detail to compare with event days later.

### Calendar: outcome history in context

The calendar brings entries and generic contextual events into one date-based view. This makes it easier to spot clusters, gaps in logging, or possible routine changes before moving to the analytical views.

### Analysis: descriptive, interactive comparisons

The analysis screen uses interactive charts to explore:

- Environmental context alongside logged event days
- Average sleep on event versus clear days
- Outcome rate by stress level
- Outcome rate by day of week
- Outcome rate across generic calendar categories

The charts are deliberately descriptive. A visible relationship is a cue for further review, not evidence of causation or a medical conclusion.

## How the public demo works

```mermaid
flowchart LR
  A[Daily log] --> B[Browser-local entry state]
  B --> C[Dashboard and 30-day timeline]
  B --> D[Calendar]
  B --> E[Interactive analysis]
  F[Synthetic weather and context events] --> D
  F --> E
```

The portfolio version runs entirely in the browser after the initial page load:

- `lib/demo-data.ts` provides deterministic synthetic entries, contextual events, and weather-style observations.
- The application shell provides the same dashboard, log, calendar, and analysis workflow as the private product.
- New or edited entries are saved only to the current browser's local storage so the interaction is real without a public account or backend.
- Charts are rendered with Recharts; date calculations and calendar behavior use date-fns.

## Technical design

| Area | Approach |
| --- | --- |
| Application | Next.js App Router + React + TypeScript |
| UI | Tailwind CSS, responsive single-column product surfaces |
| State | React context backed by browser-local storage for the public demo |
| Data | Deterministic synthetic records with typed entry, event, and environmental models |
| Visualization | Recharts with outcome overlays and rate comparisons |
| Dates | date-fns for date keys, ranges, calendar grids, and formatting |

### Why use synthetic data instead of a mock dashboard?

The goal of this repository is to show the real interaction model, not a static lookalike. Synthetic data makes the dashboard, calendar, and charts behave like a populated application. Browser-local edits also make the log flow demonstrable without collecting any visitor data.

## Privacy and scope

This repository contains no personal records, credentials, account information, precise locations, live calendars, or live third-party integrations. It does not make external data requests.

The application is a portfolio demonstration and not medical guidance, a diagnostic tool, or a treatment recommendation. Any pattern visible in the demo is intentionally synthetic.

## Run locally

### PowerShell

```powershell
cd C:\Users\KyleE\code\headache-tracking-portfolio
npm install
npm run dev
```

### WSL

```bash
cd /mnt/c/Users/KyleE/code/headache-tracking-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

> Native Node dependencies are platform-specific. If you switch between PowerShell and WSL, remove `node_modules` and run `npm install` again in the environment you intend to use.

## Repository layout

```text
app/
  page.tsx                 Dashboard and recent-entry workflow
  log/page.tsx             Conditional structured logging form
  calendar/page.tsx        Month grid and contextual events
  analysis/page.tsx        Interactive exploratory charts
  _components/             Navigation and browser-local demo provider
lib/
  demo-data.ts             Deterministic synthetic entries and context
  types.ts                 Shared typed data model
```

## Possible next steps

The private application uses authenticated integrations that are intentionally absent here. A productionized public variant could add opt-in authentication, encrypted storage, a configurable data model, export/import, and a clear review workflow for sharing information with a clinician, each behind an explicit privacy and security design.
