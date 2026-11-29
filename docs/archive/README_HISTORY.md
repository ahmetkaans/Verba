# README history (never read for a task)

Text removed from README.md because it no longer describes how things are. Kept for history only.

## Removed from "Check script": the PowerShell version of "Changing the script" and "Troubleshooting"

### Changing the script (AGENTS.md rule 13)

1. **Save the current report first:** `... -All | Set-Content before.txt` in a scratch folder (not in the project).
2. **Make the change.** A new check takes the next free number (never 16 or 19, which stay with the reader, and never 27, which was added and removed once). Add it to `$CHECK_NAMES` and to the right line of `$REVIEW_MAP` in the script, so `-Checks` stays true. Decide error or warning: an error is a rule that has no exceptions.
3. **Add a test** for it in `test_check_questions.py`: a copy of a real quiz, broken in one way, that must give the new check number. (Change the Python script only: `check_questions.ps1` and `test_check_questions.ps1` are frozen as the oracle, see "The Python port".)
4. **Compare the reports:** `... -All | Set-Content after.txt`. They must be the same except for what you meant to change. If the real bank's report changes, say exactly what and why.
5. **Run the self-tests:** `python -I .gitignore/tools/test_check_questions.py` (a few seconds). Every test must say PASS and the last line `Self-tests: 77 passed, 0 failed` (the number grows with each new test).
6. **Update this guide** (commands, the checks, the expected result), the script's header, "Testing", and the file map (rule 12), and tell the owner.

Rules for editing the file: keep it pure ASCII (Windows PowerShell 5.1 misreads non-ASCII characters in a script saved without a BOM, so "·", "—" and the curly quotes are written as character codes, `[char]0x00B7` and so on). A function that can return a single item must be called as `@(Get-Something)`; without `@()`, PowerShell turns a one-item list into the item itself, and the script then reads the first LETTER of a word (this once made *includes* look like the pronoun *I*, and silently skipped checks on forms like *laughs*).

### Troubleshooting

- **"Variable reference is not valid" or similar parse errors:** in a double-quoted string write `"${name}:"`, not `"$name:"` (PowerShell reads `$name:` as a drive).
- **Odd matches of letters on this computer:** Windows here uses Turkish settings. A case-insensitive pattern (`-match`) can treat `i` and `I` specially, and a pattern like `[^\x00-\x7F]` can match ordinary letters. Use `-cmatch` or `ToLowerInvariant()` when letters matter.
- **A table with number keys gives wrong rows:** an ordered table with numbers as keys is read by position; use a list of pairs.
- **It is slow:** it takes about 9 seconds for 32 quizzes, so the whole bank would take minutes later. Use `--only` with a theme.
- **"not valid JSON":** a missing comma or an unescaped quote in the bank or in a draft; the message shows where PowerShell stopped.
- **"no ORG_<LEVEL>_WORDS.md found: word checks skipped":** the word file for that level is missing or misnamed.

## README.md before the stage 6 rewrite, word for word

~~~~
# Verba
I have a dream so close.

A language-learning quiz game in plain files with no build step: the page is [game/index.html](game/index.html) and its look is in [game/css/](game/css/); open the page in a browser. (The questions and word meanings are in [game/data/](game/data/) and all the code in [game/js/](game/js/).) The only external resource is the Inter font from Google Fonts (optional: the system font is used when it can't load).

The game is called **Verba** (owner's decision, 2026-11-19). Texts the owner has not named are still lorem ipsum (mostly questions and the topic names of other levels); the approved screen and pop-up texts are listed in docs/DESIGN_STATUS.md.

The visual design ("clean study app", level colors, dark mode, motion, sound) is documented in [docs/DESIGN.md](docs/DESIGN.md) (components: [docs/DESIGN_COMPONENTS.md](docs/DESIGN_COMPONENTS.md)). Agents must read [AGENTS.md](AGENTS.md) first. What changed and when is listed in [CHANGELOG.md](CHANGELOG.md).

**What is in this folder** (in plain words):

```
Verba/
├── game/             the game itself: open game/index.html to play
│   ├── index.html    the page: only the screens and the list of files to load
│   ├── css/          how it looks (7 files)
│   ├── js/           how it works (one job per file; each starts with a note saying what it gives and needs)
│   └── data/         the questions and the word meanings (one file per theme, one per level)
├── README.md         this page
├── docs/FILE_MAP*.md         three docs: the file map for helpers
├── docs/DESIGN.md         how the game looks and sounds
├── docs/DESIGN_COMPONENTS.md  how each button, pop-up and card looks
├── docs/DESIGN_STATUS.md     the design status, the fixed names and approved texts
├── AGENTS.md         the working rules for helpers (a short index)
├── docs/ADDING_QUESTIONS.md  the recipe for writing questions: what to read, the shapes, the steps and checks
├── docs/QUESTION_METHOD.md   the question method for every level: level rule, level settings, step order
├── docs/CHECK_SCRIPT.md      the guide of the question check script
├── docs/GAME_*.md            three docs: screens and play rules; history and results; language, theme and sound
├── docs/QUESTION_*.md        five docs: question types, question bank, grammar method, lessons, review workflow
├── docs/DECISIONS.md         the owner's confirmed decisions
├── docs/ROADMAP.md           what is planned, built or still open
├── docs/             RULES_FULL.md: the full text of the working rules
├── CHANGELOG.md      what changed and when, in plain language
├── LICENSE           the licence: all rights reserved; playing on the official website is allowed (English and Turkish)
└── .gitignore/       private, only on the owner's PC, never uploaded: checks and tools, drafts, word lists,
                      plans, and the old single-file version of the game
```

## Where things are
Sections that left this page keep their headings. A pointer or code comment that still says README means the doc here.

| Section | File |
|---|---|
| File map: the task table (A), docs (C), change together (E), keeping it true (F) | `docs/FILE_MAP.md` |
| File map B: the page, the css, data and code files | `docs/FILE_MAP_GAME.md` |
| File map D: other files | `docs/FILE_MAP_OTHER.md` |
| Check script | `docs/CHECK_SCRIPT.md` |
| Screen flow, State, Scoring algorithm, Timer and time-out algorithm, Answer feedback | `docs/GAME_SCREENS.md` |
| History, Overall result, Tips | `docs/GAME_RESULTS.md` |
| Language (English / Turkish); Theme, sound and confetti (with Word audio) | `docs/GAME_LANGUAGE_AND_LOOK.md` |
| Question types (typed and SmartBoard Fill, Matching, shuffling) | `docs/QUESTION_TYPES.md` |
| Content (questions): question bank, glossary, word lists, repetition | `docs/QUESTION_BANK.md` |
| Question content method: targets, plans, writing, theme notes | `docs/QUESTION_METHOD.md` |
| Workflow: draft → review → write; Review checklist; Open questions of the method | `docs/QUESTION_WORKFLOW.md` |
| Confirmed decisions | `docs/DECISIONS.md` |
| Roadmap (with its Open questions and later ideas) | `docs/ROADMAP.md` |
| Design language, components, status | `docs/DESIGN.md`, `docs/DESIGN_COMPONENTS.md`, `docs/DESIGN_STATUS.md` |

## How to play

**You need the whole `game` folder.** Nothing to install, no account.

1. On GitHub, click the green **Code** button, then **Download ZIP**.
2. Unzip the downloaded file.
3. Open `game/index.html` with your browser (Chrome, Edge, Firefox or Safari): double-click it, or drag it into a browser window.

- The game works on **phones and computers**.
- Works **offline**, too: without internet, the game uses your device's own font instead of Inter.
- Your settings (language, theme, sound, the same-duration switch, SmartBoard mode and Trick or Treat) are remembered in that browser. Open them with the **gear button** in the top corner.

**Play online:** https://ahmetkaans.github.io/Verba/ (nothing to download).

## Configuration

All tunable numbers are in the `CONFIG` object in `js/config.js`:

| Key | Value | Meaning |
|---|---|---|
| `DIFFICULTIES[].seconds` | Easy 60, Medium 45, Hard 30, Very Hard 20 | per-question time with the switch OFF |
| `DIFFICULTIES[].weight` | Easy 1, Medium 2, Hard 3, Very Hard 4 | how much a finished play of this difficulty counts in the overall result (a harder quiz counts more; owner's choice 2026-11-07; the History screen will say these numbers) |
| `SAME_DURATION_SECONDS` | 60 | per-question time for every difficulty with the switch ON |
| `TIMER_TICK_MS` | 100 | how often the quiz timer is redrawn, in milliseconds |
| `QUESTIONS_PER_QUIZ` | 8 | |
| `POINTS_CORRECT` | 12.5 | added on a correct answer (8 × 12.5 = 100) |
| `POINTS_INCORRECT` | 6 | subtracted on an incorrect answer |
| `EXTENSION_SECONDS` / `EXTENSION_PENALTY` | 10 / 10 | time-out extension: +10 s for −10 points |
| `SCORE_MIN` / `SCORE_MAX` | 0 / 100 | clamp, applied **only on the results screen** |
| `UNGRADED_TYPES` | `[]` | types that give/take no points (none: Matching is graded) |
| `MC_OPTIONS`, `MATCH_PAIRS`, `FILL_BANK_MIN/MAX` | 4, 4, 3–4 | question shape |
| `MC_MIN_OPTIONS` | 2 | grammar quizzes only: the fewest options of a Multiple Choice question |
| `MC_MAX_SAME_POSITION_IN_A_ROW` | 2 | the correct option is never in the same position more often in a row |
| `MATCH_MIN_QUESTIONS` / `MATCH_MAX_LOREM_QUESTIONS` | 2 / 4 | Matching quizzes have a variable length; lorem ones have 2–4 questions |
| `FILL_MISSPELLED_SHARE` | 0.5 | a misspelled Fill answer earns this share of `POINTS_CORRECT` (6.25), no penalty |
| `SPELL_EXACT_MAX_LENGTH` | 3 | answers up to this many letters must be typed exactly: no "misspelled" half points (owner's rule, 2026-11-01) |
| `SPELL_SHORT_MAX_LENGTH` | 5 | answers up to this many letters count as short |
| `SPELL_MAX_EDITS_SHORT` / `SPELL_MAX_EDITS_LONG` | 1 / 2 | allowed spelling differences for short / longer answers |
| `TIMER_LOW_RATIO` | 0.25 | timer bar pulses below this fraction |
| `TICK_LAST_SECONDS` | 5 | tick sound in the last N seconds (normal and extra time) |
| `CONFETTI_MIN_SCORE` | 80 | Multiple Choice, Fill, True or False: confetti when final score ≥ this |
| `CONFETTI_MIN_MATCH_SCORE` | 75 | Matching: confetti when final score ≥ this |
| `CONFETTI_COUNT` / `CONFETTI_MS` | 90 / 2800 | confetti pieces and duration |
| `AUDIO_FOLDER` / `AUDIO_EXTENSION` | `audio/` / `.mp3` | where the word recordings are (relative to `index.html`, or a full web address) and their file ending; the only place that knows the folder (`docs/GAME_LANGUAGE_AND_LOOK.md` "Word audio"); the file name is made by `wordAudioFile()` |
| `LOCKED_LEVELS` | `['A2', 'B1', 'B2', 'C1']` | the levels that ask for the developer password (level buttons, Word list level tabs, "Next exercise" into them); empty the list to open them all (`docs/DECISIONS.md`, "Locked levels") |
| `LOCKED_PARTS` | `[{ level: 'A1', category: 'grammar' }]` | single parts of an open level that ask for the same developer password (the category button, "Next exercise" into it; owner, 2026-11-25); empty the list to open them |
| `DEV_PASSWORD_HASH` | a short scrambled text | the developer password, scrambled by `devHash()` in `js/dev-lock.js` (the password itself is not written anywhere in the game or the docs). To change it: run `devHash('new password')` in the browser's console and paste the result here. A curtain, not security |
| `WELCOME_FINISHED_LEVELS` | `['A1']` | the welcome pop-up's last page: these level codes are shown solid, the others pale; change it together with the text `welcomeNoteFinished` when another level is finished |
| `HALLOWEEN_WALKER_DELAY_SECONDS` | 3 | Trick or Treat: the walker starts this long after the page opens (or after the Settings page is left, when the switch was turned on there) |
| `HALLOWEEN_WALKER_STOP_SECONDS` | 2.5 | it stops this long to look back |
| `HALLOWEEN_WALKER_SPEED` | 28 | walking speed in px per second, the same on every screen width (the speed of the approved demo; about 22 s for a pass on a 340 px phone, about 55 s on a 1280 px screen) |
| `HALLOWEEN_WALKER_TUGS_BEFORE_STOP` / `_TUGS_AFTER_STOP` | [2.5, 5.8] / [3.5, 8] | seconds (from the start / from walking on again) when it tugs the rope hard |
| `HALLOWEEN_WALKER_SINK_SECONDS` | 2.2 | sinking into the ground when a quiz starts (the quiz waits this long) |
| `HISTORY_MAX` | 500 | finished plays kept in the history; when it is full the oldest are dropped first |
| `HISTORY_PAGE_SIZE` | 10 | History screen: rows shown at first, and added by each press of "More" |
| `OVERALL_MIN_PLAYS` | 3 | overall result: with fewer plays than this in the shown view there is **no comment** under the number (one or two plays can't say whether to try harder quizzes; owner's fix, 2026-11-10) and the line "Play a few more quizzes for a fairer picture." shows |
| `OVERALL_COMMENT_BANDS` | [40, 60, 80, 95] | overall result: the comment changes at these whole scores (below 40, 40 to 59, 60 to 79, 80 to 94, 95 and up; the rounded score that is shown decides) |
| `OVERALL_RECENT_COUNT` | 10 | overall result: the "Recent plays" view uses this many of the newest finished plays (the totals keep exactly this many) |
| `TIPS_MAX` | 2 | tips: at most this many are shown at a time (the best priority first) |
| `TIPS_REVIEW_MIN_PLAYS` | 3 | tips: "review your mistakes" needs this many history plays with questions to review |
| `TIPS_TREND_MIN_PLAYS`, `TIPS_TREND_GAIN` | 20, 8 | tips: the good-news trend needs this many finished plays and the recent score this many points above the all-plays score |
| `TIPS_WELCOME_BACK_DAYS` | 3 | tips: "welcome back" after this many days without a play; a "new best" this old or older is not shown |
| `TIPS_RETRY_MIN_EARLIER`, `TIPS_RETRY_DROP` | 3, 25 | tips: retry needs this many earlier plays of that difficulty and the last play this many points below their average |
| `TIPS_BALANCE_MIN_PLAYS`, `TIPS_BALANCE_SHARE`, `TIPS_BALANCE_MIN_AVERAGE` | 10, 0.7, 70 | tips: the difficulty hint needs this many plays, this share of them in one difficulty (not Very Hard) and an average of at least this much in it |
| `TIPS_TYPE_MIN_PLAYS`, `TIPS_TYPE_SHARE` | 10, 0.6 | tips: the question type hint needs this many plays and this share of them in one question type |
| `TREE_CLOSE_MS` | 280 | how long the menu tree's close animation runs before the panel is hidden (matches the CSS, 0.28 s) |
| `LEVEL_GROUPS` | A: A1, A2; B: B1, B2; C: C1 | which levels sit in which group on the level screen (`id` + `levels`). The group headings, level names and the names of categories, types and difficulties are **texts**, so they live in `I18N` (English and Turkish), not here |

`CREDITS` holds the people shown in the Credits pop-up as `{ name, role }` (Ahmet Kaan Sarılarlı, Claude, Enes Miraç Ateş): the name is not translated, `role` is the text key of the tagline under it (`credits.ahmet`, `credits.claude`, `credits.enes` in `I18N`, both languages).

### Topics

- `TOPICS_BY_SECTION` holds real topic names per section, keyed `level|category` (e.g. `'A1|grammar'`). Array order = button order. Any number of topics is allowed.
- `DEFAULT_TOPICS` (10 lorem ipsum names) is used for every section without an entry.
- `getTopics(nav)` returns the right list. `renderTopicButtons()` rebuilds the topic grid each time a category is chosen; `breadcrumbParts()` also uses `getTopics()`.
- `nav.topic` is the topic's **index** in that list, so quiz keys (`quizKey()`, `QUESTION_BANK`) use the index. Don't reorder a section's topics after real questions are added for it.
- In the code every menu item at this step is a "topic". In the docs, Vocabulary items are called **vocabulary themes** and Grammar items **grammar topics**.
- Decided so far: **A1 Vocabulary** (15 vocabulary themes, in textbook order) and **A1 Grammar** (21 grammar topics); their words are in `ORG_A1_WORDS.md`. The A2 Vocabulary themes are named too. Which quizzes have real questions: see `docs/QUESTION_BANK.md`, "Content (questions)"; the others use lorem ipsum.

## Testing

AGENTS.md rule 6 lists what to check before handing over. Practical notes from building the Settings menu, Next exercise and the menu tree:
- **Saved settings need a real web address.** A preview of the file (a `data:` address, or a file shown as a snapshot) blocks `localStorage`, so language, theme, sound, same-duration and SmartBoard mode cannot be tested there. Start the private test server with `powershell -ExecutionPolicy Bypass -File .gitignore/tools/serve_test.ps1` (it serves the game folder, `game/`, at `http://localhost:8766/`; the older `serve.ps1`, which served only an `index.html` in the project folder, is retired and kept in `.gitignore/archive/tools/`), open that address, and stop the server when done (Ctrl+C, or end its PowerShell process). Clear the test storage afterwards (`localStorage.clear()` in the console). The server never serves a cached page, so a reload always shows the latest `index.html`. If it says the port is busy, an old server is still running: stop it (below) or start another with `-Port 8767` (then open that port). If it was started hidden (for example by an assistant), stop it with `Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*serve_test.ps1*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }`. The tool is private (in `.gitignore/tools/`) and only for testing; players never need it.
- **Hidden test buttons** (owner's request, 2026-11-07; **since 2026-11-19 the box is NOT shown and the code is KEPT on purpose: the owner will put a way to open it in a place other players cannot find easily, because they want to use it after publishing too; so do NOT delete `js/demo-data.js` before publishing, and do not call `initDemoData()` on load; call it from the future hidden place, or type `initDemoData()` in the browser console to see the box. Anyone who reads the page's code can find it: it is hidden, not secret, and it only changes the fake plays in that player's own browser**). Until then the box looked like this: a small box in the bottom right corner of every screen, marked "TEST ONLY", with the buttons **Add 15 random plays**, **Remove all test data** and **More** (`js/demo-data.js`). **More** (added 2026-11-10 at the owner's request, to test the tips carefully) folds open: a **Scenario** list (newBest, welcomeBack, retry, review, difficulty, type, trend, everything) with **Build**, which replaces the history and the totals with a clean set of plays that makes that tip apply (the plays follow the `CONFIG` thresholds, so they keep working if a number changes); **One play** (difficulty, question type, score) with **Add 1 play** (the totals are updated the way a real play does it; a score under 100 gets questions to review); **Newest play ... days old** with **Set** (changes the newest play in the history and in the totals, for welcome back and the age of a new best); and **Show tips and numbers**, a text panel with the saved numbers, which tips apply, which are shown (marked `*`) and the exact sentence of each in the current language (it calls `currentTips()` in `js/tips.js`, the same call the card will use). **A scenario saves your real history and totals first (`lg-demo-backup`, once), and Remove all test data puts them back.** The plays are made from real quizzes with random scores, missed questions (real questions and explanations), some quit plays, dates within the last 30 days; they go through the game's own saving functions, the list is kept newest first by date, and the overall result totals are built again from the list. Every fake play carries `demo: true`, so **Remove all test data takes out only the fake plays and keeps real ones**. **The helper is NOT to be removed before publishing (owner's decision, 2026-11-19).** If the owner ever asks to remove it for good: delete `game/js/demo-data.js`, its script tag in `game/index.html`, its row in the banner table of the file map, the play-through test sections "Demo data (temporary test buttons)" and "Demo data: scenarios, one play, days, the panel", and this bullet; then run the file map check and the play-through test. Note for the "Clear history" button later: `saveHistory([])` writes nothing for an empty list (its loop never runs), so an empty list must be saved another way (the helper removes the key).
- **Play-through test** (built 2026-11-02, step 0 of the folder split plan): `powershell -ExecutionPolicy Bypass -File .gitignore/tools/serve_test.ps1` serves the project folder (or another one with `-Root <folder>`) at `http://localhost:8766/` and, when the address ends in `?playtest`, adds the test (`.gitignore/tools/playthrough.js`) to the page; the files on disk are never changed. About 6 seconds after the page loads, `window.__playtest.summary` holds the result; the expected result today is **1163 passed, 0 failed** (1163 on 2026-11-25 after the three stale parts were refreshed: the locked-level pop-up of A2 to C1 with its password field, the Next exercise into a locked level, the Word list without the question type buttons, and the welcome pop-up of a first visit; the count dropped from 1175 because the old gray-theme checks only run while a theme is still lorem ipsum, and all 15 A1 themes are written; 1175 passed on 2026-11-23 after the stale sections were rewritten for the Settings page, the Word list side tabs, the top bar that keeps every button, the hidden test box and the 14 written themes; it had drifted to 1100 passed, 15 failed; 1180 passed on 2026-11-17 after the switch was replaced by the question type buttons; 1174 after the Word list redesign; 1165 the same day, after the two `vocabulary lists` sections were added; 1132 on 2026-11-15; the number changes a little when a theme is written), with no errors in the browser console (the number grows with the tests; on some runs the Halloween walker timing check fails by a few milliseconds, "2.989 s instead of 3 s", which is a known timing flake, not a bug; it happens when the Browser pane of the desktop app is hidden, because a hidden page runs its timers slower: show the pane and run the test again, and it passes, 1132 of 1132 on 2026-11-17). The test finds the first theme that is still lorem ipsum by itself (the name LOREM at the top of the test file), so writing a new theme needs no change to it. It plays Multiple Choice, True or False, typed and tapped Fill in the Blanks and Matching (right, wrong and misspelled answers) on real and placeholder quizzes, and checks the scores, the timer, time-out, extra time, game over, Quit, Next exercise, the language and theme switches, same duration, Settings, Credits, the menu tree and the menu buttons, the gray "not finished" buttons with their pop-up (in the menus and in Next exercise), and the Trick or Treat Halloween theme with its walker (switch, grayed Theme row, Turkish texts, one pass, menu changes, sinking when a quiz starts, no second pass), and the Word list (two sections: the lists of all 15 A1 themes compared with an independent union of the words of their quizzes plus a made-up bank, and the screen with real button clicks: the topic rows with their counts, the tabs (click and keys; the button at the end and the four question type buttons it showed were removed on 2026-11-24, so those checks of the old test no longer apply), Back, a gray topic, Turkish). It uses only the game's global names, so it must work the same after the folder is split; run it before and after every split step. The test was checked on 2026-11-02 by breaking two things on purpose (a score and the extra-time penalty): it reported 10 failures. Stop the server like the first note above, with `'*serve_test.ps1*'` in the filter.
- **Checking a work folder** (a separate working copy of another branch): point the tools at it. `check_filemap.ps1 -Work <work>` (it finds the page, the css files and the notes there; the private files are still looked for in the main folder), `check_questions.py --html <work>\game\index.html`, and `serve_test.ps1 -Root <work>\game`. The self-tests (`test_check_questions.py`) always run from the main folder, because the private tools live only there.
- **Phone width:** use a 375px wide view (the preview's Mobile size) and reset it to desktop afterwards. Changing the size can reload the page, so set the state again. **The preview's phone view does not apply the page scale** (`initial-scale=0.9`, see docs/DESIGN.md "Phone page scale"): it lays the page out about 417px wide but shows it at full size, so the right edge looks cut off (header buttons, pop-ups) although a real phone shows everything. Do not report that as a bug and do not trust `innerWidth` there; judge sizes and wrapping, and ask the owner how it looks on a real phone (confirmed 2026-11-23: it fits).
- **Animations in previews:** the preview can run slower than a real browser, and a screenshot may catch a pop-up in the middle of its slide, so take a second screenshot before judging the final look. How smooth an animation feels can only be judged on a real device.
- **Reaching any screen quickly:** in the browser console, set `state.nav` and call `startQuiz()` or `showResults()` (with Trick or Treat on and the walker still on screen, `startQuiz()` first lets it sink and starts the quiz about 2.2 s later); the order of Next exercise can be tested with `getNextExercise(nav)` (all quizzes are visited once, in order).
- Run the question check (`python -I .gitignore/tools/check_questions.py`) after any change to questions or to the script; the expected result is 0 errors; read the warnings that `.gitignore/tools/questions/check_brief.py` lists as new (see `docs/CHECK_SCRIPT.md`, "Known warnings"). After changing the script itself, also run its self-tests (`python -I .gitignore/tools/test_check_questions.py`): every test must say PASS and the last line `0 failed` (same doc, "Changing the script").
- Run the file map check (`check_filemap.ps1`) after any structural change (a banner, function, id, doc heading or file added, removed, renamed or moved); the expected result is 0 errors and 0 warnings (see `docs/FILE_MAP.md`, "File map", F). It also reports function and constant names written in the docs that no longer exist in the code, so run it after editing docs that name code too. Its `-Lines` option prints the current line ranges.
- **Website check (every change must work in both ways: from the folder on a PC, offline, and on a website).** Before handing over any change to `game/`: (1) every link and path in the page and the files is relative and does not start with `/` (a site may live in a sub-address such as `ahmetkaans.github.io/Verba/`); (2) every file name in `game/` is lowercase and matches its script or link tag letter for letter (a PC ignores capital letters, a web server does not); (3) no `fetch`, no ES modules (`import`, `type="module"`), nothing that works only from a website or only from a folder; (4) no file or class names with `ad(s)`, `banner`, `sponsor`, `tracker` or `popup` (adblockers); (5) the only outside request is the Inter font; (6) the play-through test passes on the served folder (`serve_test.ps1`, a real web address) **and** the page opens by double-click from the folder (`file://`), with no console errors in either; (7) saved settings belong to the web address, so a new address starts fresh; (8) every local link in the page carries a version number (`?v=` and a fingerprint of the linked file): run `set_versions.py` after changing any file in `game/`, and `set_versions.py --check` must say OK before a commit. **Publishing (owner's decision, 2026-11-07): GitHub Pages**, with a small GitHub Actions workflow that uploads the `game/` folder on every push (no build; the folder layout stays as it is, because GitHub Pages serves only the repository root or `docs/` by itself). Cloudflare Pages was dropped because it is blocked in Turkey. **The old address `https://ahmetkaans.github.io/Verba/game/` (it worked while GitHub also showed the repository's `game` folder, and the owner used it on a phone) has no redirect: a redirect page for it was added and removed again on 2026-11-21 at the owner's request, so only the main address works when Pages uses the GitHub Actions source.** **The workflow (`.github/workflows/pages.yml`) was added on 2026-11-19.** The old condition "only after the temporary test buttons are deleted" no longer applies: the owner decided to keep the test buttons' code, hidden, in the published game (see Testing, "Hidden test buttons"). The owner switches Pages on once in the repository settings (Source: GitHub Actions); until then a push publishes nothing. `check_filemap.ps1` already checks lower case names of the code files and that the page loads every file; it does not check the other points, so read them yourself.

## Changelog

[CHANGELOG.md](CHANGELOG.md) lists every change in plain language, newest first, so friends and visitors can follow what was built. **With every commit, add one entry at the top:** its date, a short title and two or three simple sentences about what was added or changed (what a player or a reader would notice, not the code). Write the commit's short ID in brackets after the title; the commit that adds an entry cannot know its own ID, so the newest entry gets its ID in the next commit. Commit messages stay as they are (they list the details for developers).
~~~~
