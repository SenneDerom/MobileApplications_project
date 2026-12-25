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

- Story_002 must implement `/tour-completed` and its database guard.
- Check the save, retry, and final-completion action manually on a phone, especially after a network interruption.
