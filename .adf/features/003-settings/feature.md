# Feature: Instellingen

- Feature ID: `003-settings`
- Status: Approved <!-- Draft or Approved. Only the user approves. -->

## Goal

Logged-in visitors can change their profile name and password, and control whether their device vibrates when the camera scans a valid stop QR code. This fulfils the course requirement for a settings screen to change settings and profile.

## In scope

- Extend `/account` into the settings screen and change its title to “Instellingen”; keep the route and “Ingelogd als {email}”.
- Show the sections in this order: “Profiel”, “Wachtwoord wijzigen”, “App”, “Account verwijderen”. Keep account deletion unchanged.
- Let a logged-in visitor update the full name saved in their profile.
- Let a logged-in visitor change their password after confirming the current password.
- Let a visitor control device-level vibration for camera scans of valid stops, with the setting on by default and persisted across restart and logout.
- Show Dutch feedback and loading states; make feedback and the switch accessible to screen readers, and keep the screen usable with enlarged text and the keyboard open.
- Redirect visitors who are not logged in to `/login`.
- Keep the email address unchanged.
- Make no database or dependency changes.

## Out of scope

- Dark mode, language, notifications, or a profile picture.
- Changing the email address.
- Password reset.
- Vibration for unknown QR codes or manually entered codes.
- Database, schema, or dependency changes.

## Stories

| Story | Title | Depends on | Status |
| --- | --- | --- | --- |
| Story_001 | Change my name | None | Developed |
| Story_002 | Change my password | Story_001 | Developed |
| Story_003 | Vibrate on scan | Story_001 | Developed |

### Story_001: Change my name

As a logged-in visitor, I want to change my full name, so that the tour shows the name I choose.

Business rules:

- BR-001: The name field starts with the visitor’s currently saved full name.
- BR-002: A name containing only spaces is empty; it is not saved.
- BR-003: The saved name is the profile name used by the tour and remains saved after an app restart.
- BR-004: A failed save does not replace the saved name or clear the visitor’s typed value.
- BR-005: Only a logged-in visitor can use the settings screen; an unauthenticated visitor is sent to `/login`.

Acceptance criteria:

- AC-001: Given a logged-in visitor opens `/account`, when the screen loads, then its title is “Instellingen”, “Ingelogd als {email}” remains visible, and the sections appear in the order “Profiel”, “Wachtwoord wijzigen”, “App”, “Account verwijderen”.
- AC-002: Given the visitor’s saved profile has a full name, when the visitor opens the “Profiel” section, then “Volledige naam” is filled in with that name.
- AC-003: Given the visitor enters a non-empty full name, when they press “Opslaan”, then the button shows that it is busy and cannot be pressed again while saving, and after a successful save “Je naam is gewijzigd.” appears.
- AC-004: Given a name has been saved, when the visitor views `/tour` without logging in again or restarts the app and returns to the tour, then the new name is shown.
- AC-005: Given the name field is empty or contains only spaces, when the visitor presses “Opslaan”, then “Vul je volledige naam in.” appears and no name is saved.
- AC-006: Given saving the name fails, when the save finishes, then a Dutch error appears, the typed name remains in the field, and the previously saved name remains unchanged.
- AC-007: Given an error or success message appears, when a screen reader is active, then it announces the message.
- AC-008: Given the visitor uses enlarged system text or the keyboard while editing the name, when the screen is displayed, then the page remains usable and the keyboard does not cover the field in use.
- AC-009: Given a visitor is not logged in, when they open `/account`, then they are sent to `/login`.

Test scenarios:

- Happy flow: Stub the profile update; save a changed name and verify the success announcement and updated name on `/tour`, then verify it is restored after a simulated app restart.
- Error or edge case: Stub profile-update failure and verify the Dutch error, retained typed value, and unchanged saved name.
- Error or edge case: Submit an empty name and a spaces-only name; verify the validation message and that no update is attempted.
- Accessibility: Verify success and error announcements with a screen reader, and verify the name field remains visible with enlarged text and the keyboard open.
- Safety: Stub every profile change; never update a real account.

Impact: `/account` settings page and profile state; existing `/tour` name display; auth service profile update. No database changes.

### Story_002: Change my password

As a logged-in visitor, I want to change my password after confirming my current password, so that I can keep my account access secure.

Business rules:

- BR-006: The current password must be verified before the password changes.
- BR-007: A new password must have at least 8 characters, matching registration.
- BR-008: The new password must differ from the current password.
- BR-009: A failed password change leaves the old password working.
- BR-010: Only a logged-in visitor can use the settings screen; an unauthenticated visitor is sent to `/login`.

Acceptance criteria:

- AC-010: Given a logged-in visitor opens the “Wachtwoord wijzigen” section, when the section is displayed, then it contains “Huidig wachtwoord” and “Nieuw wachtwoord” fields.
- AC-011: Given the visitor enters the correct current password and a different new password of at least 8 characters, when they save the change, then the button shows that it is busy and cannot be pressed again while saving, and after success both fields are empty and “Je wachtwoord is gewijzigd.” appears.
- AC-012: Given the visitor enters an incorrect current password, when they try to save a new password, then “Je huidige wachtwoord is fout.” appears and the password does not change.
- AC-013: Given the visitor enters a new password shorter than 8 characters, when they try to save it, then the password does not change and the existing Dutch minimum-length validation message used at registration appears.
- AC-014: Given the visitor enters the current password as the new password, when they try to save it, then “Kies een ander wachtwoord dan je huidige.” appears and the password does not change.
- AC-015: Given saving the password fails for another reason, when the save finishes, then a Dutch error appears and the old password still works.
- AC-016: Given the password change succeeds, when the visitor uses the new password to log in, then login succeeds; when they use the old password, then login fails; the visitor who changed it remains logged in.
- AC-017: Given an error or success message appears, when a screen reader is active, then it announces the message.
- AC-018: Given the visitor uses enlarged system text or the keyboard while entering either password, when the screen is displayed, then the page remains usable and the keyboard does not cover the field in use.
- AC-019: Given a visitor is not logged in, when they open `/account`, then they are sent to `/login`.

Test scenarios:

- Happy flow: Stub password verification and update; change the password and verify fields clear, the success announcement appears, the visitor remains logged in, the stub accepts the new password and rejects the old one.
- Error or edge case: Stub an incorrect current password, a too-short new password, a matching new password, and an update failure; verify each Dutch message and that a failed update leaves the old password working.
- Accessibility: Verify error and success announcements with a screen reader, and verify both password fields remain usable with enlarged text and the keyboard open.
- Safety: Stub every password verification or change; never change a real account.

Impact: `/account` settings page and auth service password verification/update. No database changes.

### Story_003: Vibrate on scan

As a logged-in visitor, I want to choose whether my device vibrates when the camera scans a stop QR code, so that I can get tactile feedback without changing the setting for other visitors.

Business rules:

- BR-011: “Trillen bij scannen” is on by default, and its choice is stored on the device rather than per account.
- BR-012: When enabled, vibration happens only after the camera reads a QR code that matches a stop.
- BR-013: Unknown QR codes and manually entered codes never cause vibration.
- BR-014: On a platform or browser without vibration support, scanning continues without vibration.
- BR-015: Only a logged-in visitor can use the settings screen; an unauthenticated visitor is sent to `/login`.

Acceptance criteria:

- AC-020: Given the visitor has no saved vibration choice, when they open the “App” section, then the “Trillen bij scannen” switch is on.
- AC-021: Given the visitor changes the switch, when the choice is saved, then the switch shows the selected on or off state and the choice is stored on the device.
- AC-022: Given the visitor changes the switch and then restarts the app or logs out, when they return to the setting, then the selected state is still shown.
- AC-023: Given vibration is on and the camera reads a QR code belonging to a stop, when the stop is found, then the device vibrates briefly.
- AC-024: Given vibration is on, when the camera reads an unknown QR code or the visitor enters a code by hand, then the device does not vibrate.
- AC-025: Given the visitor is using a browser without vibration support, when they scan a valid stop QR code, then scanning works as usual without vibrating.
- AC-026: Given a screen reader is active, when the visitor focuses the switch, then it is announced with the label “Trillen bij scannen” and its on or off state.
- AC-027: Given the visitor uses enlarged system text, when the “App” section is displayed, then the switch and its label remain usable and visible.
- AC-028: Given a visitor is not logged in, when they open `/account`, then they are sent to `/login`.

Test scenarios:

- Happy flow: Verify the switch defaults to on, turn it off and on, then verify the choice after a simulated app restart and logout.
- Error or edge case: With the setting on, verify an unknown camera code and a manually entered valid code cause no vibration; verify the web browser without vibration support still scans normally.
- Manual check: On a phone, scan a valid stop QR code with the setting on and confirm a brief vibration; repeat with it off.
- Accessibility: Verify the switch label and on/off state with a screen reader, and verify it remains usable with enlarged text.

Impact: `/account` settings page; device storage; camera scan handling. No database changes.

## Open questions

| ID | Question | Status | Answer |
| --- | --- | --- | --- |
| — | None | — | — |
