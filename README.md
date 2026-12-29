# Three-Question Quiz (EdBytes FSD-03)

A clean, responsive three-question quiz web application built with vanilla HTML, CSS, and JavaScript using the official EdBytes **TASK-FSD-03** starter pack.

## Project Overview

This project implements an interactive educational quiz that reads the exact three-question array supplied in the starter pack, displays one question at a time, validates each selected answer with immediate feedback, prevents duplicate scoring on the same question, and presents a clear final results summary out of 3.

- **Live Demo:** https://sarvesh1209-06.github.io/edbytes-fsd-task-3-three-question-quiz/
- **Source Repository:** https://github.com/Sarvesh1209-06/edbytes-fsd-task-3-three-question-quiz

## Features

- **Uses supplied question data:** Reads the original `questions` array directly from the starter pack without altering or hardcoding separate answers.
- **Single-question flow:** Shows one question at a time with interactive answer buttons (`A`, `B`, `C`), a progress badge (`Question 1 of 3`), and a subtle progress bar.
- **Immediate answer feedback:** Displays `Correct!` or `Incorrect! The correct answer is ...` along with subtle green/red button highlighting.
- **Duplicate-click protection:** Uses an `answered` guard and disables all answer buttons after the first selection so each question is scored only once.
- **Unanswered guard:** Clicking **Next question** before choosing an option shows a clear inline reminder and does not advance.
- **Final results summary:** After Question 3, hides the question view cleanly and displays the score out of 3, correct count, incorrect count, a tailored completion message, and a **Restart quiz** button.
- **Safe rendering & accessibility:** Renders question and answer text with `textContent`, uses semantic headings and `role="status"` live feedback, and maintains keyboard focus management.
- **Responsive layout:** Clean white-and-navy interface designed to work smoothly from desktop down to `375px` mobile screens.

## Technologies Used

- HTML5 (semantic structure, accessible button groups, `role="status"` live region)
- CSS3 (CSS custom properties, Flexbox, Grid, responsive media query, visible focus states)
- Vanilla JavaScript (ES6+, DOM API)
- Zero external libraries or build steps

## Project Structure

```text
edbytes-fsd-task-3-three-question-quiz/
├── index.html          # Application markup for quiz and results panels
├── style.css           # Clean white-and-navy responsive styling
├── app.js              # Supplied question array, quiz state, validation, and scoring
├── README.md           # Project documentation
├── LICENSE.txt         # Starter pack CC0 1.0 license notice
├── START-HERE.md       # Official starter pack instructions
├── EXAMPLE-OUTPUT.md   # Starter pack target output notes
├── PASS-CHECKLIST.md   # Required checks checklist
└── guide.md            # Starter pack reference guide
```

## Installation & Running Locally

No package installation or build tools are required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Sarvesh1209-06/edbytes-fsd-task-3-three-question-quiz.git
   cd edbytes-fsd-task-3-three-question-quiz
   ```

2. Open `index.html` directly in a modern browser, **or** serve it locally:

   ```bash
   python -m http.server 4174 --bind 127.0.0.1
   ```

   Then visit `http://127.0.0.1:4174/`.

## Testing Details

All required scenarios were tested in a real browser against `http://127.0.0.1:4174/` with `0` console errors and `0` failed network requests:

| Test Scenario | Selections | Expected Result | Actual Result |
| :--- | :--- | :--- | :--- |
| All correct | `h1`, `CSS`, `7` | `3/3` (3 correct, 0 incorrect) | `3/3` (3 correct, 0 incorrect) — Pass |
| Mixed answers | `h1`, `SQL`, `7` | `2/3` (2 correct, 1 incorrect) | `2/3` (2 correct, 1 incorrect) — Pass |
| All incorrect | `p`, `C++`, `5` | `0/3` (0 correct, 3 incorrect) | `0/3` (0 correct, 3 incorrect) — Pass |
| Duplicate clicks | Clicked disabled `h1` & `p` after selecting `h1` | Counted once; score unchanged | Buttons disabled, score stayed `3/3` — Pass |
| Unanswered Next | Clicked **Next question** on Q1 before choosing | Stay on Q1 with reminder | Remained on Q1 with inline prompt — Pass |
| Final question | Clicked **See results** after Q3 | Quiz hides; no Q4 shown | Results screen shown, quiz hidden — Pass |
| Mobile (`375px`) | Viewed results & Q1 at `375x812` | Full-width controls, no overflow | Clean stacked layout, zero overflow — Pass |

### Sample Results for Required Scenarios

- **All-correct run:** Score `3/3` — Correct answers: `3`, Incorrect answers: `0`, Message: *"Great work! You answered every question correctly."*
- **Mixed-answer run:** Score `2/3` — Correct answers: `2`, Incorrect answers: `1`, Message: *"Good job! You got most of the questions right."*

## What I Learned

I learned how to drive a multi-step quiz interface directly from a supplied data array, enforce single-answer scoring using both a state flag (`answered`) and disabled buttons, and separate the question view from the final results view cleanly so users get accurate feedback and clear score totals without stray UI elements.
