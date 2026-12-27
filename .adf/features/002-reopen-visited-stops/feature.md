# Feature: Bezochte stops opnieuw bekijken

- Feature ID: `002-reopen-visited-stops`
- Status: Approved <!-- Draft or Approved. Only the user approves. -->

## Goal

Logged-in visitors can reopen any stop whose visit has been saved for them, directly from the tour overview while the tour is in progress. This lets them reread stop information without rescanning its QR code or changing their progress.

## In scope

- Let logged-in visitors open each stop already saved as visited from the tour overview, regardless of the progress of other stops.
- Keep unvisited stops unavailable from the overview; only visited stops show a right-pointing arrow.
- Preserve progress when rereading a stop and return to the tour overview with the back button.
- While the tour is incomplete, keep the “Scan volgende QR-code” action on a reopened stop.
- Keep every stop openable after the tour is complete.
- Announce a visited stop to screen readers as a button with its number, title, location when present, and “bezocht”; do not announce an unvisited stop as a button.

## Out of scope

- Opening unvisited stops from the tour overview.
- Changes to the stop page, scanner, or completion page.
- Database, schema, or service changes.

## Stories

| Story | Title | Depends on | Status |
| --- | --- | --- | --- |
| Story_001 | Reopen a visited stop during the tour | 001-tour-completion | Developed |

### Story_001: Reopen a visited stop during the tour

As a logged-in visitor, I want to reopen a stop I have already visited from the tour overview, so that I can reread its information without scanning its QR code again.

Business rules:

- BR-001: A stop is openable from the tour overview only when its visit is saved for the logged-in visitor; visits to other stops do not affect this.
- BR-002: Opening an unvisited stop from the overview does nothing and does not save a visit; visitors must scan its QR code.
- BR-003: Rereading a visited stop does not change the visitor’s progress, and the back button returns to the tour overview.
- BR-004: Only visited stops show a right-pointing arrow and are announced as buttons; an unvisited stop is not announced as a button.
- BR-005: Reopening a stop during an incomplete tour keeps the “Scan volgende QR-code” action available. Once all stops are visited, every stop remains openable.

Acceptance criteria:

- AC-001: Given a logged-in visitor has saved a visit for a stop but has not visited every stop, when they open the tour overview, then that visited stop can be opened regardless of the other stops’ progress.
- AC-002: Given a stop is visited, when the visitor views it in the tour overview, then it shows a right-pointing arrow and assistive technology announces it as a button with its number, title, location when present, and “bezocht”.
- AC-003: Given a stop is unvisited, when the visitor views or presses it in the tour overview, then it has no right-pointing arrow, is not announced as a button, the overview stays open, and no visit is saved.
- AC-004: Given the visitor reopens a visited stop during an incomplete tour, when they return with the back button, then the overview still shows the same visited-stop count and the stop still offers “Scan volgende QR-code”.
- AC-005: Given the visitor scans a new stop and returns to the overview, when that visit is saved, then the newly visited stop can be opened from the overview.
- AC-006: Given no stops have been visited, when the visitor views the overview, then no stop can be opened and no right-pointing arrow is shown.
- AC-007: Given every stop is visited, when the visitor views the overview, then every stop remains openable as before.
- AC-008: Given progress is loading or could not be loaded, when the visitor views the overview, then stop-opening actions are unavailable until progress is loaded, and a progress-load failure continues to show the existing retryable Dutch error.

Test scenarios:

- With 3 of 16 stops visited: open a visited stop, go back, and the overview still shows 3 of 16.
- With 3 of 16 stops visited: press an unvisited stop. The overview stays open and no visit is saved.
- Scan a new stop and return to the overview. That stop can now be opened.
- With no stops visited: no stop can be opened and no arrow is shown.
- Regression: the existing 001-tour-completion tests still pass.
- Accessibility: verify a visited stop is announced as a button with its number, title, location when present, and “bezocht”; verify an unvisited stop is not announced as a button.
- Error or edge case: while progress is loading or after its load fails, verify no stop-opening action is available; verify the existing Dutch retry action remains available after failure.

Impact: Tour overview and stop cards; existing stop, visit-progress, and navigation behavior only. No database, schema, or service changes.

## Open questions

| ID | Question | Status | Answer |
| --- | --- | --- | --- |
| — | None | — | — |
