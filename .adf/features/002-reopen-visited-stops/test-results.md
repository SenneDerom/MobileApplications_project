# Test Results: Bezochte stops opnieuw bekijken

## Story_001: Reopen a visited stop during the tour

Date: 2026-12-29

### Commands and totals

| Kind | Passed | Failed | Blocked | Manual |
| --- | ---: | ---: | ---: | ---: |
| Cypress component | 0 | 0 | 1 (component setup is not configured) | 0 |
| E2E validation | 7 | 0 | 0 | 0 |
| E2E smoke | 3 | 0 | 0 | 0 |
| Platform | 0 | 0 | 0 | 10 open checks |

- `npx tsc --noEmit`: reports only the documented `@storybook/react` resolution errors in Storybook stories; no changed application errors were reported.
- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`: passed.
- `npx cypress run --spec "cypress/e2e/reopen-visited-stops.cy.ts"`: 7 passed in Electron.
- `npm run cypress:run`: 32 passed across all 6 E2E specs, including smoke at 375 x 667, 430 x 932, and 768 x 1024.
- Cypress component tests were not run because component testing is not configured.

### Acceptance criteria

| Criterion | Test | Result |
| --- | --- | --- |
| AC-001: A visited stop is openable during incomplete tour progress | `Story_001 AC-001, AC-004` — stubbed 3/16 visited stops | Pass |
| AC-002: Visited cards show an arrow and button accessibility label | `Story_001 AC-002` — stubbed 3/16 visited stops | Pass |
| AC-003: Unvisited cards stay inactive and save no visit | `Story_001 AC-003` — stubbed 3/16 visited stops; asserts zero `step_visits` POST requests | Pass |
| AC-004: Reopening preserves the visited count and incomplete-tour scan action | `Story_001 AC-001, AC-004` — stubbed 3/16 visited stops | Pass |
| AC-005: A newly scanned stop becomes openable | `Story_001 AC-005` — stubbed progress changes from 2/16 to 3/16 | Pass |
| AC-006: No visited stops means no openable stops or arrows | `Story_001 AC-006` — stubbed 0/16 visited stops | Pass |
| AC-007: Every stop remains openable after completion | `Story_001 AC-007` — stubbed 16/16 visited stops | Pass |
| AC-008: Loading and load failure hide stop actions and keep the Dutch retry error | `Story_001 AC-008` — stubbed delayed, failed, and recovered progress responses | Pass |

All stop counts, visits, account sessions, and Supabase responses above were stubbed in Cypress. These checks do not prove the live Supabase project or real account deletion works.

### Defects

None.

### Manual platform checks and remaining risks

- Verify the visited-stop reopening, stop count, back navigation, and `/account` page on a physical iOS phone, iPad, and Android device or emulator.
- Verify camera permission, real QR scanning and torch, network loss and recovery, background/restart, enlarged system text, Android back and iOS swipe back.
- Component tests remain unavailable because component testing is not configured.
- Browser validation of accessibility semantics does not replace a physical screen-reader check.

Story_001 is `Done`: all browser acceptance criteria passed. Open platform checks are listed in the test plan and do not block the story status.
