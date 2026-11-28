# URJA Web

Responsive Next.js/TypeScript concept for URJA 2027: the evolution of Indian
sports across four chapters, moving from AADI's earthy origins to VIJAY's
futuristic future.

## Requirements

- Node.js 24 LTS (the package tooling and `@types/node` target Node 24)
- npm

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`. If port 3000 is occupied, use
`npm run dev -- --port 3100` and open `http://localhost:3100`.

## Quality checks

```powershell
npm run typecheck
npm test
npm run test:ui
npm run lint
npm run build
```

The browser UI suite checks Chromium, Firefox, and WebKit. Install the browsers
once with `npx playwright install chromium firefox webkit`.

## Routes

- `/` — journey introduction and four-chapter navigation
- `/aadi` — origins, sign-up introduction, and traditional roots
- `/virasat` — traditional sports, legends wall, and URJA archive
- `/udaan` — event schedule and live score/stream concept
- `/vijay` — predictions, points, attendance validation, leaderboard, and rewards

Feature panels are design previews, not live event, account, prediction, or scoring
services. Firebase integration remains deferred until product contracts and
authentication decisions are confirmed. Values prefixed `NEXT_PUBLIC_` are visible
to browsers and must never contain privileged credentials or service-account keys.
