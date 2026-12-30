# Project Context: Campus Connect

Every agent reads this file first. Update it when the scope, stack or conventions change.

## Business context

- Campus Connect is a mobile app for visitors of the UCLL open days: future students and their parents.
- Signs around the campus have QR codes. Scanning one shows information about that room.
- Visitors choose their own order. They can pause the tour and continue later.
- School project for the course Mobile Applications.
- See `IDEA.md` for the audience, personas, roadmap and competitors. Its roadmap and the one in `README.md` can lag behind the code: the code is the truth.

## Functional context

| Route | File | Login needed | Purpose |
| --- | --- | --- | --- |
| `/` | `app/index.tsx` | No | Welcome page. A logged-in visitor goes to `/explanation` |
| `/login` | `app/login.tsx` | No | Log in with email and password |
| `/register` | `app/register.tsx` | No | Create an account with full name, email and password |
| `/explanation` | `app/explanation.tsx` | No | How the tour works, in four steps |
| `/tour` | `app/(app)/tour.tsx` | Yes | All stops and the progress of the visitor |
| `/scan` | `app/(app)/scan.tsx` | Yes | Scan a QR code, or type the code by hand |
| `/room/[code]` | `app/(app)/room/[code].tsx` | Yes | Information about one stop. Opening it marks the stop as visited |
| `/account` | `app/(app)/account.tsx` | Yes | Settings: change the name, password and vibration, or delete the account and its progress. Opened from the name or the gear on `/tour` |
| `/tour-completed` | `app/(app)/tour-completed.tsx` | Yes | End of the tour, only when all stops are visited |

`app/(app)/details/[id].tsx` and `src/services/itemService.ts` are leftovers of the starter project.

Rules that already apply:

- There is no fixed tour order.
- Progress is saved per user.
- There is no mail service, so there is no email verification and no password reset by email.
- Some stops, such as the restaurant, have no location.

## Technical context

- Expo 52, React Native 0.76, React 18, TypeScript in strict mode
- Expo Router: file-based routes in `app/`
- Zustand for shared state: `src/state/`
- Supabase for login and data, reached only through `src/services/`
- Runs on Android, iOS and web. A push to `main` deploys the web version to GitHub Pages.

### Layers

| Folder | Responsibility |
| --- | --- |
| `app/` | Screens: state, navigation and composing components |
| `src/components/` | App components with their own styles |
| `src/components/primitives/` | Generic building blocks, each with a Storybook story |
| `src/services/` | All Supabase calls |
| `src/state/` | Zustand stores |
| `src/types/` | Shared types |
| `src/constants/colors.ts` | All colours |
| `src/lib/` | Supabase client, secure storage, vibration setting and iOS announcements |

### Data

- `steps`: `id`, `code`, `title`, `location`, `information`. `code` is the text in the QR code.
- `step_visits`: `user_id`, `step_id`. Row-level security limits each user to their own visits.
- `delete_own_account()`: database function that deletes the logged-in user. Their visits are deleted with it (cascade).
- The schema is managed in Supabase. This repository has no migrations.

## Conventions

- Styles go only in components, never in files under `app/`. Screens do not pass colours either: use a prop such as `variant` on `Button`.
- Reuse an existing component before making a new one.
- Take colours from `COLORS`.
- For text, use `Text` from `src/components/primitives/Text.tsx`, not the one from React Native. Its `weight` prop picks the Work Sans font, which `app/_layout.tsx` loads.
- Text that visitors see is in Dutch, in the "je" form. Code, comments and documentation are in English.
- Import with the `@/` alias for `src/`.
- Use `undefined` for a missing value, never `null`. Convert a `null` from Supabase in `src/services/`. Compare with `null` only where React Native, Expo or a storage API returns it.
- Handle loading, empty and error states. Show the visitor a clear Dutch message and never the raw error.
- Give interactive elements an `accessibilityRole` and an `accessibilityLabel`. Touch targets are at least 48 high.
- Text has a contrast of at least 4.5:1. On the red background, use only `COLORS.onPrimary`. For small red text on a light background, use `COLORS.primaryDark`.
- The layout must work with enlarged system text: use `minHeight` instead of `height` around text, and let a page scroll (`scrollable` on `PageContainer`). Use the limits in `src/constants/typography.ts` only for titles and text in a fixed space.
- Announce a new error with `accessibilityRole="alert"`, `accessibilityLiveRegion` and `useIosAnnouncement`.
- Give elements that a test needs a `testID`, in the form `login-button`. On web this becomes `data-testid`.
- Write a comment only when the reason is not clear from the code.

## Security

- Never read, print or commit `.env`.
- Only `EXPO_PUBLIC_` variables may be used in the app. Everything in the app is public, so the Supabase secret key must never be used there.
- Each new table needs row-level security.

## Verification

| Check | Command |
| --- | --- |
| Types of the app | `npx tsc --noEmit` |
| Types of the tests | `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node` |
| Web build | `npx expo export -p web` |
| End-to-end tests | `npm run web` in one terminal, then `npm run cypress:run` in another |

Known issues:

- `npx tsc --noEmit` reports `Cannot find module '@storybook/react'` in every `*.stories.tsx` file. Ignore exactly that error. Every other error counts.
- The login in `cypress/e2e/login.cy.ts` is stubbed. It does not prove that login works with the real Supabase project.
- The web pages are visible before React makes them interactive. In a Cypress test, wait for that before the first click or typing after `cy.visit`. See `waitUntilInteractive` in `cypress/e2e/login.cy.ts`.
- There are no unit or component tests. The Cypress end-to-end tests cover the behaviour.
- The camera cannot be tested in Cypress. Use the manual code input instead, and check the camera on a phone.
