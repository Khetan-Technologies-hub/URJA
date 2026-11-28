# Ticket: #4 - [WEB] Migrate web starter to responsive Next.js app

## Summary

Added a separate Next.js 16 and TypeScript web application under `web/` using the App Router.

Implemented a responsive, mobile-first app shell with persistent era navigation, a skip link, visible keyboard focus, reduced-motion support, and routes for AADI, VIRASAT, UDAAN, and VIJAY.

Preserved the existing Kotlin/Compose `webApp` Gradle module and confirmed that it remains included and its JS/Wasm targets are available.

Added Next.js build, lint, unit-test, environment-template, design-system, and local setup documentation. Firebase SDK integration was not added because the ticket requires contract and authentication decisions first.

## Files changed

### Next.js application

- `web/src/app/layout.tsx` - defines metadata and the shared responsive app shell/navigation.
- `web/src/app/page.tsx` - implements the responsive URJA landing page and era links.
- `web/src/app/aadi/page.tsx` - adds the AADI product route.
- `web/src/app/virasat/page.tsx` - adds the VIRASAT product route.
- `web/src/app/udaan/page.tsx` - adds the UDAAN product route.
- `web/src/app/vijay/page.tsx` - adds the VIJAY product route.
- `web/src/app/globals.css` - adds design tokens and responsive, accessible styles.
- `web/src/app/page.test.tsx`, `web/src/test/setup.ts`, `web/vitest.config.mts` - add the focused home-page unit check and test environment.
- `web/package.json`, `web/package-lock.json` - declare Next.js app dependencies and test/build scripts.
- `web/.env.example` - documents public Firebase Web configuration boundaries.

### Documentation and design guidance

- `README.md` - documents both web build targets and Next.js setup/check commands.
- `docs/architecture/web-app.md` - documents the migration state, routes, checks, and secrets/configuration boundaries.
- `design-system/urja/MASTER.md` - records the provisional UI direction used for the app shell.

## How to test

From the repository root:

```sh
cd web
npm install
npm test
npm run lint
npm run build
npm run dev
```

Open `http://localhost:3000` and verify the landing page and `/aadi`, `/virasat`, `/udaan`, and `/vijay` routes at mobile and desktop widths.

Verify the existing Gradle web target remains available:

```sh
$env:JAVA_HOME="C:\Users\anchi\.gradle\jdks\amazon_com_inc_-21-amd64-windows.2"
.\gradlew.bat :webApp:tasks --all
```

Validation completed:

- `npm test` - passed.
- `npm run lint` - passed.
- `npm run build` - passed, with all five App Router routes generated.
- `:webApp:tasks --all` - passed and showed the existing JS/Wasm tasks.

## Acceptance criteria

- **Responsive web app builds and runs on supported browsers** - Met for the Next.js app build; browser manual-run verification remains for the reviewer.
- **Migration does not leave broken Gradle targets or stale setup instructions** - Met by preserving `settings.gradle.kts` and `webApp/`, and updating setup documentation for both targets.
- **Relevant type, unit, and UI checks are added and pass** - Met in part: TypeScript and lint/build checks pass, and a Vitest/Testing Library unit check passes. Automated UI browser coverage is not yet included.
- **Client-visible Firebase configuration is distinguished from secrets** - Met; `web/.env.example` documents public Firebase values and excludes privileged credentials.

## Deviations / decisions

- Kept `webApp/` and its Gradle configuration intact. The Gradle task listing succeeded; Kotlin compiled the JS/Wasm sources before package-lock tooling stopped a distribution build.
- Did not remove or replace the existing Kotlin web starter in this ticket.
- Did not add Firebase SDK configuration or credentials.
- Used a provisional no-design-assets sports app-shell direction rather than claiming exact visual assets existed. The issue supplied no screenshots or Figma design.

## Open questions / follow-ups

- Confirm the Firebase authentication providers and language-neutral contracts before Web SDK integration.
- Supply final screenshots or Figma assets and replace the provisional app-shell styling where required.
- Add Playwright or another browser UI suite if automated responsive/UI coverage is required beyond the current build and unit check.
- Complete the migration cutover from `webApp/` only after the Next.js replacement is fully feature-equivalent and verified.
