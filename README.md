# URJA

URJA 2027 is planned as one cross-platform product for Android, iOS, and Web, organized around the AADI, VIRASAT, UDAAN, and VIJAY eras.

## Architecture

The repository is currently a Kotlin Multiplatform/Compose starter for Android, iOS, and Web. The proposed target architecture uses native Android and iOS UI, a Next.js/TypeScript web app, and Kotlin Multiplatform only for domain logic shared by Android and iOS where it provides clear value. Firebase responsibilities, security boundaries, the initial domain model, and the migration approach are documented in [ADR-0001](docs/architecture/ADR-0001-cross-platform-and-firebase.md); its decisions require team ratification before implementation.

## Current project structure

- `androidApp/` — Android application entry point.
- `iosApp/` — iOS application entry point and SwiftUI host.
- `shared/` — current shared Kotlin/Compose UI and multiplatform code.
- `webApp/` — current Kotlin/Compose web target (JS and Wasm); this is a starter, not the proposed Next.js target.

The planned Next.js app, Cloud Functions, and Firebase configuration do not exist yet.

Android app boundaries, theming, navigation, and setup are described in [the Android foundation guide](docs/architecture/android-app.md).
The native SwiftUI app structure, Firebase integration decision, and Xcode setup are described in [the iOS foundation guide](docs/architecture/ios-app.md).

## Running the current starter

Use the IDE run configurations or the following Gradle commands from the repository root:

- Android app: `./gradlew :androidApp:assembleDebug`
- Android UI smoke test (requires an emulator/device): `./gradlew :androidApp:connectedDebugAndroidTest`
- Web app:
  - Wasm: `./gradlew :webApp:wasmJsBrowserDevelopmentRun`
  - JS: `./gradlew :webApp:jsBrowserDevelopmentRun`
- iOS app: open `iosApp/` in Xcode and run it there.

## Running current tests

- Android host tests: `./gradlew :shared:testAndroidHostTest`
- Web tests:
  - Wasm: `./gradlew :shared:wasmJsTest`
  - JS: `./gradlew :shared:jsTest`
- iOS simulator: `./gradlew :shared:iosSimulatorArm64Test`

These are commands for the current starter; the future Next.js and Firebase test commands will be documented when those projects are added.

## Contribution basics

Create a short-lived `ticket-<issue>-<slug>` branch from `master` and open a pull request with the relevant build and test results. Keep credentials and service-account keys out of the repository. See the architecture ADR for module boundaries, naming, Firebase security responsibilities, and open decisions.
