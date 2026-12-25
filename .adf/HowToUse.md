# How to use the agents

Three agents, based on ADF Core v1.3, build a feature in three steps. You start each step yourself.

| Step | Agent | Reads | Writes |
| --- | --- | --- | --- |
| 1 | `features` | Your idea | `feature.md` |
| 2 | `develop` | Approved `feature.md` | Code and `development-summary.md` |
| 3 | `test` | `feature.md`, `development-summary.md` and the code | Test plan, Cypress tests and `test-results.md` |

The agents are in `.github/agents/`. Their output is in `.adf/features/{feature-id}/`.
The validation criteria of all features are together in `.adf/test-plan.md`.

1. Choose `features` in the Copilot Chat agent list and describe your idea.
2. Read `feature.md`. Answer the open questions and change what is wrong. Then set its status to `Approved`.
3. Choose `develop` and give the feature ID and story, for example `001-campus-map Story_001`.
4. Choose `test` and give the same feature ID and story.
5. Do the manual checks on your devices and give the results to `test`. Another student can use the test plan during code review.
6. If a test fails because of the app, the story becomes `Rework`. Go back to `develop`.

Story status: `ToDo` → `Doing` → `Developed` → `Done`, or `Rework` when a test fails.

The agents never commit. They propose commit messages and you commit.
