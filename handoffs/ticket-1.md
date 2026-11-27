# Ticket: #1 — [PROJECT] Define cross-platform architecture (Android, iOS & Web) with Firebase

## Summary

Added a proposed architecture decision record describing native Android/iOS UI, a planned Next.js web app, bounded Kotlin Multiplatform domain sharing, and Firebase service/security responsibilities. Documented the current starter structure and setup commands in the README, explicitly distinguishing existing Kotlin/Compose web targets from the proposed web architecture. Added six scoped follow-up GitHub issues for Android, iOS, Web, Firebase/backend, Security Rules, and CI. The ADR is marked proposed because platform support, ownership, cost, and several integration decisions still require team ratification.

## Files changed

**Architecture**
- `docs/architecture/ADR-0001-cross-platform-and-firebase.md` — records the current state, proposed client boundaries, target structure, Firebase environments and services, domain/access model, security responsibilities, quality practices, open decisions, and follow-up issues.

**Project documentation**
- `README.md` — describes the current starter versus proposed architecture and gives current build/test commands and contribution basics.

**Handoff**
- `handoffs/ticket-1.md` — summarizes the implementation and acceptance status.

## How to test

1. From the repository root, run `git diff --check`.
2. Review `README.md` and `docs/architecture/ADR-0001-cross-platform-and-firebase.md`; confirm the README links to the ADR and clearly distinguishes current commands from planned projects.
3. Run `gh issue list --state all --limit 20 --json number,title` and confirm follow-up issues #2–#7 are present.
4. No application builds or automated tests were run; this change adds documentation only and does not alter application code.

## Acceptance criteria

- [x] The repository contains an architecture decision record for Android, iOS, Web, and Firebase. **Met:** documented as a proposal pending team ratification.
- [x] The decision clearly explains shared versus platform-specific code. **Met:** native platform UI, bounded KMP domain sharing, and platform-specific adapters are described.
- [ ] The initial folder/module structure is agreed and documented. **Not met:** a target structure is documented, but it remains subject to team ratification.
- [x] Firebase project/environment strategy is documented. **Met:** separate development, staging, and production projects plus emulator use and access separation are described.
- [x] Authentication, Firestore, Storage, Functions, Messaging, and security responsibilities are documented. **Met:** service responsibilities and trust boundaries are included.
- [x] Core domain entities and access roles are documented. **Met:** initial entities and the participant, spectator, volunteer, organizer, and admin roles are covered.
- [ ] Each client has documented local setup and build/test instructions. **Not met:** the README documents the current starter only; Next.js-specific setup and complete target-client instructions must follow implementation.
- [ ] Follow-up implementation issues can be created for each client, Firebase services, security rules, and CI/CD without architectural ambiguity. **Not met:** issues #2–#7 were created, but the ADR still requires ratification and resolution of listed integration decisions.

## Deviations / decisions

- The ADR is explicitly **Proposed**, not accepted, because the ticket calls the technologies proposed defaults and requires validation of platform support, operational needs, cost, and team experience.
- Firebase projects/services, app migrations, product features, and production data flows were not implemented; these are documented as follow-up work and the ticket excludes implementing all Firebase services.
- The target structure proposes `web/` for Next.js while preserving the existing `webApp/` Kotlin/Compose module until migration is implemented and verified.

## Open questions / follow-ups

- Ratify or revise the proposed ADR and target module boundaries.
- Confirm Firebase project ownership/billing, Authentication providers, iOS Firebase adapter, data-contract/schema tooling, data retention/privacy needs, and expected scale/cost.
- Complete client-specific local setup/build/test instructions as the target apps are implemented.
- Follow-up issues: Android #2, iOS #3, Web #4, Firebase/backend #5, Security Rules #6, and CI #7.
