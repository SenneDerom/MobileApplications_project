# Test Plan: Campus Connect

The bundle of validation criteria for all features. A tester who does not know the code can follow it.
It describes what must work. Results are in `.adf/features/{feature-id}/test-results.md`.

## 1. Validation criteria

### {Feature}: {short description}

- Criterion: {feature-id}, {Story_001 AC-001}
- Start: {logged in or not, and on which page}

1. {One action.}
2. {One action.}
3. Expected: {exactly what the tester sees: text, icon, colour or page}

Checked by: {name of the component test, name of the E2E test, or manual}

## 2. Smoke test

| Page | Information that must load |
| --- | --- |
| `/` | {title, buttons} |

## 3. Platform checks

Critical path: log in, open the tour, scan a code, see the room, see the stop marked as visited.

| Platform | Device and OS version | Type | Critical path | Checked on |
| --- | --- | --- | --- | --- |
| iOS phone | {device} | {physical or simulator} | Open | |
| iPad | {device} | {physical or simulator} | Open | |
| Android | {device} | {physical or emulator} | Open | |

| Check on each platform | Result |
| --- | --- |
| Camera permission: allow, refuse, and refuse permanently | Open |
| Scanning a real QR code, and the torch | Open |
| Offline, a slow connection, and switching between Wi-Fi and mobile data | Open |
| App to the background and back, and a full restart: still logged in | Open |
| Small phone, large phone, tablet and enlarged system text | Open |
| Android: the back button | Open |
| iOS: swipe back | Open |

## 4. User test

- Cohort: {who tests, and how many; a small part of the real audience: future students and parents}
- How they get the app: {web link, Expo Go, TestFlight, Google Play testing track}

Tasks, without help:

1. {Task in the words of a visitor, not in the words of the interface}

Questions afterwards:

- What was unclear?
- Do you think that {feature} solves {problem}?

| Tester | Task | Succeeded | Observation |
| --- | --- | --- | --- |
