# Patch Notes

## 17 Dec 2026 (Manasi)

- Added up-down arrow key navigation for up-down chevron buttons
- Changed the basepath to /csat/annual-survey
- Auto focus removed from text inputs
- Removed cmd + enter text from last question
- Fixed the gap above the error messages for single select options & scaled options
- Changed the placeholder to 'Optional' only for mobile view 


## 16 Dec 2026 (Manasi)

- Animation fixes to avoid the question overlap issue that was happening to safari
- Dropdown: Tab highlights Select from list on Safari the same way as Chrome, then Enter opens the list
- Desktop only, under the dropdown: ⇥ + Enter on Mac and Tab + Enter on Windows. Hidden on phones
- Sending classnames to the tiles options so that we can send different font sizes for each
- Choicelabel component added

## 15 Dec 2026 (Manasi)

- Added shadcn Kbd shortcuts: letter keys select tiles, number keys select a scale, Shift + Enter adds a line break (desktop only)
- Submit shows ⌘ + Enter on Mac and Ctrl + Enter on Windows, next to the button
- Select-all questions use tiles; a selected tile keeps a teal border and a teal letter
- Single choice, scale, and dropdown move to the next question on select; multi-select stays until Enter
- Questions slide up and down. On desktop the arrows and Contact us move with them only when the page height changes
- Long questions scroll the whole page with the scrollbar hidden, starting under the header

## 14 Dec 2026 (Manasi)(2)

- Green color hex is changed to #13A28F as previous one was not same in globals
- For mobile moved the Question-option closer to header & moved the up down buttons closer to Contact us text

## 14 Dec 2026 (Manasi)

- Welcome and thank you: logo sits the same distance from the top as Contact us does from the bottom (16px mobile, 68px desktop)
- Mobile welcome and thank you background matched to the Figma wave and wash; desktop background unchanged
- Mobile thank you: space under the title matches the space above the button, and that block is centered on the screen
- UI fixes on the welcome and thank you screens: padding and vertical spacing
- Mobile background and thank-you centering; desktop only got the matching top and bottom inset

## 11 Dec 2026 (Manasi)(2)

- Persisted in-progress survey state in sessionStorage so a refresh keeps screen, step, and answers
- Polished mobile & desktop survey layout (progress, padding, wave background, question centering, thank-you spacing)
- Fixed mobile dropdown (opens below, first tap selects) and left-aligned 1–10 scale with the question
- Wired responses to Google Apps Script / Sheet and fixed blank screen on pasted URL load

## 11 Dec 2026 (Manasi)

- Project initialised & added shadcn components used for building Annual Feedback survey form
- Created custom UI components that can be used for different types of questions
- Used those into AnnualSurveyForm into /clientsurvey to build the form