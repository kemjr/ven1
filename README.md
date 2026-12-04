# Lander (2 pages, static, for Vercel)

All files sit in one flat folder (no subfolders), so GitHub drag-and-drop upload works.

Every screen has the same plain name in `config.js` (text), the HTML/JS (layout) and `styles.css` (look). Look for banner comments like `===== step-1-intro =====`.

## Screen map

| Screen | Text (`config.js`) | Layout (file + block) | Styles (`styles.css` block) |
|---|---|---|---|
| page-1-open-in-browser | `page-1-open-in-browser` | `index.html` → `page-1-open-in-browser`; pop-out logic in `open-in-browser.js` | `page-1-open-in-browser` |
| step-1-intro | `step-1-intro` | `offer.html` → `step-1-intro`; start-button logic in `quiz.js` → `step-1-intro` | `step-1-intro` |
| step-2-question-1 | `step-2-question-1` (shared button labels: `quiz`) | `offer.html` and `quiz.js` → `step-2-question-1` (shares `#slideQ` with the other questions) | `quiz-card` (shared chrome) + `step-2-question-1` (2x2 tiles) |
| step-3-question-2 | `step-3-question-2` (shared button labels: `quiz`) | `offer.html` and `quiz.js` → `step-3-question-2` | `quiz-card` + `step-3-question-2` / `step-4-question-3` / `step-5-question-4` (radio rows) |
| step-4-question-3 | `step-4-question-3` (shared button labels: `quiz`) | `offer.html` and `quiz.js` → `step-4-question-3` | same as step-3-question-2 |
| step-5-question-4 | `step-5-question-4` (shared button labels: `quiz`) | `offer.html` and `quiz.js` → `step-5-question-4` | same as step-3-question-2 |
| answer-popup | `answer-popup` | `offer.html` and `quiz.js` → `answer-popup` | `answer-popup` |
| calculating | `calculating` | `offer.html` and `quiz.js` → `calculating` | `calculating` |
| result-card | `result-card` (the offer link is `CTA_URL` at the top) | `offer.html` and `quiz.js` → `result-card` | `result-card` |
| loading-redirect | `loading-redirect` (delay is `REDIRECT_DELAY_MS` at the top, in milliseconds) | `offer.html` and `quiz.js` → `loading-redirect` | `loading-redirect` |

Colors, fonts and spacing variables are in the `tokens` block at the top of `styles.css`. The sweeping CTA button and the spinner also live there, because more than one screen uses them.

## Logo
`logo.png` (top-level) is a plain placeholder shown in the logo spot at the top of page 1 and page 2. Replace it with your own image under the same name (square works best, e.g. 256x256). Use your own brand, not another company's logo.

## How it works
- **Page 1** (`/`): Continue opens `/offer` in Safari (iPhone, `x-safari-https://`) or the default browser (Android, `intent://`) instead of TikTok's in-app browser. No visible fallback; if the pop-out doesn't fire within ~1.5s, it just goes to `/offer` normally. URL parameters (like `ttclid`) are passed along.
- **Page 2** (`/offer`): intro → 4-step quiz (progress bar, confirmation card after each pick) → "calculating" screen with checklist and confetti → final card. The final button shows a short loading screen, then redirects to `CTA_URL`.

## Deploy
1. Create a GitHub repo and drag in all the files from the zip (keep them at the top level).
2. Vercel → Add New Project → import the repo → Deploy. No framework or build step.

## Keep it honest
Describe what people actually get, and keep the copy free of promised cash amounts or prizes, countdown timers and fake scarcity, and other companies' names, logos and colors. That's what gets ad and affiliate accounts banned.
