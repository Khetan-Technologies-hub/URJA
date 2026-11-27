# Android app foundation

The Android client owns its Compose UI, navigation, Android lifecycle integration, and Android-specific data/service adapters. `shared` remains available to iOS and Web as well as Android; keep only domain logic that is genuinely useful to share there. Do not put Android UI or Firebase SDK calls in `shared/commonMain`.

## Current structure

- `androidApp/.../MainActivity.kt` is the Android activity and launches `UrjaAndroidApp`.
- `androidApp/.../android/UrjaAndroidApp.kt` owns the Compose root and navigation graph.
- `androidApp/.../android/ui/` contains Android screens.
- `androidApp/.../android/ui/theme/UrjaTheme.kt` applies Material theme roles and the initial spacing scale. The default Material color schemes are scaffolding, not approved URJA brand colors.
- `shared/` continues to provide the current cross-platform starter used by iOS and Web.

When Firebase or another service is approved, put Android SDK integrations in `androidApp/.../android/data/` adapter code and keep domain-facing contracts independent of the SDK. Do not expose credentials in client code. Trusted operations such as point calculation, official result publication, attendance validation, and redemption remain server-side as described in [ADR-0001](ADR-0001-cross-platform-and-firebase.md).

## Local setup, build, and test

Open the repository in Android Studio with a compatible Android SDK and let Gradle sync. From PowerShell at the repository root:

```powershell
.\gradlew.bat :androidApp:assembleDebug
.\gradlew.bat :androidApp:connectedDebugAndroidTest
```

The connected Android UI test requires an available emulator or attached device. On macOS/Linux, use `./gradlew` with the same task names. Android tests and SDK integrations should be added alongside the Android app rather than coupled to iOS/Web builds.
