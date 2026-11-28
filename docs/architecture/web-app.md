# Web application

URJA maintains two web build targets during migration:

- `webApp/` — the existing Kotlin/Compose Multiplatform JS and Wasm starter
- `web/` — the Next.js/TypeScript responsive web application

Both modules remain included in the repository. No Gradle module is removed while
the migration is in progress.

## Next.js setup

Requirements:

- Node.js 24 LTS
- npm

```sh
cd web
npm install
npm run dev
```

Open `http://localhost:3000`.

## Next.js checks

```sh
npm run typecheck
npm test
npx playwright install chromium
npm run test:ui
npm run lint
npm run build
npm start
```

## Existing Kotlin web starter

The existing Gradle targets remain available from the repository root:

```sh
./gradlew :webApp:jsBrowserDevelopmentRun
./gradlew :webApp:wasmJsBrowserDevelopmentRun
```

## Routing and design

The Next.js app uses the App Router with `/aadi`, `/virasat`, `/udaan`, and `/vijay`
routes. The four themes progress from earthy AADI through heritage-led VIRASAT
and high-energy UDAAN to futuristic VIJAY. Its layout provides persistent primary
navigation, a skip link, visible keyboard focus, and mobile-first responsive
styles. Feature panels are previews and do not write user, registration, match,
prediction, or points data.

## Firebase configuration

Firebase SDK integration is deferred until authentication and language-neutral
product contracts are confirmed.

Firebase Web configuration exposed through `NEXT_PUBLIC_*` variables is
browser-visible configuration, not a secret. Service-account keys, private signing
keys, privileged credentials, and production secrets must remain outside source
control and in trusted server or CI secret storage.
