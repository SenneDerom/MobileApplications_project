# Test Plan: Campus Connect

The bundle of validation criteria for all features. Results are in
`.adf/features/{feature-id}/test-results.md`.

## 1. Validation criteria

### 003-settings: Instellingen

#### Story_001: Change my name

- Criterion: 003-settings, Story_001 AC-001
- Start: Logged in, on `/account`.
1. Wait until the settings screen has loaded.
2. Inspect the title, logged-in email and section headings.
3. Expected: The title is “Instellingen”, “Ingelogd als {email}” remains visible, and the sections appear in this order: “Profiel”, “Wachtwoord wijzigen”, “App”, “Account verwijderen”.

Checked by: `settings.cy.ts` (stubbed authenticated session)

- Criterion: 003-settings, Story_001 AC-002
- Start: Logged in, with a saved full name in the profile.
1. Open `/account` and inspect the “Profiel” section.
2. Expected: “Volledige naam” is filled with the saved name.

Checked by: `settings.cy.ts` (stubbed authenticated session)

- Criterion: 003-settings, Story_001 AC-003
- Start: Logged in, on `/account`.
1. Enter a non-empty full name and press “Opslaan”.
2. Inspect the button while the stubbed profile update is in progress.
3. Expected: The button shows a busy/loading state and cannot be pressed again; after success “Je naam is gewijzigd.” appears.

Checked by: `settings.cy.ts` (stubbed Supabase profile update)

- Criterion: 003-settings, Story_001 AC-004
- Start: Logged in, after saving a new name.
1. Open `/tour` without logging in again, reload or otherwise simulate a restart, and return to `/tour`.
2. Expected: The new name is shown on the tour after the update and after session restoration.

Checked by: `settings.cy.ts` (stubbed auth and tour data)

- Criterion: 003-settings, Story_001 AC-005
- Start: Logged in, on `/account`.
1. Clear the name field and press “Opslaan”.
2. Fill the field with only spaces and press “Opslaan”.
3. Expected: “Vul je volledige naam in.” appears for both cases and no profile update is attempted.

Checked by: `settings.cy.ts` (stubbed authenticated session)

- Criterion: 003-settings, Story_001 AC-006
- Start: Logged in, with a saved name, then enter a different name and stub profile-update failure.
1. Press “Opslaan” and wait until the request fails.
2. Expected: A Dutch error appears, the typed name remains visible, and the previously saved name remains unchanged.

Checked by: `settings.cy.ts` (stubbed failed Supabase auth update)

- Criterion: 003-settings, Story_001 AC-007
- Start: Logged in, on `/account`.
1. Cause a validation or update error and then cause a successful update.
2. Inspect the success/error message semantics.
3. Expected: The `StatusMessage` announces each message to a screen reader.

Checked by: Manual screen-reader check; no automated announcement test currently exists

- Criterion: 003-settings, Story_001 AC-008
- Start: Logged in, on `/account` with enlarged system text or the software keyboard open.
1. Focus and edit “Volledige naam”.
2. Expected: The page remains scrollable and usable, and the keyboard does not cover the field in use.

Checked by: Manual platform check; `smoke.cy.ts` covers page visibility at three viewport sizes but not keyboard or enlarged system text

- Criterion: 003-settings, Story_001 AC-009
- Start: Logged out.
1. Open `/account`.
2. Expected: The visitor is redirected to `/login`.

Checked by: `settings.cy.ts`

#### Navigation: find and leave the settings

- Criterion: 003-settings, navigation (no acceptance criterion in `feature.md`)
- Start: Logged in, on `/tour`.
1. Inspect the bar at the top, then press the name or the gear icon next to it.
2. Press the back button on the settings page.
3. Expected: The bar shows the name and a gear icon. “Instellingen” opens with a back button, and no tab is marked in the footer. The back button returns to `/tour`.

Checked by: `settings.cy.ts` (opening the settings and going back); the gear icon and the unmarked footer tabs are Manual

#### Story_002: Change my password

- Criterion: 003-settings, Story_002 AC-010
- Start: Logged in, on `/account`.
1. Open the “Wachtwoord wijzigen” section.
2. Expected: The section contains “Huidig wachtwoord” and “Nieuw wachtwoord” fields.

Checked by: `settings.cy.ts` (stubbed authenticated session)

- Criterion: 003-settings, Story_002 AC-011
- Start: Logged in, on `/account`.
1. Enter the correct current password and a different new password of at least 8 characters.
2. Press “Wachtwoord wijzigen” and inspect the button while the stubbed verification and update are in progress.
3. Expected: The button shows a busy/loading state and cannot be pressed again; after success both fields are empty and “Je wachtwoord is gewijzigd.” appears.

Checked by: `settings.cy.ts` (stubbed Supabase verification and update)

- Criterion: 003-settings, Story_002 AC-012
- Start: Logged in, on `/account`.
1. Enter an incorrect current password and a valid new password.
2. Press “Wachtwoord wijzigen”.
3. Expected: “Je huidige wachtwoord is fout.” appears and no password update request is sent.

Checked by: `settings.cy.ts` (stubbed failed Supabase verification)

- Criterion: 003-settings, Story_002 AC-013
- Start: Logged in, on `/account`.
1. Enter a new password shorter than 8 characters.
2. Press “Wachtwoord wijzigen”.
3. Expected: “Je wachtwoord moet minstens 8 tekens lang zijn.” appears and no verification or update request is sent.

Checked by: `settings.cy.ts` (stubbed authenticated session)

- Criterion: 003-settings, Story_002 AC-014
- Start: Logged in, on `/account`.
1. Enter the same value in “Huidig wachtwoord” and “Nieuw wachtwoord”.
2. Press “Wachtwoord wijzigen”.
3. Expected: “Kies een ander wachtwoord dan je huidige.” appears and no verification or update request is sent.

Checked by: `settings.cy.ts` (stubbed authenticated session)

- Criterion: 003-settings, Story_002 AC-015
- Start: Logged in, on `/account`.
1. Stub successful current-password verification and a failed password update.
2. Press “Wachtwoord wijzigen” and wait for the failed update.
3. Expected: A Dutch error appears and the old password remains working in the stubbed login.

Checked by: `settings.cy.ts` (stubbed lost verification connection and exact Dutch error; a separate update failure checks the old password through the login screen)

- Criterion: 003-settings, Story_002 AC-016
- Start: Stubbed session with a known old password.
1. Change the password successfully.
2. Use the tour's logout control, then try the old password and the new password through the login screen.
3. Expected: The visitor remains logged in after the change; the stub accepts the new password and rejects the old password.

Checked by: `settings.cy.ts` (stubbed Supabase responses through the logout control and login screen; not real Supabase)

- Criterion: 003-settings, Story_002 AC-017
- Start: Logged in, on `/account`.
1. Cause a password validation or update error, then cause a successful password change.
2. Inspect the success/error message semantics.
3. Expected: The `StatusMessage` announces each message with assertive live-region semantics.

Checked by: Manual screen-reader check; no automated announcement test currently exists

- Criterion: 003-settings, Story_002 AC-018
- Start: Logged in, on `/account` with enlarged system text or the software keyboard open.
1. Focus and edit both password fields.
2. Expected: The page remains scrollable and usable, and the keyboard does not cover the field in use.

Checked by: Manual platform check; `smoke.cy.ts` covers page visibility at three viewport sizes but not keyboard or enlarged system text

- Criterion: 003-settings, Story_002 AC-019
- Start: Logged out.
1. Open `/account`.
2. Expected: The visitor is redirected to `/login`.

Checked by: `settings.cy.ts`

#### Story_003: Vibrate on scan

- Criterion: 003-settings, Story_003 AC-020
- Start: Logged in, with no saved vibration choice on the device.
1. Open `/account` and inspect the “App” section.
2. Expected: The “Trillen bij scannen” switch is on.

Checked by: `settings.cy.ts` (stubbed authenticated session)

- Criterion: 003-settings, Story_003 AC-021
- Start: Logged in, on `/account`.
1. Turn the “Trillen bij scannen” switch off and on.
2. Reload the settings page.
3. Expected: Each selected state is visible and the choice is stored on the device.

Checked by: `settings.cy.ts` (browser localStorage, used by the web device-storage adapter)

- Criterion: 003-settings, Story_003 AC-022
- Start: Logged in, with a changed vibration choice.
1. Use the tour's logout control, log in again through `/login`, and return to `/account`.
2. Expected: The selected switch state remains the same.

Checked by: `settings.cy.ts` (stubbed logout and login through the screens; device-local preference persists)

- Criterion: 003-settings, Story_003 AC-023
- Start: Vibration is on and the camera is showing a valid stop code.
1. Scan a valid stop code with the camera on a physical device.
2. Expected: The device vibrates briefly once.

Checked by: Manual camera/platform check; Cypress cannot exercise the camera or device vibration

- Criterion: 003-settings, Story_003 AC-024
- Start: Vibration is on.
1. Enter a valid code by hand in the app; then scan an unknown code with the camera on a physical device.
2. Expected: Neither action causes vibration.

Checked by: `settings.cy.ts` verifies a manually typed valid code does not vibrate; unknown camera code is Manual

- Criterion: 003-settings, Story_003 AC-025
- Start: The browser does not provide vibration support.
1. Use a browser without vibration support and scan a valid stop with the camera.
2. Expected: Scanning continues and no error is shown.

Checked by: Manual browser/camera check; the E2E tests do not drive camera scans

- Criterion: 003-settings, Story_003 AC-026
- Start: Screen reader is active and `/account` is open.
1. Focus the “Trillen bij scannen” switch.
2. Expected: Assistive technology announces the label and on/off state.

Checked by: `settings.cy.ts` for browser accessibility semantics; physical screen-reader confirmation is Manual

- Criterion: 003-settings, Story_003 AC-027
- Start: Logged in, on `/account` with enlarged system text.
1. Inspect the “App” section.
2. Expected: The label and switch remain usable and visible.

Checked by: Manual enlarged-system-text check; `smoke.cy.ts` checks page visibility at standard viewport sizes only

- Criterion: 003-settings, Story_003 AC-028
- Start: Logged out.
1. Open `/account`.
2. Expected: The visitor is redirected to `/login`.

Checked by: `settings.cy.ts`

### 002-reopen-visited-stops: Bezochte stops opnieuw bekijken

#### Story_001: Reopen a visited stop during the tour

- Criterion: 002-reopen-visited-stops, Story_001 AC-001
- Start: Logged in, on the tour overview with 3 of 16 stops visited.
1. Open the overview and wait until 3 of 16 visits and the stop cards are visible.
2. Press a visited stop.
3. Expected: The existing room page opens, regardless of the progress of the other stops.

Checked by: `reopen-visited-stops.cy.ts` (stubbed Supabase data, 3/16 visited)

- Criterion: 002-reopen-visited-stops, Story_001 AC-002
- Start: Logged in, on the tour overview with a saved visit for one stop.
1. Inspect that stop card's visible arrow and accessibility properties.
2. Expected: A right-pointing arrow is visible and assistive technology announces it as a button with the stop number, title, location when present, and "bezocht".

Checked by: `reopen-visited-stops.cy.ts` (stubbed Supabase data)

- Criterion: 002-reopen-visited-stops, Story_001 AC-003
- Start: Logged in, on the tour overview with an unvisited stop.
1. Inspect the card and press it.
2. Expected: It has no right-pointing arrow and no button role or button label, the overview stays open, and no visit is saved.
3. Confirm that no POST request to `step_visits` is sent.

Checked by: `reopen-visited-stops.cy.ts` (stubbed Supabase data)

- Criterion: 002-reopen-visited-stops, Story_001 AC-004
- Start: Logged in, with 3 of 16 stops visited, after reopening a visited stop.
1. Return with the room back button.
2. Expected: The overview still shows 3/16 stops visited and reopening the stop does not remove the "Scan volgende QR-code" action.

Checked by: `reopen-visited-stops.cy.ts` (stubbed Supabase data)

- Criterion: 002-reopen-visited-stops, Story_001 AC-005
- Start: Logged in, with a stop not yet visited.
1. Scan that stop and return to the tour overview.
2. Expected: The newly saved visit makes that stop openable and an arrow appears on its card.

Checked by: `reopen-visited-stops.cy.ts` (stubbed Supabase data and saved visit)

- Criterion: 002-reopen-visited-stops, Story_001 AC-006
- Start: Logged in, with no stops visited.
1. Inspect and press the stop cards.
2. Expected: No stop can be opened and no right-pointing arrow is shown.

Checked by: `reopen-visited-stops.cy.ts` (stubbed Supabase data, 0/16 visited)

- Criterion: 002-reopen-visited-stops, Story_001 AC-007
- Start: Logged in, with all 16 stops visited.
1. Open the tour overview and inspect every stop.
2. Expected: Every stop remains openable and has a right-pointing arrow.

Checked by: `reopen-visited-stops.cy.ts` (stubbed Supabase data, 16/16 visited)

- Criterion: 002-reopen-visited-stops, Story_001 AC-008
- Start: Logged in, opening the tour overview while progress is loading or after a load failure.
1. Delay or fail the progress request.
2. Expected: No stop-opening action is available while loading or after failure; after failure the existing Dutch retryable error remains.

Checked by: `reopen-visited-stops.cy.ts` (stubbed delayed, failed, and recovered Supabase responses)

### 001-tour-completion: Rondleiding voltooid

#### Story_001: Finish the tour after the last visit

- Criterion: 001-tour-completion, Story_001 AC-001
- Start: Logged in, on the room page for an already visited stop; 15 of 16 stops are confirmed visited.

1. Wait until the opened stop and saved progress have loaded.
2. Check the room information and the available action.
3. Expected: The stop information remains visible and the action says “Scan volgende QR-code”; “Rondleiding afronden” is not available.

Checked by: `tour-completion.cy.ts` (stubbed Supabase data, 15/16 visited)

- Criterion: 001-tour-completion, Story_001 AC-002
- Start: Logged in, on the room page for the last unvisited stop; its visit save succeeds and the database confirms 16/16 stops visited.

1. Wait until the stop information is visible and progress saving has finished.
2. Check the available action.
3. Expected: The action says “Rondleiding afronden” and “Scan volgende QR-code” is not available.

Checked by: `tour-completion.cy.ts` (stubbed Supabase data, 16/16 visited)

- Criterion: 001-tour-completion, Story_001 AC-003
- Start: Logged in, on a stop page where saving the visit initially returns an error.

1. Check that the stop information remains readable after the failed save.
2. Check the Dutch error and choose “Opnieuw proberen”.
3. Expected: No completion action is available while the save fails; after retry succeeds and the database confirms all 16 visits, “Rondleiding afronden” becomes available.

Checked by: `tour-completion.cy.ts` (stubbed Supabase responses)

- Criterion: 001-tour-completion, Story_001 edge case — unavailable stop
- Start: Logged in, on the room route for an unknown stop code or a stop whose data request fails.

1. Check the not-found or load-error message.
2. Choose “Scan volgende QR-code”.
3. Expected: The app opens the QR-code screen and offers “Code manueel invoeren”.

Checked by: `tour-completion.cy.ts` (stubbed Supabase responses)

### 001-tour-completion Story_002: View the completed tour

- Criterion: 001-tour-completion, Story_002 AC-004
- Start: Logged in, with all 16 of 16 stops confirmed visited.

1. Open `/tour-completed`.
2. Wait for saved progress to load.
3. Expected: A centred red page shows a white circle with a red check mark, “Proficiat, rondleiding voltooid!”, and “16/16 stops bezocht” in that order.

Checked by: `tour-completed.cy.ts` (stubbed Supabase data, 16/16 visited)

- Criterion: 001-tour-completion, Story_002 AC-005
- Start: Logged in, with all 16 stops visited, on `/tour-completed`.

1. Inspect the available page controls.
2. Expected: The page has no buttons, links, or footer navigation.

Checked by: `tour-completed.cy.ts` (stubbed Supabase data, 16/16 visited)

- Criterion: 001-tour-completion, Story_002 AC-006
- Start: Either logged out, or logged in with 15 of 16 stops visited.

1. Open `/tour-completed`.
2. Expected: A logged-out visitor is redirected to `/login`; a visitor with 15/16 visits is redirected to `/tour`, sees the 15/16 progress, and never sees the completion message.

Checked by: `tour-completed.cy.ts` (stubbed session and Supabase data, 15/16 visited)

- Criterion: 001-tour-completion, Story_002 AC-007
- Start: Logged in, with all 16 stops visited.

1. Open `/tour` and select an existing stop.
2. Open `/scan`.
3. Expected: Existing stops can be reread; the scanner instead shows “Rondleiding is voltooid” and no scanning controls.

Checked by: `tour-completed.cy.ts` (stubbed Supabase data, 16/16 visited)

- Criterion: 001-tour-completion, Story_002 AC-008
- Start: Logged in, opening the completion page or scanner with saved progress still loading; also check a progress-load failure.

1. Delay the progress response and inspect the screen before it completes.
2. Fail a progress request, then choose “Opnieuw proberen” on the tour overview.
3. Expected: Neither completion content nor scan controls appear before progress is confirmed; after an error the completion page remains hidden, a Dutch error and retry action appear, and retry loads the stops.

Checked by: `tour-completed.cy.ts` (stubbed delayed, failed, and recovered Supabase responses)

- Criterion: 001-tour-completion, Story_002 AC-009
- Start: Logged in, with all 16 stops visited, on `/tour-completed`.

1. Inspect the completion title and visited-count announcement.
2. Use a screen reader to read the page from top to bottom.
3. Expected: The title is announced as a heading, then the completion status and dynamic counts are announced in meaningful order.

Checked by: `tour-completed.cy.ts` for browser accessibility semantics; screen-reader check is manual

### Existing pages smoke checks

- Start: Logged out for public pages; use a stubbed authenticated session for protected pages. Repeat at 375 x 667, 430 x 932, and 768 x 1024.

1. Open `/`; expected: “Welkom op Campus Connect” and the “Registreren” and “Inloggen” actions are visible.
2. Open `/login`; expected: “Inloggen”, the email and password fields, and the login action are visible.
3. Open `/register`; expected: “Account maken”, the name, email and password fields, and the registration action are visible.
4. Open `/explanation`; expected: “Hoe werkt het?”, all four tour instructions, and “Start de rondleiding” are visible.
5. Open `/tour` with stubbed stop data; expected: “Rondleiding”, progress and the returned stop names are visible.
6. Open `/account`; expected: “Instellingen”, “Ingelogd als visitor@example.test”, the “Profiel”, “Wachtwoord wijzigen”, “App” and “Account verwijderen” sections and the account-deletion action are visible.
7. Open `/scan`; expected: “Scan QR-code”, the QR-code scanning hint, and “Code manueel invoeren” are visible.
8. Open `/room/{code}` with stubbed stop data; expected: the stop title, its information and a next/completion action are visible.
9. Open `/tour-completed` with stubbed 16/16 visited stop data; expected: completion message and “16/16 stops bezocht” are visible without navigation controls.

Checked by: `smoke.cy.ts` (stubbed auth and Supabase data)

## 2. Smoke test

| Page | Information that must load |
| --- | --- |
| `/` | “Welkom op Campus Connect”; registration and login actions |
| `/login` | Login title, email and password fields, login action |
| `/register` | Account title, name/email/password fields, registration action |
| `/explanation` | Four tour instructions and start-tour action |
| `/tour` | Tour title, stubbed progress and stop names |
| `/account` | Settings title, logged-in email, profile and password fields, ordered settings sections and account-deletion action |
| `/scan` | Scanner title, QR-code scanning hint and manual-code action |
| `/room/{code}` | Stubbed stop title, information and next/completion action |
| `/tour-completed` | Completion message and stubbed 16/16 count, without navigation controls |

Run the smoke checks at 375 x 667, 430 x 932, and 768 x 1024.

## 3. Platform checks

Critical path: log in, open a stop, confirm its visit is saved, and use the next-stop or completion action. Cypress does not verify camera behavior or native platforms.

| Platform | Device and OS version | Type | Critical path | Checked on |
| --- | --- | --- | --- | --- |
| iOS phone, web version only | iPhone 17 Pro, iOS version not noted | Physical device | Passed, except vibration and the torch, which are not available in the web version | 31 December 2026 |
| Android | OnePlus Nord CE3 Lite, Android 15 | Physical device | Scanning a stop and staying logged in passed; see the checks below | 30 December 2026 |
| Android, web version only | Samsung Galaxy S23, Android 17 | Physical device | Scanning a stop passed | 31 December 2026 |

The Android checks were done by hand on the app built with `npm run android`. On the iPhone, a tester used the web version (https://sennederom.github.io/MobileApplications_project/), so “iOS: open” below means the iOS app itself. That app has not been checked, because installing it needs a Mac or a paid Apple Developer account. This remains an open risk.

| Check | Result |
| --- | --- |
| Camera permission: allow, refuse, and refuse permanently | Android: refuse and then allow passed. Refusing permanently: open. iOS: open |
| Scanning a real QR code and the torch | Android: passed. iOS: open |
| Offline, slow connection, and switching between Wi-Fi and mobile data | Android: opening the tour offline and “Opnieuw proberen” after reconnecting passed. Slow connection and switching: open. iOS: open |
| App to background and back, and full restart: still logged in and saved visit retained | Android: still logged in after a full restart passed. The rest: open. iOS: open |
| Small phone, large phone, tablet and enlarged system text | Android: tour and settings with enlarged text passed after restarting the app (see the known limitation). Other screen sizes: open. iOS: open |
| After a camera scan, “Code succesvol gescand” appears before the stop page opens | Android: passed. iPhone, web version: passed. iOS: open |
| Status bar icons are readable on the scanner in light mode | Android: passed. iOS: open |
| Android: back button | Passed on a stop page and in the settings |
| iOS: swipe back | Open |
| Room progress: interrupt the save, retry, then confirm the saved completion action | Open |
| Completed-tour deep link, stop rereading, and scan-block message | Open |
| Completion screen reading order with a screen reader | Open |
| Story_001: settings name field with enlarged text and the keyboard open | Open |
| Story_001: profile name remains visible after restart; focus and activation keep the page usable | Open |
| Story_002: password fields with enlarged text and the keyboard open | Open |
| Story_003: vibration switch defaults, persistence, accessibility and enlarged text | Android: settings with enlarged text passed. The rest: open. iOS: open |
| Story_003: real-phone scan vibration on valid camera stop, unknown/manual code, and browser no-support behavior | Android: vibrates on a valid stop, and not when the switch is off: passed. The rest: open. iOS: open |
| Story_002: successful password change remains logged in and rejects the old password | Open |

Known limitation: when the visitor changes the text size of the phone while the app is open, Android
shows text that is cut off until the app is closed and opened again. This is a bug in React Native
with the new architecture: https://github.com/facebook/react-native/issues/52895.

## 4. User test

The user test was done on 31 December 2026 with three testers. Testers 1 and 2 tested the web version again after the changes, and everything worked, including the camera.

| Tester | Device | Went well | Feedback | What changed |
| --- | --- | --- | --- | --- |
| 1: friend, 21, student Applied Computer Science | iPhone 17 Pro, web version | Everything that the web version supports | Would like to see “Code succesvol gescand” before the page of the stop opens | The scanner now shows this message with the name of the stop for about one second |
| 2: mother of the developer | Samsung Galaxy S23, Android 17 | Typing the codes by hand | The scanner asked her to look for red signs, but the QR codes are on white paper | All texts now mention a white sheet with a QR code |
| 2 | | | The first time, the camera did not work and she had to type the codes | In the web version, the camera is now closed after the permission question, so the scanner can open it. If the camera is blocked or does not start, the app says so and offers “Opnieuw proberen” |
| 2 | | | On “Uitleg”, she expected to be able to press step 2, “Scan met de app”. The icon in the footer was confusing | Step 2 opens the scanner, and the icon in the footer has the label “Scan” |
| 3: father of the developer | OnePlus Nord CE3 Lite, Android 15, installed app | | The password rule was wrong: the app asked for 6 characters, but refused his password | Supabase requires 8 characters. The app now asks for 8 and keeps the rule visible under the password field |
