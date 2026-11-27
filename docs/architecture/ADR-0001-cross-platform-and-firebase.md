# ADR-0001: Cross-platform architecture and Firebase foundation

- **Status:** Proposed; team ratification required before implementation
- **Date:** 2026-11-27
- **Context:** URJA 2027 targets Android, iOS, and Web. The product should feel like one experience across its four eras: AADI, VIRASAT, UDAAN, and VIJAY.

## Context

The repository is currently a Kotlin Multiplatform/Compose starter. `androidApp` hosts Android, `iosApp` hosts iOS, `shared` contains shared Compose UI and Kotlin code, and `webApp` builds the shared UI for Kotlin/JS and Kotlin/Wasm. The apps show starter content only; there are no Firebase services, product domain models, or feature flows yet.

The ticket proposes Kotlin/Jetpack Compose for Android, SwiftUI for iOS, Next.js/TypeScript for Web, and Kotlin Multiplatform where sharing has clear value. These are starting points, not deployed dependencies. The web target and shared UI in this repository therefore represent the current state, not the recommended end state.

## Decision

1. Use native UI and platform conventions: Kotlin with Jetpack Compose on Android, Swift with SwiftUI on iOS, and Next.js with TypeScript on Web. Keep navigation and design tokens aligned so the eras remain chapters of one product.
2. Keep Kotlin Multiplatform for domain logic that is genuinely shared by Android and iOS, such as value types and deterministic client-side validation. Do not put platform UI or Firebase SDK calls in `commonMain`. Keep platform APIs and SDK integrations behind platform-specific adapters.
3. Use versioned, language-neutral data contracts at Firebase boundaries. The Web client and Cloud Functions use TypeScript; Android and iOS consume the same documented contract. Cloud Functions, not clients, remain authoritative for trusted operations.
4. Use Firebase Authentication, Cloud Firestore, Cloud Storage, Cloud Functions, Cloud Messaging, App Check, and the Emulator Suite when each service meets a confirmed product need. Do not add a service merely because it appears in the proposal.
5. Treat the current Kotlin/Compose web app as a starter to migrate through a dedicated implementation issue. Do not remove or replace it as part of this documentation decision.

### Why this direction

Native UI gives each client access to its platform's accessibility, navigation, and lifecycle conventions while still supporting a consistent design system. Reusing Kotlin domain logic between Android and iOS is a bounded use of KMP; using a separate Next.js client avoids coupling the web experience to a Kotlin/Compose web runtime. Neutral contracts and server-side authority reduce drift and protect data integrity across all three clients.

Before implementation, the team must confirm platform support, operational ownership, projected Firebase costs, and the team's experience with the proposed stacks. In particular, select and validate the iOS Firebase adapter and the exact cross-platform contract-generation approach before committing to them.

## Target structure

```text
androidApp/                 Android app (Kotlin, Jetpack Compose)
iosApp/                     iOS app (Swift, SwiftUI)
shared/                     KMP domain code shared by Android and iOS only
web/                        Next.js and TypeScript web app (planned)
functions/                  TypeScript Cloud Functions (planned)
firebase/                   Firebase config, rules, indexes, emulator config (planned)
docs/architecture/           ADRs and architecture references
```

The existing `webApp/` Compose module remains until its migration is implemented and verified. Module names and any generated-contract tooling should be finalized in the corresponding implementation issues.

## Firebase environments and responsibilities

- Maintain separate Firebase projects for development, staging, and production, with project IDs and access owned by the organization. Use the Emulator Suite for local Auth, Firestore, Storage, and Functions development where supported.
- Keep non-production data and credentials separate from production. Restrict production project access to authorized operators and CI identities.
- Use Firebase Authentication for identity. Decide the enabled providers and account/profile experience with product owners before enabling them. A profile is application data, not proof of authorization.
- Use Firestore for product state, with documented collection ownership, query patterns, indexes, pagination, offline behavior, and cost expectations before feature implementation.
- Use Storage for user/event media only after defining file size/type limits, path ownership, and corresponding Security Rules.
- Use Cloud Functions for trusted and idempotent operations: prediction locking, official result publication, point calculation, attendance validation, and reward redemption.
- Use Cloud Messaging for supported notification platforms and only for consented, product-approved notification use cases.
- Enable App Check for supported production clients and services after validating platform providers. App Check supplements, but does not replace, Authentication or authorization.
- Add Analytics and Crashlytics only where supported, useful, and consistent with privacy and consent requirements.

Firebase Web configuration is client-visible configuration, not a secret. Never commit service-account keys, private credentials, or production secrets. Store privileged credentials in trusted server/CI secret management.

## Initial domain and access model

Use stable IDs and server timestamps. Treat these entities as an initial contract to refine with product owners, not as a finalized Firestore schema:

| Entity | Initial responsibility |
|---|---|
| User/profile | `users/{uid}` stores user-editable profile data; authorization is checked separately. |
| Event | `events/{eventId}` stores event metadata and publication state. |
| Registration | Event-scoped registration links a user to an event and its participation status. |
| Team | Team records and event membership represent team affiliation and roster access. |
| Match | Event-scoped match schedule and official result; clients cannot publish results. |
| Prediction | User/event/match-scoped prediction; writes are accepted only before the server-side lock time. |
| Points | Immutable award ledger plus a server-maintained summary; clients cannot award or alter points. |
| Attendance | Event-scoped attendance record written only after trusted validation. |
| Reward/redemption | Reward catalog and redemption records; redemption is transactional and idempotent. |

Model participant, spectator, volunteer, organizer, and admin access explicitly. Enforce global privileged roles through trusted role assignment; represent event-specific membership in event-scoped records. Firestore Security Rules must enforce least privilege for direct client reads and writes. Sensitive state transitions and derived totals go through authenticated Cloud Functions with authorization checks, input validation, and duplicate-request protection.

Storage paths should include an owning user or event identifier, for example `users/{uid}/...` and `events/{eventId}/...`; rules must validate the caller's ownership or event membership and allowed content constraints.

## Shared design, navigation, and quality

- Define design tokens for color, typography, spacing, and component states in a platform-neutral design specification; implement native components per platform.
- Keep the four eras' visual language distinct through tokens and content while preserving common accessibility, navigation, and interaction patterns.
- Keep client routing idiomatic to each platform, with the same product-level destinations and access checks.
- Put domain types and deterministic, non-authoritative validation in `shared/commonMain` only when Android/iOS sharing has clear value. Keep Firebase adapters in platform source sets and Web-specific contracts in TypeScript.
- Use Kotlin packages in lowercase, Kotlin/Swift/TypeScript types in `PascalCase`, members in `camelCase`, and explicit stable IDs for persisted entities. Use plural collection names and `camelCase` Firestore fields.
- Use short-lived `ticket-<issue>-<slug>` branches from `master`, submit changes as pull requests, and include relevant build/test results. Never commit secrets.
- Test domain logic with unit tests; test rules and Functions with the Emulator Suite; test client flows at integration/UI level. CI should run Android checks, iOS checks on macOS, Web checks, and backend/rules checks when those projects exist.

## Consequences and open decisions

- Android/iOS will not share UI. Design tokens and product behavior must be kept consistent across native implementations.
- The current `shared` Compose UI and Kotlin web target are not the target architecture. Migrating them requires implementation work and must be planned so the starter continues to build until replacements are ready.
- The team must ratify this ADR and decide Firebase project ownership/billing, enabled Auth providers, iOS Firebase integration, contract schema/tooling, data retention/privacy needs, and expected scale/cost before production configuration.
- No Firebase projects, provider settings, rules, credentials, product features, or production data flows are provisioned by this ADR.

## Follow-up implementation issues

- Android foundation: [#2](https://github.com/Khetan-Technologies-hub/URJA/issues/2)
- iOS foundation: [#3](https://github.com/Khetan-Technologies-hub/URJA/issues/3)
- Web migration: [#4](https://github.com/Khetan-Technologies-hub/URJA/issues/4)
- Firebase/backend foundation: [#5](https://github.com/Khetan-Technologies-hub/URJA/issues/5)
- Security Rules and access tests: [#6](https://github.com/Khetan-Technologies-hub/URJA/issues/6)
- CI build, test, and security checks: [#7](https://github.com/Khetan-Technologies-hub/URJA/issues/7)
