# Test results: 003-settings

## Story_001: Change my name

Date: 2026-12-30

### Commands

- `npx tsc --noEmit` (only the known Storybook module-resolution errors)
- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`
- `npx cypress run --spec "cypress/e2e/settings.cy.ts"`
- `npm run cypress:run`

### Totals

| Kind | Passed | Failed | Blocked | Manual |
| --- | ---: | ---: | ---: | ---: |
| Cypress E2E for this story, including shared auth check | 7 | 0 | 0 | 0 |
| Cypress component | 0 | 0 | 0 | 0 |
| Platform / accessibility | 0 | 0 | 0 | 2 |

The settings spec passed 20/20 tests; the full E2E suite passed 52/52 across 7 specs.

### Acceptance criteria

| Acceptance criterion | Test | Result |
| --- | --- | --- |
| AC-001 | `settings.cy.ts` - title, email, and ordered sections | Pass (stubbed session) |
| AC-002 | `settings.cy.ts` - saved profile name fills the field | Pass (stubbed session) |
| AC-003 | `settings.cy.ts` - delayed profile save, disabled button, success announcement | Pass (stubbed Supabase) |
| AC-004 | `settings.cy.ts` - updated tour name before and after reload | Pass (stubbed Supabase and tour data) |
| AC-005 | `settings.cy.ts` - empty/spaces-only validation and no update request | Pass |
| AC-006 | `settings.cy.ts` - update error, retained input, unchanged tour name | Pass (stubbed Supabase) |
| AC-007 | Physical screen-reader announcement of success and error | Manual |
| AC-008 | Enlarged text and keyboard usability while editing | Manual |
| AC-009 | `settings.cy.ts` - unauthenticated redirect (shared auth test) | Pass |

### Defects

No unresolved app defects. Four assertions in the first targeted run failed because status/validation messages were below the viewport. The tests now scroll those messages into view; the rerun passed.

### Manual checks still open

- Verify message announcements with a physical screen reader.
- Edit the name with enlarged system text and the keyboard open on supported phones/tablets.

### Remaining risks

- Stubbed profile updates do not prove profile persistence against the real Supabase project.
- Native keyboard, text scaling, and screen-reader behavior remain unverified.
- Component tests were not run, per the user's E2E-only instruction.
- All stories remain `Developed`; manual acceptance checks are still open.

## Story_002: Change my password

Date: 2026-12-30

### Commands

- `npx tsc --noEmit` (only the known Storybook module-resolution errors)
- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`
- `npx cypress run --spec "cypress/e2e/settings.cy.ts"`
- `npm run cypress:run`

### Totals

| Kind | Passed | Failed | Blocked | Manual |
| --- | ---: | ---: | ---: | ---: |
| Cypress E2E for this story, including shared auth check | 9 | 0 | 0 | 0 |
| Cypress component | 0 | 0 | 0 | 0 |
| Platform / accessibility | 0 | 0 | 0 | 3 |

The settings spec passed 20/20 tests; the full E2E suite passed 52/52 across 7 specs.

### Acceptance criteria

| Acceptance criterion | Test | Result |
| --- | --- | --- |
| AC-010 | `settings.cy.ts` - current and new password fields | Pass (stubbed session) |
| AC-011 | `settings.cy.ts` - loading, update, cleared fields, success, remains logged in | Pass (stubbed Supabase) |
| AC-012 | `settings.cy.ts` - incorrect current password | Pass (stubbed Supabase) |
| AC-013 | `settings.cy.ts` - short password validation and no requests | Pass |
| AC-014 | `settings.cy.ts` - matching password validation and no requests | Pass |
| AC-015 | `settings.cy.ts` - lost verification connection shows exactly the generic Dutch error, not the wrong-password message; failed update shows its exact error and old password logs in through the screen | Pass (stubbed Supabase) |
| AC-016 | `settings.cy.ts` - logout, old-password rejection, new-password login through the login screen | Pass (stubbed auth through app screens; real Supabase not proven) |
| AC-017 | Physical screen-reader announcement of success and error | Manual |
| AC-018 | Enlarged text and keyboard usability while editing | Manual |
| AC-019 | `settings.cy.ts` - unauthenticated redirect (shared auth test) | Pass |

### Defects

No unresolved app defects. The login flow now uses the app's logout control and login screen; it does not call the test stub directly with `fetch`.

### Manual checks still open

- Verify password messages with a physical screen reader.
- Check password entry with enlarged system text and the keyboard on supported phones/tablets.
- Verify new-password login and old-password rejection against a configured test account on the real Supabase project.

### Remaining risks

- All password verification and update responses were stubbed; this does not prove real Supabase behavior.
- Native keyboard, text scaling, and screen-reader behavior remain unverified.
- Component tests were not run, per the user's E2E-only instruction.
- Story status remains `Developed` while manual checks are open.

## Story_003: Vibrate on scan

Date: 2026-12-30

### Commands

- `npx tsc --noEmit` (only the known Storybook module-resolution errors)
- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`
- `npx cypress run --spec "cypress/e2e/settings.cy.ts"`
- `npm run cypress:run`

### Totals

| Kind | Passed | Failed | Blocked | Manual |
| --- | ---: | ---: | ---: | ---: |
| Cypress E2E for this story, including shared auth check | 6 | 0 | 0 | 0 |
| Cypress component | 0 | 0 | 0 | 0 |
| Platform / accessibility | 0 | 0 | 0 | 5 |

The settings spec passed 20/20 tests; the full E2E suite passed 52/52 across 7 specs.

### Acceptance criteria

| Acceptance criterion | Test | Result |
| --- | --- | --- |
| AC-020 | `settings.cy.ts` - default switch state with no saved choice | Pass (browser storage) |
| AC-021 | `settings.cy.ts` - both switch states saved locally and retained after reload | Pass (browser storage) |
| AC-022 | `settings.cy.ts` - state retained through app logout and screen-based login | Pass (stubbed auth; actual app screens) |
| AC-023 | Valid camera scan vibrates briefly on a device | Manual |
| AC-024 | `settings.cy.ts` verifies a manually entered valid code does not vibrate; unknown camera scan | Manual for camera case |
| AC-025 | Valid camera scan continues in a browser without vibration support | Manual |
| AC-026 | `settings.cy.ts` - accessible switch label and checked state | Pass (browser semantics) |
| AC-027 | Usability with enlarged system text | Manual |
| AC-028 | `settings.cy.ts` - unauthenticated redirect (shared auth test) | Pass |

### Defects

No app defects were found in the exercised browser flows. No test claims to scan a camera code.

### Manual checks still open

- On a physical device, confirm a valid camera scan vibrates briefly when enabled and does not vibrate when disabled.
- Confirm an unknown camera code does not vibrate.
- Check a valid camera scan in a browser without vibration support.
- Verify the switch with a physical screen reader and enlarged system text.

### Remaining risks

- Camera scanning and device vibration are not exercised by Cypress; AC-023 and AC-025 remain Manual, and the unknown-camera portion of AC-024 remains Manual.
- Cypress verifies browser local storage, not native secure storage or native restart behavior.
- Component tests were not run, per the user's E2E-only instruction.
- Story status remains `Developed` while manual checks are open.

## Suite-wide checks

- Settings spec: 20 passed, 0 failed.
- Full E2E suite: 52 passed, 0 failed across 7 specs.
- Cypress TypeScript check passed.
- App TypeScript check reports only the known `@storybook/react` module-resolution errors in `*.stories.tsx`.
- The initial settings run had four off-screen-message assertions fail; those test assertions were corrected to scroll into view. Both the targeted rerun and final full suite passed.
