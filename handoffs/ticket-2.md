# Ticket: #2 — [ANDROID] Establish native Android app foundation

## Summary

Added an Android-specific Compose application root with a navigation host and a starter URJA home screen showing the four eras. Added a minimal Material theme and spacing scale, and documented Android/UI/service boundaries without adding Firebase dependencies or credentials. Added an instrumented Compose smoke test for the home title and all four eras. Updated the README and an Android guide with local build and test commands.

## Files changed

**Android application**
- `androidApp/src/main/kotlin/com/khetantechnologies/urja/MainActivity.kt` — launches the Android-specific app root instead of the shared Compose screen.
- `androidApp/src/main/kotlin/com/khetantechnologies/urja/android/UrjaAndroidApp.kt` — defines the Android Compose root and navigation host.
- `androidApp/src/main/kotlin/com/khetantechnologies/urja/android/ui/UrjaHomeScreen.kt` — adds a basic scrollable home screen with the four era cards.
- `androidApp/src/main/kotlin/com/khetantechnologies/urja/android/ui/theme/UrjaTheme.kt` — provides Material light/dark theme roles and initial spacing values.
- `androidApp/build.gradle.kts` — adds Navigation Compose and Android Compose UI test dependencies and configures the test runner.
- `gradle/libs.versions.toml` — declares Navigation Compose and Compose UI testing dependencies.

**Android tests**
- `androidApp/src/androidTest/kotlin/com/khetantechnologies/urja/android/UrjaAndroidAppTest.kt` — verifies the home title and each era card in the Compose UI.

**Documentation**
- `docs/architecture/android-app.md` — documents Android code boundaries, future adapter location, and local setup/build/test steps.
- `README.md` — links the Android guide and lists the connected-device UI test command.

**Handoff**
- `handoffs/ticket-2.md` — records this implementation and acceptance status.

## How to test

1. Install a compatible JDK, Android SDK, and Android Studio; sync the project in Android Studio.
2. From the repository root, build the debug app:
   - PowerShell: `.\gradlew.bat :androidApp:assembleDebug`
   - macOS/Linux: `./gradlew :androidApp:assembleDebug`
3. Connect an Android device with USB debugging enabled or start an emulator, then run:
   - PowerShell: `.\gradlew.bat :androidApp:connectedDebugAndroidTest`
   - macOS/Linux: `./gradlew :androidApp:connectedDebugAndroidTest`
4. The connected UI smoke test passed on a connected SM-A156E device running Android 16. The app was also installed and launched on that device.

## Acceptance criteria

- [x] Android app builds and launches using the agreed architecture. **Met against the proposed ADR:** debug build succeeded, and the app installed/launched on a connected Android device. ADR-0001 remains proposed pending team ratification.
- [x] Platform-specific code boundaries and setup/build/test steps are documented. **Met:** `docs/architecture/android-app.md` describes Android-owned UI/navigation, shared-code boundaries, the future Android adapter location, and commands.
- [x] Relevant unit and UI/integration checks are added and pass. **Met for the introduced UI shell:** an instrumented Compose smoke test covers the home title and all four eras and passed on a connected device; no separate unit test was warranted for this static UI shell.
- [x] No privileged Firebase credentials are included in the repository. **Met:** no Firebase credentials or Firebase SDK configuration were added.

## Deviations / decisions

- ADR-0001 was still marked proposed when this work began. The implementation uses it as the working direction, but it has not been represented as team-ratified.
- The screen is starter scaffolding with default Material colors and a small spacing scale, not a finished URJA visual design; no approved design assets were available in the ticket.
- Firebase integration and concrete Firebase adapters were not implemented. The guide documents the intended Android-specific adapter boundary, while Firebase service decisions belong to follow-up work.
- The existing `shared` module remains unchanged for iOS and Web.

## Open questions / follow-ups

- Ratify or revise ADR-0001 before treating the target architecture as final.
- Replace the starter theme and home screen with approved URJA design assets and product requirements when available.
- Define and implement concrete Android data/service adapter interfaces alongside the approved Firebase/backend contracts.
