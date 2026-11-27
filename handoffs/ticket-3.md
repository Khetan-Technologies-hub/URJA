# Ticket: #3 — [IOS] Establish native iOS app foundation

## Summary

Replaced the Compose-hosted iOS root with a native SwiftUI navigation stack, a responsive starter home screen showing the four URJA eras, and an era detail destination. Added semantic system-color/spacing tokens and an XCUITest target with a shared Xcode scheme to cover the home and navigation flow. Removed the iOS app's Gradle framework-embedding phase because the native shell no longer imports or uses the shared Compose UI. Documented the native/shared boundary, macOS build/test steps, and the selected Firebase Apple SDK via Swift Package Manager approach; Firebase dependencies and project configuration remain deferred.

## Files changed

**iOS app**
- `iosApp/iosApp/ContentView.swift` — implements native SwiftUI home, era cards, and navigation to an era detail view.
- `iosApp/iosApp/URJATheme.swift` — centralizes semantic system colors and spacing values.
- `iosApp/iosApp.xcodeproj/project.pbxproj` — adds the UI test target and removes the unused KMP framework build phase from the native iOS app.
- `iosApp/iosApp.xcodeproj/xcshareddata/xcschemes/iosApp.xcscheme` — shares a scheme that builds and runs the iOS app and its UI tests.
- `iosApp/iosAppUITests/URJAUITests.swift` — verifies all four era cards and navigation into AADI.

**Documentation**
- `docs/architecture/ios-app.md` — describes platform boundaries, the Firebase SDK/SPM decision, and macOS setup/build/test steps.
- `README.md` — links the iOS foundation guide.

**Handoff**
- `handoffs/ticket-3.md` — records implementation and acceptance status.

## How to test

On macOS with Xcode and an available iOS simulator:

1. From the repository root, resolve project dependencies:
   `xcodebuild -resolvePackageDependencies -project iosApp/iosApp.xcodeproj -scheme iosApp`
2. Build for the iOS simulator:
   `xcodebuild -project iosApp/iosApp.xcodeproj -scheme iosApp -destination 'generic/platform=iOS Simulator' build`
3. Run UI tests, replacing `iPhone 16` with a simulator name from `xcrun simctl list devices available` if needed:
   `xcodebuild -project iosApp/iosApp.xcodeproj -scheme iosApp -destination 'platform=iOS Simulator,name=iPhone 16' test`

In this Windows environment, `xcodebuild` and Swift are unavailable, so the iOS build and UI test have not been run. Static validation confirmed that the Xcode project parses, target references resolve, the shared scheme includes the UI-test target, and `git diff --check` passes.

## Acceptance criteria

- [ ] iOS app builds and launches with native SwiftUI entry/navigation. **Implemented but not verified:** the SwiftUI entry remains `iOSApp`, and `ContentView` now owns a native `NavigationStack`; an Xcode/macOS build and launch are still required.
- [x] Shared and platform-specific boundaries and setup/build/test steps are documented. **Met:** `docs/architecture/ios-app.md` documents the SwiftUI/KMP boundary and macOS setup and commands.
- [ ] Relevant unit and UI/integration checks are added and pass. **Partially met:** an XCUITest target and test are included in the shared scheme, but execution on an iOS simulator is pending macOS validation.
- [x] No privileged Firebase credentials are included in the repository. **Met:** no Firebase credentials or Firebase project configuration were added.

## Deviations / decisions

- ADR-0001 is still marked proposed; this work follows its proposed native SwiftUI direction, not a ratified architecture.
- Selected the official Firebase Apple SDK integrated via Xcode Swift Package Manager. The SDK is not yet linked and no Firebase-backed flows are added; package-link and environment validation are explicitly pending on macOS and after Firebase project/service choices.
- Removed the app's Gradle `embedAndSignAppleFrameworkForXcode` phase because the native SwiftUI shell does not currently use shared KMP APIs. Add KMP framework integration later only if an iOS feature adopts shared domain code.
- The theme uses semantic iOS system colors and spacing as scaffolding; no approved URJA design assets were attached to the issue.

## Open questions / follow-ups

- Run the documented Xcode simulator build and UI test on macOS before merging; fix any Xcode/Swift issues found there.
- Ratify or revise ADR-0001.
- When Firebase environments and required services are approved, add only the needed Firebase Apple SDK products through SPM and validate initialization/service access against development configuration kept out of source control.
- Apply approved URJA visual design assets when available.
