# iOS app foundation

The iOS application owns its SwiftUI views, navigation, lifecycle integration, and Apple-platform service adapters. The `shared` Kotlin Multiplatform module remains for domain logic only when sharing provides clear value; native SwiftUI does not host the shared Compose UI. Keep Firebase SDK calls out of `shared/commonMain`.

## Current structure

- `iosApp/iosApp/iOSApp.swift` is the SwiftUI application entry point.
- `iosApp/iosApp/ContentView.swift` contains the native navigation stack, URJA home screen, era cards, and starter detail destination.
- `iosApp/iosApp/URJATheme.swift` defines semantic system colors and spacing tokens. These are scaffolding, not approved URJA brand colors.
- `iosApp/iosAppUITests/URJAUITests.swift` covers the home screen and an era navigation flow.
- `shared/` continues to provide shared domain code and the existing Compose application for other targets.
- The iOS app target does not build or embed the KMP framework while no shared domain API is used by this native UI shell.

## Firebase integration decision

Use the official Firebase Apple SDK in the iOS app, integrated with Xcode's Swift Package Manager support. This keeps Firebase SDK ownership in the native iOS layer, consistent with the boundary in [ADR-0001](ADR-0001-cross-platform-and-firebase.md), while preserving a native SwiftUI interface. Firebase documents the package at [firebase/firebase-ios-sdk](https://github.com/firebase/firebase-ios-sdk) and its [Apple installation options](https://firebase.google.com/docs/ios/installation-methods).

Do not add Firebase products or Firebase-backed flows until the organization has selected the Firebase project/environment and confirmed which services and providers are needed. When that is ready, add only required products through Xcode's **File > Add Packages**, resolve and build on macOS, configure the app with its environment-specific `GoogleService-Info.plist` supplied outside source control, and validate Auth/service access against the development project. Never commit service-account credentials or private keys. The Firebase integration has been selected at the approach level but still needs this Xcode/macOS package-link and environment validation before its first feature flow.

## Local setup, build, and test

On macOS, install Xcode and its iOS simulator runtime, open `iosApp/iosApp.xcodeproj`, select the shared `iosApp` scheme, and choose an available iOS simulator or signing-configured device. The existing `Config.xcconfig` leaves `TEAM_ID` blank; set your Apple Development team in local Xcode configuration or the Xcode UI when device signing is required.

From the repository root, resolve project packages and build:

```sh
xcodebuild -resolvePackageDependencies -project iosApp/iosApp.xcodeproj -scheme iosApp
xcodebuild -project iosApp/iosApp.xcodeproj -scheme iosApp -destination 'generic/platform=iOS Simulator' build
```

Run the UI test against an installed simulator (replace the simulator name with one reported by `xcrun simctl list devices available`):

```sh
xcodebuild -project iosApp/iosApp.xcodeproj -scheme iosApp -destination 'platform=iOS Simulator,name=iPhone 16' test
```

The native SwiftUI target does not invoke Gradle to embed a framework it does not currently use. If a future iOS feature adopts shared KMP domain APIs, add and verify the framework integration as part of that scoped change. This setup cannot be built or simulator-tested from Windows; run both build and test commands on macOS before merging.
