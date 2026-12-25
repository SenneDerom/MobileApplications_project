# Feature: Rondleiding voltooid

- Feature ID: `001-tour-completion`
- Status: Approved <!-- Draft or Approved. Only the user approves. -->

## Goal

Logged-in visitors can clearly see when they have completed the campus tour. They can reread the tour stops afterwards, but cannot scan new stops.

## In scope

- Show the completion action on a stop only after the database confirms that all stops have been visited.
- Show a completion page with the visited-stop count and total stop count from the database.
- Keep incomplete visitors on the tour overview and allow completed visitors to reread stops without scanning new codes.
- Show Dutch errors and a retry option when progress cannot be loaded or a stop visit cannot be saved.

## Out of scope

- Statistics about sessions or time on campus.
- The “Klaar om bij ons te starten?” card and “Schrijf je in” action.
- The “Geef feedback op de opendeurdag” action.
- Database or schema changes.

## Stories

| Story | Title | Depends on | Status |
| --- | --- | --- | --- |
| Story_001 | Finish the tour after the last visit | None | Done |
| Story_002 | View the completed tour | Story_001 | Developed |

### Story_001: Finish the tour after the last visit

As a logged-in visitor, I want to finish the tour after reading the stop that completes my visits, so that I only reach the completion page after my progress is saved.

Business rules:

- BR-001: A stop counts as visited only when its visit has been saved for the logged-in visitor.
- BR-002: The “Rondleiding afronden” action is available only after the database confirms that every stop has been visited. Until then, visitors can continue scanning stops as usual.

Acceptance criteria:

- AC-001: Given the visitor has not visited every stop, when they read a stop, then no action leading to the completion page is available.
- AC-002: Given the visitor is reading the stop whose saved visit completes the tour, when the stop information is displayed and the visit is saved, then the “Scan volgende QR-code” action becomes “Rondleiding afronden”.
- AC-003: Given saving a stop visit fails, when the failure is reported, then the stop information remains readable and a clear Dutch error with a retry action is shown; the completion action is not available until the visit is saved.

Test scenarios:

- Happy flow: Visit stops in any order; on the stop that completes the saved progress, read its information and use “Rondleiding afronden”.
- Error or edge case: Fail to save the visit that would complete the tour; confirm that the stop remains readable, an error and retry action appear, and completion is unavailable until a retry succeeds.

Impact: Stop information screen, visit-progress service; existing database tables only, no schema changes.

### Story_002: View the completed tour

As a logged-in visitor who has visited every stop, I want to see a simple completion page and reread the stops, so that I know the tour is finished without being prompted to scan more codes.

Business rules:

- BR-003: Only a logged-in visitor whose saved visits cover every stop can see the completion page.
- BR-004: The visited count and total count are loaded from the database; neither count is hard-coded.
- BR-005: After completion, visitors may reread the existing stops, but cannot scan new codes; trying to open the QR scanning page shows “Rondleiding is voltooid”.

Acceptance criteria:

- AC-004: Given the visitor is logged in and all stops are confirmed visited, when the completion page opens, then on a centred red UCLL background it shows, from top to bottom, a white circle with a red check mark, “Proficiat, rondleiding voltooid!”, and “{visited}/{total} stops bezocht” using the database counts.
- AC-005: Given the completion page is shown, when the visitor views its available content, then it has no buttons, links, or footer navigation.
- AC-006: Given a visitor is not logged in or has not visited every stop, when they try to open the completion page, then they are redirected to login or the tour overview respectively, and the completion page is not shown.
- AC-007: Given the visitor has completed the tour, when they open the tour overview or try to open the QR scanning page, then they can reread the existing stops and see “Rondleiding is voltooid” instead of scanning controls.
- AC-008: Given progress is being checked, when the visitor tries to open the completion page or QR scanner, then a loading indicator is shown and neither completion content nor scan controls are available until progress is confirmed. Given progress cannot be loaded, when the load fails, then completion content is not shown and the visitor sees a clear Dutch error and retry action on the tour overview.
- AC-009: Given the completion page is shown, when assistive technology reads the page, then it announces the title as a heading and the completion status and dynamic counts in a meaningful order.

Test scenarios:

- Happy flow: Complete the tour, verify the page text and database-derived counts, confirm there are no page buttons, links, or footer navigation, then return to reread stops and verify scanning is blocked with the completion message.
- Error or edge case: Open the completion page while a stop remains unvisited and confirm redirection to the tour overview; simulate a progress-load error and confirm an error and retry action appear without showing the completion page.
- Not logged in: Open the completion page without an authenticated session and confirm redirection to login.
- Accessibility: Use a screen reader to confirm the page title, completion status, and counts are announced in order.

Impact: Completion screen, tour overview, QR scanning screen, visit-progress service; existing database tables only, no schema changes.

## Open questions

| ID | Question | Status | Answer |
| --- | --- | --- | --- |
| — | None | — | — |
