# Test results: 003-settings

## Story_002: Change my password

Date: 2026-12-30

### Commands

- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`
- `npx cypress run --spec "cypress/e2e/settings.cy.ts"`
- `npm run cypress:run`

### Totals

| Kind | Passed | Failed | Blocked | Manual |
| --- | ---: | ---: | ---: | ---: |
| Cypress E2E | 40 | 0 | 0 | 0 |
| Cypress component | 0 | 0 | 0 | 0 |
| Platform / accessibility | 0 | 0 | 0 | 2 |

The full Cypress suite passed 40 tests across 7 specs after correcting the off-screen smoke and account-deletion assertions.

### Acceptance criteria

| Acceptance criterion | Test | Result |
| --- | --- | --- |
| AC-010 | `settings.cy.ts` - password fields and section order | Pass |
| AC-011 | `settings.cy.ts` - loading, successful update, cleared fields, success message | Pass (stubbed Supabase) |
| AC-012 | `settings.cy.ts` - incorrect current password | Pass (stubbed Supabase) |
| AC-013 | `settings.cy.ts` - short password, no network requests | Pass |
| AC-014 | `settings.cy.ts` - matching password, no network requests | Pass |
| AC-015 | `settings.cy.ts` - update failure Dutch message | Pass (stubbed Supabase) |
| AC-016 | `settings.cy.ts` - remains logged in and stubbed new/old password login behavior | Pass (stubbed auth only; real Supabase not proven) |
| AC-017 | `settings.cy.ts` - assertive live-region semantics plus browser role checks | Manual for physical screen-reader confirmation |
| AC-018 | Settings screen layout and software-keyboard behavior | Manual |
| AC-019 | `settings.cy.ts` - unauthenticated redirect | Pass |

### Defects

No app defects were found for Story_002.

Two test defects were corrected before the final suite:

1. Password and account controls below the scroll viewport were asserted as visible without scrolling.
   - Expected: The tests scroll to the control before checking it.
   - Actual: Cypress reported the clipped control as not visible.
   - Probable file: `cypress/e2e/settings.cy.ts`, `cypress/e2e/smoke.cy.ts`, `cypress/e2e/delete-account.cy.ts`

2. The old-password login scenario used `/login` while the app remained authenticated.
   - Expected: Stubbed auth accepts the new password and rejects the old password.
   - Actual: The authenticated layout redirected before the login form opened.
   - Probable file: `cypress/e2e/settings.cy.ts`

### Manual checks still open

- Confirm success and error password messages with a physical screen reader.
- Use enlarged system text and the software keyboard on a small phone, large phone, tablet, iOS and Android.
- Confirm login with the real new password and rejection of the real old password on configured test accounts.
- Record available devices and perform the platform checks in `.adf/test-plan.md`.

### Remaining risks

- Stubbed Supabase auth does not prove that Supabase password verification or update works in the real project.
- Cypress only verifies browser behavior; native text scaling and keyboard coverage remain unverified.
- Component tests are not set up, so no component test ran.

The app type check reported only the known `@storybook/react` module-resolution errors in Storybook files.

## Story_003: Vibrate on scan

Date: 2026-12-30

### Commands

- `npx tsc --noEmit`
- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`
- `npx cypress run --spec "cypress/e2e/settings.cy.ts"`
- `npm run cypress:run`

### Totals

| Kind | Passed | Failed | Blocked | Manual |
| --- | ---: | ---: | ---: | ---: |
| Cypress E2E | 38 | 6 | 0 | 0 |
| Cypress component | 0 | 0 | 0 | 0 |
| Platform / accessibility | 0 | 0 | 0 | 9 |

The settings story run had 9 passing and 3 failing tests. The full suite had 38 passing and 6 failing tests: the 3 settings failures and 3 smoke failures are for the missing vibration switch.

### Acceptance criteria

| Acceptance criterion | Test | Result |
| --- | --- | --- |
| AC-020 | `settings.cy.ts` - default on state | Fail |
| AC-021 | `settings.cy.ts` - selected state and device storage | Fail |
| AC-022 | `settings.cy.ts` - state after reload/logout | Fail |
| AC-023 | `settings.cy.ts` - valid camera stop vibrates | Manual |
| AC-024 | `settings.cy.ts` - unknown/manual codes do not vibrate | Manual |
| AC-025 | `settings.cy.ts` - browser without support scans normally | Pass (browser behavior stubbed) |
| AC-026 | `settings.cy.ts` - switch label and state | Fail |
| AC-027 | `settings.cy.ts` and smoke - switch in enlarged/text layouts | Fail |
| AC-028 | `settings.cy.ts` - unauthenticated redirect | Pass |

### Defects

1. The App settings section has no vibration switch.
   - Steps: Log in, open `/account`, scroll to “App”.
   - Expected: “Trillen bij scannen” is visible as an accessible switch; it defaults on and persists its choice.
   - Actual: The switch and `data-testid="vibration-switch"` do not exist.
   - Probable file: `app/(app)/account.tsx`

2. The camera does not read or persist the vibration setting or call vibration after a valid stop match.
   - Steps: Open `/scan`, scan or stub a valid stop QR code.
   - Expected: A brief vibration occurs only for a valid camera match when enabled.
   - Actual: No vibration setting or vibration call exists.
   - Probable file: `app/(app)/scan.tsx`

3. Device vibration support and persistence are not implemented.
   - Steps: Change the setting, reload/logout, or use a browser/device without vibration support.
   - Expected: Device-local state persists and unsupported platforms scan normally.
   - Actual: No implementation or storage key exists.
   - Probable file: `app/(app)/account.tsx`, `app/(app)/scan.tsx`

### Manual checks still open

- Confirm AC-023 and AC-024 on a real iPhone or Android device.
- Confirm the switch label and on/off state with a physical screen reader.
- Confirm AC-027 with enlarged system text on small phone, large phone and tablet.
- Confirm logout/restart persistence on real devices.

### Remaining risks

- Cypress verifies browser behavior only; camera and native vibration remain unverified.
- Component tests are not set up in this repository.
- A browser fallback test passed at the settings level, but the native implementation still needs a real platform check.
