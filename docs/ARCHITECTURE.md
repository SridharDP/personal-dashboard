# Personal Dashboard Architecture

## Goal

This app is a private personal command center for money, markets, opportunities, and career decisions. It should not merely display widgets. It should help answer:

- What needs attention today?
- Am I moving toward FIRE?
- Which IPOs, jobs, and market opportunities deserve review?
- Is today's market context supportive, neutral, or risky?

## Architecture Choice

We start with a modular monolith:

```text
Next.js app + API routes + Prisma + SQL database
```

Why this is the right v1 shape:

- One app is easier to run, debug, and deploy while learning.
- The backend still exists, so API keys and scoring rules do not leak into the browser.
- Domain modules keep the code organized enough to split later.
- Prisma lets us begin with SQLite locally and move to PostgreSQL when needed.

We are not starting with microservices because the early challenge is product clarity, data modeling, and rules design. Microservices add deployment, auth, messaging, observability, and failure-handling complexity before the dashboard needs them.

## Layers

```text
app/                 UI pages and route handlers
components/          Reusable visual pieces
lib/services/        Domain services that prepare data for the UI
lib/rules/           Scoring and decision logic
prisma/              SQL schema and seed data
docs/                Design reasoning and architecture notes
```

Reasoning:

- `services` answer "what data do we need for this screen?"
- `rules` answer "how do we interpret this data?"
- `prisma` describes the durable shape of the system.
- `app` should stay thin: render pages and call services.

## Data Flow

```mermaid
flowchart LR
  A["External APIs / Manual Entry"] --> B["Sync Jobs"]
  B --> C["SQL Database"]
  C --> D["Domain Services"]
  D --> E["Rules Engine"]
  E --> F["Next.js UI"]
```

The frontend should not directly call finance, news, IPO, or job APIs.

Why:

- API keys stay server-side.
- Free APIs have limits, so we cache.
- The UI remains fast even when a source is slow.
- We can re-score old records when rules change.
- Data source changes do not force UI rewrites.

## Initial Domains

- Wealth: holdings, allocations, returns, net worth.
- FIRE: target corpus, current progress, scenarios.
- Bills: upcoming obligations and insurance renewals.
- Markets: India and global market snapshot.
- IPO Radar: IPO data plus score and label.
- Career: job matches, package/location fit, preparation gaps.
- Intelligence: market event detection and impact explanation.

## Market Intelligence Engine

The intelligence engine has two layers:

1. Facts layer: what happened.
2. Interpretation layer: what it may mean.

Example:

```text
Fact:
Nasdaq fell sharply and crude oil rose.

Interpretation:
Risk appetite may be weak. Indian IT and high-beta stocks may face pressure.
Airlines, paints, and logistics may be sensitive to crude.
```

For v1, we use rules first and AI explanation later.

Why:

- Rules are auditable.
- Financial decisions need traceable reasoning.
- AI is useful for summaries, but rules should control the final signal.

## API Strategy

Use free APIs carefully through sync jobs and caching:

- IPO Guru for IPO/GMP data where available.
- SEBI/NSE/BSE pages as validation sources where practical.
- Alpha Vantage for low-frequency global snapshots.
- Finnhub for selected US market/news/watchlist data.
- Marketaux or RSS feeds for financial news.
- Adzuna and Remotive for jobs.

Every source should be hidden behind a data-source adapter later:

```text
lib/data-sources/source-name/client.ts
```

The rest of the app should not care which API supplied the data.

## Future Microservice Split

If the app grows, the likely split is:

- Dashboard web app
- Ingestion worker
- Intelligence/scoring worker
- Notification service

We only split when there is real pain: slow jobs, different scaling needs, or independent deployment requirements.
