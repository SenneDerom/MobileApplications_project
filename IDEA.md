# Campus Connect: App Idea

Campus Connect is a mobile app for visitors of the UCLL open days. It lets them explore the
campus at their own pace. During the open day, signs around the campus have QR codes on them.
Scanning one with the app shows information about the study programme (opleiding) that belongs
to that spot. The codes can be scanned in any order, and visitors can pause the tour and
continue later that day.

## Target audience

- **Future students** (mainly final-year secondary school pupils) who visit the campus during
  the open days.
- **Parents and companions** who come along to the open day.

## Personas

These are fictional visitors. They are based on the target audience above, not on interviews.

### Lotte, 17, final-year secondary school pupil

- **Situation:** visits the open day with two friends and is choosing between two programmes.
- **Goals:** see the classrooms she would use, and find out quickly what happens there.
- **Frustrations:** a guided tour goes too slowly and she cannot skip what does not interest her.
- **Phone use:** always has her phone in her hand and scans QR codes without thinking.
- **What the app gives her:** a tour in any order, short texts for each room and an overview of
  what she has already seen.

### Marc, 49, father of a future student

- **Situation:** comes along with his son, who walks ahead to an info session.
- **Goals:** get to know the campus on his own, and take a break without losing his progress.
- **Frustrations:** apps that do not explain what to do, and buttons that are hard to find.
- **Phone use:** uses his phone for messages, email and maps.
- **What the app gives him:** a page that explains the tour in four steps, one clear scan button
  and progress that is saved in his account.

### Samira, 19, wants to change to another programme

- **Situation:** visits the open day alone. She has low vision and uses enlarged text on her phone.
- **Goals:** visit the campus independently, without asking for help at every sign.
- **Frustrations:** small grey text, and apps that break when the text is larger.
- **Phone use:** uses large text and sometimes a screen reader.
- **What the app gives her:** clear contrast, a layout that works with enlarged text, screen reader
  labels, a vibration when a stop is recognised and a way to type the code by hand.

## What am I going to build? (roadmap)

| Done | Feature | Deadline |
| :-: | --- | --- |
| ✅ | Landing page with intro and buttons to register or log in | 30 October 2026 |
| ✅ | Explanation page ("Hoe werkt het?") with footer navigation | 3 November 2026 |
| ✅ | PWA version online | 10 November 2026 |
| ✅ | Supabase setup: a running database with the rooms and their QR codes | 27 November 2026 |
| ✅ | QR code scanning with the phone camera | 6 December 2026 |
| ✅ | Room pages: the information shown after scanning a QR code | 9 December 2026 |
| ✅ | Login and registration | 16 December 2026 |
| ✅ | Progress tracking: show which stops are visited, so the tour can be paused and continued later | 23 December 2026 |
| ✅ | Style rules: colours, Work Sans fonts and layout rules in [project-context.md](.adf/project-context.md) and `src/constants/`, so every new page follows the same patterns | 26 December 2026 |
| ✅ | Completion page and reopening visited stops | 28 December 2026 |
| ✅ | Accessibility: screen reader labels, enough colour contrast and support for enlarged text | 29 December 2026 |
| ✅ | Settings screen: change name and password, vibrate on scan, delete the account | 30 December 2026 |
| ⏳ | User testing: let a few real users (parents and fellow students) try the tour, note the pain points and improve the design | 2 January 2027 |
| ⏳ | Final version submitted | 3 January 2027 |

## Competitors

- **Guided tours during the open day:** students and staff show visitors around. They give a
  personal touch, but visitors have to follow a fixed route at the group's pace.
- **The UCLL website and digital info sessions:** they contain all the programme information,
  but have no link to the physical campus.
- **Generic QR code scanners** (e.g. the phone's built-in camera) that open a web page:
  they work for one-off links, but have no tour, no overview and no progress tracking.

**What makes Campus Connect different:** it combines the physical campus with programme
information in a self-guided tour that visitors can follow in any order and at their own pace
during the open day, without having to wait for or follow a guided tour.
