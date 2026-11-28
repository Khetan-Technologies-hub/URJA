# Ticket: #4 — [WEB] Migrate web starter to responsive Next.js app

## Summary

Added a separate Next.js 16 and TypeScript application in `web/`, with a responsive landing page and routes that guide visitors through AADI, VIRASAT, UDAAN, and VIJAY. The visual system evolves from earthy origins to a futuristic future, and the chapter pages preview the sports, schedule, streaming, predictions, points, attendance, leaderboard, and rewards concepts in the URJA brief. Added unit and Chromium/Firefox/WebKit UI tests, plus setup and design documentation. Preserved the existing Kotlin/Compose `webApp` module and its Gradle configuration; no platform module or version was changed.

## Files changed

### Web application

- `web/src/app/`, `web/src/components/`, and `web/src/lib/` — implement the shared app shell, four era routes, story content, and feature previews.
- `web/src/app/globals.css` — defines the responsive layout, four era palettes, focus states, and reduced-motion behavior.
- `web/src/app/page.test.tsx`, `web/src/components/era-page.test.tsx`, and `web/src/test/setup.ts` — test the landing page and the heritage and future-era features.
- `web/e2e/journey.spec.ts` and `web/playwright.config.ts` — verify navigation, era content, keyboard focus, and responsive layouts across three browser engines.
- `web/package.json`, `web/package-lock.json`, and web tooling configuration — provide pinned dependencies and scripts for type checking, tests, lint, and builds.
- `web/.env.example` and `web/.gitignore` — document browser-visible Firebase config placeholders and keep real environment files and generated test output out of source control.
- `web/public/` — removes unused Next.js starter illustrations.

### Documentation and design

- `README.md` and `docs/architecture/web-app.md` — explain both web targets, setup, checks, routes, migration status, and Firebase security boundaries.
- `web/README.md` — documents web-specific prerequisites, commands, and routes.
- `design-system/urja/MASTER.md` — records the era-by-era visual direction and accessibility expectations.
- `.gitignore` — ignores the generated Kotlin JS store.
- `handoffs/ticket-4.md` — records this implementation and its verification.

## How to test

From the repository root, run these PowerShell commands:

```powershell
Set-Location .\web
npm install
npm run typecheck
npm test
npx playwright install chromium firefox webkit
npm run test:ui
npm run lint
npm run build
npm run dev
```

Open `http://localhost:3000` and visit `/aadi`, `/virasat`, `/udaan`, and `/vijay`. The browser suite covers Chromium, Firefox, and WebKit at mobile, tablet, desktop, and landscape sizes.

To confirm the retained Kotlin web target with JDK 21, run from the repository root:

```powershell
$env:JAVA_HOME = '<path to JDK 21>'
.\gradlew.bat :webApp:tasks --all
.\gradlew.bat :webApp:jsBrowserDevelopmentWebpack :webApp:wasmJsBrowserDevelopmentWebpack
```

## Acceptance criteria

- **Responsive web app builds and runs on supported browsers** — Met. The Next.js production build generated `/`, `/aadi`, `/virasat`, `/udaan`, and `/vijay`; all 30 browser tests passed across Chromium, Firefox, and WebKit.
- **The migration does not leave broken Gradle targets or stale setup instructions** — Met. The existing `webApp` remains included and unmodified; its task listing and JS/Wasm development webpack builds passed with JDK 21. Root and web setup instructions describe both targets.
- **Relevant type, unit, and UI checks are added and pass** — Met. TypeScript check, 3 unit tests, lint, production build, and all 30 browser tests passed.
- **Client-visible Firebase configuration is distinguished from secrets; no privileged credentials are committed** — Met. `.env.example` labels Firebase Web values as public configuration, while the architecture and setup docs prohibit privileged credentials in client-visible variables. No Firebase credentials were added.

## Deviations / decisions

- Firebase SDK integration and real account, registration, schedule, streaming, prediction/scoring, attendance, and rewards services remain deferred. The ticket requires product contracts and authentication decisions before Firebase integration; the displayed feature content is explicitly marked as a preview.
- Kept the Kotlin/Compose `webApp` as a separate buildable target rather than removing or disabling it during the migration. `settings.gradle.kts` and Gradle/Kotlin/Android Gradle Plugin versions were not changed.
- Used an original CSS illustration and system typography because no supplied design assets were available.

## Open questions / follow-ups

- Confirm authentication providers and the language-neutral product contracts before connecting Firebase or implementing real user and event data.
- The URJA team must provide the official schedule, scores, stream links, event results, registration flow, prediction scoring rules, attendance-verification policy, and rewards/redemption process.
- Plan a later `webApp` cutover only after the Next.js replacement is approved and migration requirements are resolved.
