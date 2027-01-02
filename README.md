<a id="readme-top"></a>

<!-- PROJECT SHIELDS -->
[![Contributors][contributors-shield]][contributors-url]
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]



<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/SenneDerom/MobileApplications_project">
    <img src="public/icons/logo_ucll.png" alt="UCLL logo" height="80">
  </a>

<h3 align="center">Campus Connect</h3>

  <p align="center">
    Ontdek de UCLL-campus op je eigen tempo: scan de QR-codes en leer alles over je toekomstige opleiding.
    <br />
    <br />
    <a href="https://github.com/SenneDerom/MobileApplications_project"><strong>View the repo »</strong></a>
  </p>
</div>



<!-- TABLE OF CONTENTS -->
<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#built-with">Built With</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#installation">Installation</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#test-account">Test Account</a></li>
    <li><a href="#native-feature-camera">Native Feature: Camera</a></li>
    <li><a href="#settings-screen">Settings Screen</a></li>
    <li><a href="#adf-and-agents">ADF and Agents</a></li>
    <li><a href="#project-structure">Project Structure</a></li>
    <li><a href="#roadmap">Roadmap</a></li>
    <li><a href="#contact">Contact</a></li>
    <li><a href="#acknowledgments">Acknowledgments</a></li>
  </ol>
</details>



<!-- ABOUT THE PROJECT -->
## About The Project

**Campus Connect** is a mobile app (Android and iOS) built for the *Mobile Applications* course at UCLL.
It is meant for the UCLL open days: visitors such as future students and their parents take a self-guided tour of the campus. During the open day, signs around the campus have QR codes on them, and scanning one with the app shows information about the programme it belongs to. There is no fixed order, and visitors can pause the tour and continue later that day.

Screens:

| Route | File | Description |
|-------|------|-------------|
| `/` | `app/index.tsx` | Landing page with intro and buttons to register or log in |
| `/login` | `app/login.tsx` | Log in with email and password |
| `/register` | `app/register.tsx` | Create an account with full name, email and password |
| `/explanation` | `app/explanation.tsx` | "Hoe werkt het?": step-by-step explanation of the tour |
| `/tour` | `app/(app)/tour.tsx` | All stops and the progress of the visitor (login needed) |
| `/scan` | `app/(app)/scan.tsx` | Scan a QR code or type the code by hand (login needed) |
| `/room/[code]` | `app/(app)/room/[code].tsx` | Information about one stop (login needed) |
| `/account` | `app/(app)/account.tsx` | Settings: change your name, password and vibration, or delete your account (login needed) |
| `/tour-completed` | `app/(app)/tour-completed.tsx` | End of the tour, when all stops are visited (login needed) |

📄 **App idea:** see [IDEA.md](IDEA.md) for the target audience, personas, roadmap and competitors.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



### Built With

* [![Expo][Expo-badge]][Expo-url]
* [![React Native][ReactNative-badge]][ReactNative-url]
* [![React][React-badge]][React-url]
* [![TypeScript][TypeScript-badge]][TypeScript-url]
* [![Expo Router][ExpoRouter-badge]][ExpoRouter-url]
* [![Zustand][Zustand-badge]][Zustand-url]
* [Supabase](https://supabase.com/)
* [![Storybook][Storybook-badge]][Storybook-url]
* [![Cypress][Cypress-badge]][Cypress-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- GETTING STARTED -->
## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (LTS) with npm
* *Optional, to run the app on a phone:* Android Studio with the Android SDK and Java 17 or 21 for `npm run android` (see [Android build](#android-build)), or the [Expo Go](https://expo.dev/go) version for SDK 52 (Android only)
* *On an iPhone:* open the [web version](https://sennederom.github.io/MobileApplications_project/) in Safari. Expo Go for SDK 52 cannot be installed on an iPhone. The web version has no vibration and no torch there

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/SenneDerom/MobileApplications_project.git
   cd MobileApplications_project
   ```
2. Install the npm packages
   ```sh
   npm install
   ```
3. Copy the example settings to a `.env` file
   ```sh
   cp .env.example .env
   ```
   The file already holds the URL and the public key of the Supabase project of this app, so you do not need your own project.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- USAGE -->
## Usage

| Command | What it does |
|---------|--------------|
| `npm start` | Starts the Expo dev server. Press `w` for web, `a` for Android, `i` for iOS, or scan the QR code with Expo Go on an Android phone |
| `npm run web` | Starts the dev server and opens the web version (http://localhost:8081) |
| `npm run android` | Builds the Android app and opens it on a connected phone or emulator |
| `npm run tunnel` | Starts the dev server through a tunnel (when your phone is not on the same network) |
| `npm run storybook` | Starts Storybook on http://localhost:6006 to browse the UI components |
| `npm run build-storybook` | Builds a static Storybook into `storybook-static/` |
| `npm run cypress:open` | Opens the Cypress test runner |
| `npm run cypress:run` | Runs the Cypress end-to-end tests headless |

> Cypress tests run against `http://localhost:8081`, so start the web server (`npm run web`) first.

### Android build

`npm run android` needs Java 17 or 21. With a newer version, such as Java 25, the build stops with
`Error resolving plugin [id: 'com.facebook.react.settings']`.

On Windows, choose the Java version and the Android SDK in PowerShell before you build. Change the paths if yours are different:

```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-21"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
npm run android
```

These settings only apply to that terminal window.

Also on Windows: clone the project into a short folder, such as `C:\ma`. In a long folder path, files of the native build can pass the Windows limit of 260 characters.

### Run the test APK

The submitted `campus-connect-debug.apk` is a test build. It loads the code of the app from the Expo dev server, so the server must run on a computer while you use the app.

1. Follow the [installation](#installation) steps on the computer.
2. Start the dev server and leave this terminal open:
   ```sh
   npm start
   ```
3. Connect an Android phone with a USB cable and turn on USB debugging, or start an Android emulator. Allow USB debugging if the phone asks for it.
4. Open a second PowerShell terminal in the folder with the APK. Install the app and give it access to the dev server:
   ```powershell
   $adb = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
   & $adb devices
   & $adb install -r campus-connect-debug.apk
   & $adb reverse tcp:8081 tcp:8081
   ```
   The first command must show your phone with `device` behind it. The second must end with `Success`.
5. Open **Campus Connect** on the phone. The first start takes longer, because the dev server prepares the code.

If it does not work:

- **The phone is not in the list, or shows `unauthorized`:** unlock the phone, allow USB debugging and run the commands again.
- **The install fails with `INSTALL_FAILED_UPDATE_INCOMPATIBLE`:** remove Campus Connect from the phone and run the commands again.
- **The app shows "Unable to load script":** check that the dev server runs on port 8081, run the last command again and open the app again.

Without a computer, use the [web version](https://sennederom.github.io/MobileApplications_project/).

**Build the APK yourself:** choose the Java version and the Android SDK as in [Android build](#android-build), then run this in the same terminal:

```powershell
npx expo prebuild --platform android
cd android
./gradlew assembleDebug
```

The APK is then in `android/app/build/outputs/apk/debug/app-debug.apk`.

### Web build

**Production web build:**
```sh
npx expo export -p web
```
The output is written to `dist/`.

**Deployment:** every push to `main` is built and published to GitHub Pages by `.github/workflows/deploy.yml`.
The app is available at https://sennederom.github.io/MobileApplications_project/.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- TEST ACCOUNT -->
## Test Account

Log in with this account to test the app:

| Email | Password |
|-------|----------|
| `test@connect.be` | `#Test123#` |

You can also create your own account with **Registreren**. No email confirmation is needed.

> The scanner is closed once all 16 stops are visited. If that happened with the test account, register a new account to scan again.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- NATIVE FEATURE -->
## Native Feature: Camera

The app uses the **camera** of the phone (`expo-camera`) to scan the QR codes on the signs around the campus. It asks for camera permission, recognises a QR code automatically and can turn on the torch in the dark. The phone vibrates briefly when it recognises a stop.

The code is in `app/(app)/scan.tsx` and `src/components/ScannerCamera.tsx`.

**How to test it**

Show this page on a computer screen and use the app on a phone.

1. Log in with the [test account](#test-account).
2. Press the scan button in the middle of the footer.
3. Press **Geef toegang tot camera** and allow the camera.
4. Point the camera at the QR code on one of the signs below.
5. The phone vibrates and the app shows “Code succesvol gescand”. The page of that stop then opens by itself.
6. Go to **Rondleiding** in the footer. The stop is now marked as visited.

These are the signs of all 16 stops. Click a sign to open it at full size, so that the camera sees only one QR code. The text below each sign is the code to type by hand.

| | | | |
|:-:|:-:|:-:|:-:|
| <img src="public/qr-codes/onthaal.png" alt="Sign with the QR code of the stop Onthaal" width="200"><br>`onthaal` | <img src="public/qr-codes/aula_D026.png" alt="Sign with the QR code of the stop Aula D026" width="200"><br>`aula_D026` | <img src="public/qr-codes/hemisfeer.png" alt="Sign with the QR code of the stop Hemisfeer" width="200"><br>`hemisfeer` | <img src="public/qr-codes/aula_D080.png" alt="Sign with the QR code of the stop Aula D080" width="200"><br>`aula_D080` |
| <img src="public/qr-codes/aula_D140.png" alt="Sign with the QR code of the stop Aula D140" width="200"><br>`aula_D140` | <img src="public/qr-codes/leslokaal_D132.png" alt="Sign with the QR code of the stop Leslokaal D132" width="200"><br>`leslokaal_D132` | <img src="public/qr-codes/restaurant.png" alt="Sign with the QR code of the stop Restaurant" width="200"><br>`restaurant` | <img src="public/qr-codes/aula_D180.png" alt="Sign with the QR code of the stop Aula D180" width="200"><br>`aula_D180` |
| <img src="public/qr-codes/coffee_lounge.png" alt="Sign with the QR code of the stop Coffee lounge" width="200"><br>`coffee_lounge` | <img src="public/qr-codes/rivierlokaal_D154.png" alt="Sign with the QR code of the stop Rivierlokaal D154" width="200"><br>`rivierlokaal_D154` | <img src="public/qr-codes/rivierlokalen_D220.png" alt="Sign with the QR code of the stop Rivierlokalen D220" width="200"><br>`rivierlokalen_D220` | <img src="public/qr-codes/bibliotheek.png" alt="Sign with the QR code of the stop Bibliotheek" width="200"><br>`bibliotheek` |
| <img src="public/qr-codes/leslokaal_C004.png" alt="Sign with the QR code of the stop Leslokaal C004" width="200"><br>`leslokaal_C004` | <img src="public/qr-codes/leslokaal_C104.png" alt="Sign with the QR code of the stop Leslokaal C104" width="200"><br>`leslokaal_C104` | <img src="public/qr-codes/atrium.png" alt="Sign with the QR code of the stop Atrium" width="200"><br>`atrium` | <img src="public/qr-codes/leslokaal_C204.png" alt="Sign with the QR code of the stop Leslokaal C204" width="200"><br>`leslokaal_C204` |

Also try:

- **Unknown code:** scan any other QR code. The app says that it does not belong to the tour, and the phone does not vibrate.
- **Torch:** press the torch button at the top of the scanner (not available in a browser).
- **No permission:** refuse the camera. The app explains why it needs the camera, and **Code manueel invoeren** still works: type the code of a sign, for example `atrium`.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- SETTINGS SCREEN -->
## Settings Screen

Go to **Rondleiding** and press your name or the gear icon at the top to open **Instellingen**. There you can:

- change your full name
- change your password, after entering your current password
- turn **Trillen bij scannen** (vibrate on scan) on or off; this choice is saved on the device
- delete your account and your progress

> Please do not change the password of the test account or delete it. Register your own account to test those two.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ADF AND AGENTS -->
## ADF and Agents

Features are built with three AI agents, based on ADF Core v1.3. Each agent does one step and writes down its result.

| Agent | What it does | Output in `.adf/features/{feature-id}/` |
|-------|--------------|--------|
| [`features`](.github/agents/features.agent.md) | Describes a feature as small stories with acceptance criteria | `feature.md` |
| [`develop`](.github/agents/develop.agent.md) | Builds one approved story | `development-summary.md` |
| [`test`](.github/agents/test.agent.md) | Tests the story with Cypress | `test-results.md` |

See [HowToUse.md](.adf/HowToUse.md) for the workflow, [project-context.md](.adf/project-context.md) for the project rules and [test-plan.md](.adf/test-plan.md) for the test plan.

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- PROJECT STRUCTURE -->
## Project Structure

```
.adf/                 # Project context, features and test plan of the agents
.github/agents/       # The features, develop and test agents
app/                  # Screens & routing (expo-router, file-based)
  (app)/              # Screens that require login
src/
  components/         # App components (Button, Footer, StepList, ...)
    primitives/       # Reusable UI primitives + Storybook stories
  constants/          # Colors and other constants
  lib/                # Supabase client, secure storage and vibration setting
  services/           # All Supabase calls (account, stops and visits)
  state/              # Zustand stores
  types/              # TypeScript types
cypress/              # End-to-end tests
public/               # Static web assets (icons, signs with the QR codes, manifest, service worker)
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ROADMAP -->
## Roadmap

The deadlines are in [IDEA.md](IDEA.md).

- [x] Landing page
- [x] Explanation page with footer navigation
- [x] Supabase setup
- [x] Login and registration
- [x] QR code scanning
- [x] Room pages
- [x] Progress per visitor and tour completion page
- [x] Reopening visited stops
- [x] Account deletion
- [x] Settings screen: change name and password, vibrate on scan

<p align="right">(<a href="#readme-top">back to top</a>)</p>



### Top contributors:

<a href="https://github.com/SenneDerom/MobileApplications_project/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=SenneDerom/MobileApplications_project" alt="contrib.rocks image" />
</a>

> **Note:** This repository is hosted on my school GitHub account ([@SenneDerom](https://github.com/SenneDerom)),
> but I commit with my personal GitHub account ([@Senne-Derom](https://github.com/Senne-Derom)) so the
> contributions also show on my personal profile. Both accounts belong to me, Senne Derom.



<!-- CONTACT -->
## Contact

Senne Derom - senne.derom@student.ucll.be

Project Link: [https://github.com/SenneDerom/MobileApplications_project](https://github.com/SenneDerom/MobileApplications_project)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- ACKNOWLEDGMENTS -->
## Acknowledgments

* [UCLL](https://www.ucll.be/)
* [Expo Documentation](https://docs.expo.dev/)
* [Best-README-Template](https://github.com/othneildrew/Best-README-Template)

<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- MARKDOWN LINKS & IMAGES -->
[contributors-shield]: https://img.shields.io/github/contributors/SenneDerom/MobileApplications_project.svg?style=for-the-badge
[contributors-url]: https://github.com/SenneDerom/MobileApplications_project/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/SenneDerom/MobileApplications_project.svg?style=for-the-badge
[forks-url]: https://github.com/SenneDerom/MobileApplications_project/network/members
[stars-shield]: https://img.shields.io/github/stars/SenneDerom/MobileApplications_project.svg?style=for-the-badge
[stars-url]: https://github.com/SenneDerom/MobileApplications_project
[Expo-badge]: https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white
[Expo-url]: https://expo.dev/
[ReactNative-badge]: https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[ReactNative-url]: https://reactnative.dev/
[React-badge]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://react.dev/
[TypeScript-badge]: https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white
[TypeScript-url]: https://www.typescriptlang.org/
[ExpoRouter-badge]: https://img.shields.io/badge/Expo_Router-000020?style=for-the-badge&logo=expo&logoColor=white
[ExpoRouter-url]: https://docs.expo.dev/router/introduction/
[Zustand-badge]: https://img.shields.io/badge/Zustand-443E38?style=for-the-badge&logo=react&logoColor=white
[Zustand-url]: https://zustand.docs.pmnd.rs/
[Storybook-badge]: https://img.shields.io/badge/Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white
[Storybook-url]: https://storybook.js.org/
[Cypress-badge]: https://img.shields.io/badge/Cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white
[Cypress-url]: https://www.cypress.io/
