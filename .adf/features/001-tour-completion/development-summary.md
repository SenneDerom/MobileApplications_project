# Development Summary

## Story_001: Finish the tour after the last visit

### Changed files

- `app/(app)/room/[code].tsx`
  - Saves the opened stop visit, reloads database progress, and enables completion only when every stop is visited.
  - Composes existing room/detail components and keeps route logic free of screen styles.
- `src/components/RoomVisitActions.tsx`
  - Owns the room action styles and saving, retry, error, and completion states.
- `.adf/features/001-tour-completion/feature.md`
  - Moves Story_001 from ToDo to Developed after implementation.

### Acceptance criteria

| Acceptance criterion | Implementation |
| --- | --- |
| AC-001: No completion action when the tour is incomplete | The room action remains “Scan volgende QR-code” until `getSteps()` confirms every stop is visited. |
| AC-002: Final saved visit changes the action | After `markStepVisited()` succeeds and database progress is complete, the action becomes “Rondleiding afronden” and routes to `/tour-completed`. |
| AC-003: Save failure keeps the stop readable and offers retry | Save/load failures show a Dutch alert and retry button; the completion action is not rendered. |

### Technical assumptions

- The existing database tables are sufficient; no schema or service API changes are required.
- `/tour-completed` is the completion route reserved for Story_002. Story_001 adds the completed-tour action but does not implement that page.

### SQL

None.

### Check results

- `npx tsc --noEmit`: No Story_001/app code errors. The command still reports only the known `@storybook/react` module errors in `*.stories.tsx` files.
- `npx expo export -p web`: Passed. The web export completed and produced the static routes.

### Known gaps

- Check the save, retry, and final-completion action manually on a phone, especially after a network interruption.

## Story_002: View the completed tour

### Changed files

- `app/(app)/tour-completed.tsx`
  - Loads saved progress and shows the completion page only when every database stop is visited; redirects incomplete visitors or sends load failures to the overview retry state.
- `app/(app)/tour.tsx`
  - Shows a retryable Dutch progress error, marks a complete tour, and makes its existing stops openable for rereading.
- `app/(app)/scan.tsx`
  - Checks saved progress before showing scan controls and replaces the scanner with “Rondleiding is voltooid” after completion.
- `src/components/TourCompletedPage.tsx`
  - Renders the centered branded completion message and database-derived counts with heading and status accessibility.
- `src/components/TourOverview.tsx`
  - Passes QR codes through to stop cards when a complete tour enables rereading.
- `src/components/TourStopCard.tsx`
  - Provides accessible button behavior for rereadable stops while retaining list-item behavior otherwise.
- `.adf/features/001-tour-completion/feature.md`
  - Marks Story_002 as Developed.
- `.adf/features/001-tour-completion/development-summary.md`
  - Records this story, its acceptance mapping, assumptions, and checks.

### Acceptance criteria

| Acceptance criterion | Implementation |
| --- | --- |
| AC-004: Completion message and counts after all stops are visited | `/tour-completed` loads `getSteps()` and passes the saved visited count and total to the centered completion component. |
| AC-005: No buttons, links, or footer navigation on the completion page | `TourCompletedPage` contains only the check mark, heading, and count inside `PageContainer`, with no footer. |
| AC-006: Redirect unauthenticated or incomplete visitors | The `(app)` layout redirects unauthenticated users to login; the completion route replaces incomplete users with `/tour`. |
| AC-007: Reread existing stops and block scanning | The completed overview opens existing stop QR codes directly; the scanner displays “Rondleiding is voltooid” without camera or manual scan controls. |
| AC-008: Check progress before showing content or controls; show retry on failure | Completion and scanner screens wait for `getSteps()`; failures route to the overview with a Dutch error and “Opnieuw proberen” action. |
| AC-009: Announce completion and counts accessibly | The completion title is a heading; the following count text has a dynamic accessibility label and live-region announcement. |

### Technical assumptions

- `getSteps()` is the authoritative saved progress source and already returns database counts with per-user visit state; the existing app-group layout is the login guard.
- A tour with zero database stops is not treated as complete.
- No schema or service changes are needed.

### SQL

None.

### Check results

- `npx tsc --noEmit`: Reports only the documented `@storybook/react` resolution errors in `*.stories.tsx`; no errors in the changed application files.
- `npx expo export -p web`: Passed and included `/tour-completed`. Expo reported the existing missing `./assets/favicon.png` warning.
- `git diff --check`: Passed.

### Known gaps

- Check the completion page and screen-reader reading order on a phone.
- Check incomplete/deep-link redirects, progress-load retry, stop rereading, and that scanning stays blocked after completion on iOS and Android.
