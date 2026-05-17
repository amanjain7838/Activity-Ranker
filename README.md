# Weather Activity Ranker

A full-stack web application that accepts a city or town and returns a ranking of how desirable it will be to visit for various activities over the next 7 days, based on real weather forecast data from Open-Meteo.

## Quick Start

```bash
# Backend
cd backend
npm install
npm run dev        # Starts GraphQL API on http://localhost:4000/graphql

# Frontend (in another terminal)
cd frontend
npm install
npm run dev        # Starts React app on http://localhost:3000
```

Open http://localhost:3000 and search for a city.

---


### Key Technical Decisions

| Decision | Rationale |
|----------|-----------|
| **Strategy Pattern** for scoring | Each activity has independent, encapsulated scoring logic. Adding a new activity requires only implementing `ActivityScoringStrategy` and registering it — zero changes to existing code (Open/Closed Principle). |
| **GraphQL** | Matches required stack. Single query returns all rankings with nested daily scores — the client controls which fields to fetch. |
| **Open-Meteo** | Free, no API key required, reliable, includes geocoding. |
| **Service layer separation** | Geocoding, weather fetching, and ranking are independent services that can be tested, cached, and replaced independently. |
| **Vite proxy** | Dev proxy avoids CORS issues and simulates production deployment where both are served from the same domain. |
| **TypeScript throughout** | Shared type definitions between layers. Strict mode enabled for maximum safety. |

### Scoring Methodology

Each activity scores days on a **0-100 scale** across weather-relevant dimensions:

- **Skiing**: Temperature (35pts) + Snowfall (40pts) + Wind (25pts)
- **Surfing**: Wind/waves proxy (40pts) + Temperature (35pts) + Weather safety (25pts)
- **Outdoor Sightseeing**: Sky clarity (30pts) + Temperature comfort (30pts) + Precipitation (20pts) + Wind (20pts)
- **Indoor Sightseeing**: Baseline availability (30pts) + Bad weather bonus (30pts) + Temperature extremes (20pts) + Precipitation (20pts)

Rankings are sorted by overall 7-day average score (most desirable first).

---

## How AI Assisted

GitHub Copilot was used throughout development for:

1. **Scaffolding**: Generated boilerplate for Express/Apollo setup, TypeScript configs, and Vite configuration.
2. **Strategy implementation**: Assisted with weather code interpretation (WMO weather codes) and scoring factor weight distribution.
3. **CSS layout**: Generated responsive grid and flexbox layouts for the card-based UI.
4. **Type definitions**: Helped map Open-Meteo's API response types to internal domain types.

All AI-generated code was reviewed, tested, and adjusted for correctness, consistency, and architectural alignment. The scoring logic weightings and thresholds were manually tuned to produce sensible results.

---

## Omissions & Trade-offs

### Intentionally Omitted (time constraints)

| Feature | Why Skipped | How I'd Add It |
|---------|-------------|----------------|
| **Caching** | Minimal for a demo; weather data changes slowly | Redis/in-memory cache with 15-min TTL keyed by coordinates |
| **Unit tests** | Prioritized architecture over coverage | Jest tests for each strategy with fixture weather data |
| **Input validation/sanitization** | Basic check exists; production would need more | Zod schemas for input validation, rate limiting |
| **Error boundaries** | Basic error display exists | React Error Boundaries, retry logic, loading skeletons |
| **Marine/wave data** | Open-Meteo marine API exists but adds complexity | Integrate marine forecast for coastal locations to improve surfing scores |
| **Location autocomplete** | Simple text input used | Debounced geocoding API calls to show suggestions |
| **Accessibility** | Basic ARIA labels only | Full WCAG 2.1 audit, keyboard navigation, screen reader testing |
| **CI/CD** | No pipeline configured | GitHub Actions for lint, type-check, test, build |
| **Docker** | Not containerized | Multi-stage Dockerfile, docker-compose for local dev |
| **Production deployment** | Dev-only setup | Static frontend on CDN, API on serverless (Cloud Run/Vercel) |

### Shortcuts Taken

1. **No persistent state**: No database or user accounts. Fix: add PostgreSQL for saved searches / favorites.
2. **Hardcoded scoring weights**: Scoring factors are static. Fix: make weights configurable, potentially ML-driven over time.
3. **Single geocoding result**: Takes the first match. Fix: present multiple matches for ambiguous names (e.g., "Springfield").

---

## Project Structure

```
backend/
├── src/
│   ├── index.ts                    # Server entry point
│   ├── schema/typeDefs.ts          # GraphQL schema
│   ├── resolvers/index.ts          # Query resolvers
│   ├── services/
│   │   ├── geocoding.service.ts    # City → coordinates
│   │   ├── weather.service.ts      # Coordinates → forecast
│   │   └── ranking.service.ts      # Forecast → activity scores
│   ├── strategies/
│   │   ├── activity-strategy.ts    # Strategy interface
│   │   ├── skiing.strategy.ts
│   │   ├── surfing.strategy.ts
│   │   ├── outdoor-sightseeing.strategy.ts
│   │   └── indoor-sightseeing.strategy.ts
│   └── types/index.ts              # Shared TypeScript types
├── package.json
└── tsconfig.json

frontend/
├── src/
│   ├── main.tsx                    # React + Apollo bootstrap
│   ├── App.tsx                     # Main app component
│   ├── App.css                     # Styles
│   ├── components/
│   │   ├── CitySearch.tsx          # Search input
│   │   └── ActivityRankingCard.tsx  # Expandable ranking card
│   ├── graphql/queries.ts          # GraphQL query definitions
│   └── types/index.ts              # Frontend type definitions
├── index.html
├── vite.config.ts
├── package.json
└── tsconfig.json
```

---

## Extensibility

To add a new activity (e.g., "Beach Volleyball"):

1. Add the enum value to `Activity` in `types/index.ts`
2. Create `beach-volleyball.strategy.ts` implementing `ActivityScoringStrategy`
3. Register it in `ranking.service.ts`'s strategy registry
4. Add the enum to the GraphQL schema

No existing code needs modification — pure extension.
