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

- `npx tsc --noEmit`: only the known `@storybook/react` module-resolution errors in Storybook stories; no Story_001 app errors observed.
- `npx tsc --noEmit -p cypress/tsconfig.json --moduleResolution node`: passed.
- `npx cypress run --spec "cypress/e2e/tour-completion.cy.ts" --config baseUrl=http://localhost:8082`: 5 passed in default Electron.
- `npx cypress run --browser chrome --spec "cypress/e2e/smoke.cy.ts" --config baseUrl=http://localhost:8082`: 3 passed at 375 x 667, 430 x 932, and 768 x 1024.
- `npm run cypress:run -- --config baseUrl=http://localhost:8082`: completed all three specs in default Electron. Overall: 10 passed, 3 failed; `login.cy.ts` had 2 passed and 3 failed, while smoke passed 3/3 and Story_001 passed 5/5.
- Exploratory Chrome 159 multi-spec runs aborted between specs with `* is not a valid URL`. This did not affect the default Electron full-suite run.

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

- Existing login validation E2E failure: open `/login`, click “Inloggen” with empty fields. Expected “Vul je e-mailadres en wachtwoord in.”; actual: no error appears in Chrome E2E. Probable file: `app/login.tsx`. This test was present before Story_001.
- Existing registration-link E2E failure in Electron: click “Nog geen account? Registreer”. Expected `/register`; actual: remains on `/login`. The same test passed in the earlier Chrome run, suggesting an Electron/React Native Web interaction issue. Probable test area: `cypress/e2e/login.cy.ts`.
- Existing login E2E failure: the default Electron run cannot type because Cypress reports the email input as disabled; in the earlier Chrome run typing worked, but the hard-coded `test@example.com` / `password123` account returned HTTP 400. The project context already records this placeholder-account limitation. Probable file: `cypress/e2e/login.cy.ts`.

### Manual platform checks and remaining risks

Open on physical iOS phone, iPad, and Android device/emulator: camera permission allow/refuse/permanent refusal; real QR scan and torch; offline/slow/network switch; background/return and full restart with saved progress; small/large/tablet screens and enlarged text; Android back and iOS swipe back; interrupt the visit save and retry. Device availability was not provided. Cypress checks were run in Chrome and Electron.

The component suite is not configured. Per the component-test setup rule, setup/config changes and component tests are blocked pending approval. Story_002 is still `ToDo`, so its user test is not scheduled.

No Story_001 acceptance criterion failed. Story_001 is `Done`; platform checks and component setup remain open but are not acceptance criteria.
