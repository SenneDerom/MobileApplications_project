# Test Results: Rondleiding voltooid

## Story_001: Finish the tour after the last visit

Date: 2026-12-25

### Commands and totals

| Kind | Passed | Failed | Blocked | Manual |
| --- | ---: | ---: | ---: | ---: |
| Cypress component | 0 | 0 | 1 (component setup needs approval) | 0 |
| E2E validation | 5 | 0 | 0 | 0 |
| E2E smoke | 3 | 0 | 0 | 0 |
| Platform | 0 | 0 | 0 | 8 open checks |

- `npx tsc --noEmit`: reports only the documented `@storybook/react` resolution errors in Storybook stories; no Story_001 app errors observed.
- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`: passed.
- `npx cypress run --spec "cypress/e2e/tour-completion.cy.ts"`: 5 passed in Electron.
- `npm run cypress:run`: 19 passed across all four E2E specs, including smoke at 375 x 667, 430 x 932, and 768 x 1024.
- `npx cypress run --component`: blocked because Cypress component testing is not configured; setup needs approval.
- `git diff --check`: passed.

### Acceptance criteria

| Criterion | Test | Result |
| --- | --- | --- |
| AC-001: Incomplete progress does not offer completion | `Story_001 AC-001` — stubbed 15/16 visited stops | Pass |
| AC-002: Saved final visit changes the action to “Rondleiding afronden” | `Story_001 AC-002` — stubbed 16/16 visited stops; delayed progress response | Pass |
| AC-003: Save failure keeps information readable, shows Dutch error and retry, and withholds completion until success | `Story_001 AC-003` — stubbed lost connection, retry, then 16/16 progress | Pass |
| Edge: Unknown stop still offers a route to scan the next code | `Story_001 edge: opens the scanner when the requested stop does not exist` | Pass |
| Edge: Stop load failure still offers a route to scan the next code | `Story_001 edge: opens the scanner when the stop cannot be loaded` | Pass |

All stop counts and saves above were stubbed in Cypress; these checks do not prove the live Supabase project works.

### Defects and existing failures

- None. A pre-existing stop-load test stub was narrowed to fail only the stop-information request, allowing its scanner progress request to succeed; the complete suite now passes.

### Manual platform checks and remaining risks

Open on physical iOS phone, iPad, and Android device/emulator: camera permission allow/refuse/permanent refusal; real QR scan and torch; offline/slow/network switch; background/return and full restart with saved progress; small/large/tablet screens and enlarged text; Android back and iOS swipe back; interrupt the visit save and retry. Device availability was not provided. Cypress checks were run in Chrome and Electron.

The component suite is not configured. Per the component-test setup rule, setup/config changes and component tests are blocked pending approval.

No Story_001 acceptance criterion failed. Story_001 is `Done`; platform checks and component setup remain open but are not acceptance criteria.

## Story_002: View the completed tour

Date: 2026-12-25

### Commands and totals

| Kind | Passed | Failed | Blocked | Manual |
| --- | ---: | ---: | ---: | ---: |
| Cypress component | 0 | 0 | 1 (component setup needs approval) | 0 |
| E2E validation | 6 | 0 | 0 | 0 |
| E2E smoke | 3 | 0 | 0 | 0 |
| Platform/user checks | 0 | 0 | 0 | 2 open story-specific checks |

- `npx tsc --noEmit`: reports only the documented `@storybook/react` module-resolution errors in Storybook stories; no Story_002 app errors observed.
- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`: passed.
- `npx cypress run --spec "cypress/e2e/tour-completed.cy.ts"`: 6 passed in Electron.
- `npm run cypress:run`: 19 passed across login, smoke, Story_002, and Story_001 E2E specs.
- `npx cypress run --component`: blocked because `cypress.config.js` has no component configuration. Per setup instructions, no config changes were made without approval.
- `git diff --check`: passed.

### Acceptance criteria

| Criterion | Test | Result |
| --- | --- | --- |
| AC-004: Completion page shows the ordered message and database-derived visited/total counts | `Story_002 AC-004, AC-005, AC-009` — stubbed 16/16 visits; checks red background, centered white check circle with red check, and ordered white title/count | Pass |
| AC-005: Completion page has no buttons, links, or footer navigation | `Story_002 AC-004, AC-005, AC-009` — stubbed 16/16 visits | Pass |
| AC-006: Unauthenticated visitors go to login; 15/16 visitors go to the tour overview | `Story_002 AC-006` — no session, then stubbed 15/16 visits | Pass |
| AC-007: Completed visitors can reread stops and cannot scan | `Story_002 AC-007` and `Story_002 AC-007, AC-008` — stubbed 16/16 visits; existing stop opened and scan controls absent | Pass |
| AC-008: Loading hides content/controls and progress errors offer retry | `Story_002 AC-007, AC-008` and `Story_002 AC-008` — delayed and failed/recovered stubbed progress requests | Pass |
| AC-009: Screen reader announces heading, completion status, and counts in order | Browser checks confirm heading role, ordered DOM content, and dynamic `aria-label`; physical screen-reader check remains open | Manual |

The 15/16 and 16/16 data, progress responses, and saved visit responses were stubbed. These tests do not prove the live Supabase project works.

### Defects

None.

### Manual checks and remaining risks

- Use a screen reader to verify the title, completion status, and count are announced in meaningful order.
- On available iOS and Android devices, check completed-tour deep links, stop rereading, scan blocking, and layout. Device models/OS versions and availability were not provided.
- Camera, native-platform, network interruption, background/restart, and screen-size checks remain open in the test plan.
- Cypress component tests remain blocked pending approval to configure component testing.

Story_002 remains `Developed` because AC-009 still needs manual screen-reader confirmation. All other acceptance criteria passed in browser tests using stubbed Supabase responses.
