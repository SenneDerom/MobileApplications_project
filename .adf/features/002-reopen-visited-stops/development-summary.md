# Development Summary

## Story_001: Reopen a visited stop during the tour

### Changed files

- `app/(app)/tour.tsx`
  - Always provides navigation to the existing room route; the completion state still controls only the intro text.
- `src/components/TourOverview.tsx`
  - Provides a press handler only to stops whose saved progress is visited.
- `src/components/TourStopCard.tsx`
  - Shows the existing decorative chevron icon and the requested arrow testID only when a press handler is present.
- `.adf/features/002-reopen-visited-stops/feature.md`
  - Marks Story_001 as Developed.

### Acceptance criteria

| Acceptance criterion | Implementation |
| --- | --- |
| AC-001: A visited stop is openable during an incomplete tour | The overview supplies its route callback independently of completion, and a visited stop receives a press handler. |
| AC-002: Visited stops show an arrow and are announced as accessible buttons | Visited cards receive `onPress`, preserving the existing button role and label; the arrow is rendered with `tour-stop-arrow-${stop.id}`. |
| AC-003: Unvisited stops stay unavailable and have no arrow | Unvisited cards receive no press handler, retaining their existing non-button list-item behavior; the arrow is conditional on that handler. |
| AC-004: Reopening preserves progress and the next-scan action | Reopening continues to use the existing room route; progress refresh and room actions are unchanged. |
| AC-005: A newly visited stop becomes openable | The overview bases each handler on the refreshed `stop.visited` value. |
| AC-006: No visited stops means no openable stops or arrows | With every `stop.visited` false, no card receives a handler or renders its arrow. |
| AC-007: Every stop remains openable after completion | Completed stops all have `visited: true` and therefore receive handlers; the completion intro remains unchanged. |
| AC-008: Loading and progress errors do not enable stop actions | The screen continues to render the overview only after stops load successfully. Existing loading and retryable error states remain unchanged. |

### Technical assumptions

- `getSteps()` returns the visitor's saved visit state in each stop's `visited` property.
- Reopening uses existing room navigation and does not require service or database changes.
- Existing stop-card accessibility labels and testIDs remain unchanged.
- `app/(app)/tour.tsx` already contains screen styles despite the project convention that styles belong in components. They were left unchanged as requested.

### SQL

None.

### Check results

- `npx tsc --noEmit`: Reports only the documented `@storybook/react` resolution errors in Storybook stories; no errors were reported in the changed application files.
- `npx expo export -p web`: Passed. Expo reported the existing missing `./assets/favicon.png` warning.
- `git diff --check`: Passed.

### Known gaps

- Verify reopening, back navigation, stop counts, and screen-reader announcements on a phone.
