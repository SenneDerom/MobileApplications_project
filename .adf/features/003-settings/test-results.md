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
