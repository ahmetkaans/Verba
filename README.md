# Verba
I have a dream so close.

A language-learning quiz game in plain files with no build step. The page is [game/index.html](game/index.html): open it in a browser to play. Nothing is loaded from outside: the Inter font is in `game/fonts/` with its licence (the system font is used if it can't load). One exception: Google's sign-in code, loaded only when a player uses sign-in. The website also sends one visit count to GoatCounter (`GOATCOUNTER_URL`).

| What | Where |
|---|---|
| look | [game/css/](game/css/) |
| questions and word meanings | [game/data/](game/data/) |
| code | [game/js/](game/js/) |

The game is called **Verba** (owner). Texts the owner has not named are still lorem ipsum (mostly questions and the topic names of other levels). The approved screen and pop-up texts are listed in docs/DESIGN_STATUS.md.

- The visual design ("clean study app", level colors, dark mode, motion, sound): [docs/DESIGN.md](docs/DESIGN.md); components: [docs/DESIGN_COMPONENTS.md](docs/DESIGN_COMPONENTS.md).
- Agents must read [AGENTS.md](AGENTS.md) first.
- What changed and when: [CHANGELOG.md](CHANGELOG.md).

**What is in this folder** (in plain words):

```
Verba/
├── game/             the game itself: open game/index.html to play
│   ├── index.html    the page: only the screens and the list of files to load
│   ├── css/          how it looks
│   ├── js/           how it works (one job per file; each starts with a note saying what it gives and needs)
│   └── data/         the questions and the word meanings (one file per theme, one per level)
├── README.md         this page
├── docs/FILE_MAP*.md         three docs: the file map for helpers
├── docs/DESIGN.md         how the game looks and sounds
├── docs/DESIGN_COMPONENTS.md  how each button, pop-up and card looks
├── docs/DESIGN_STATUS.md     the design status, the fixed names and approved texts
├── AGENTS.md         the working rules for helpers (a short index)
├── docs/RULES_FULL.md        the full text of the working rules
├── docs/ADDING_QUESTIONS.md  the recipe for writing questions: what to read, the shapes, the steps and checks
├── docs/QUESTION_METHOD.md   the question method for every level: level rule, level settings, step order
├── docs/CHECK_SCRIPT.md      the guide of the question check script
├── docs/GAME_*.md            three docs: screens and play rules; history and results; language, theme and sound
├── docs/QUESTION_*.md        five more docs: question types, question bank, grammar method, lessons, review workflow
├── docs/DECISIONS.md         the owner's confirmed decisions
├── docs/ROADMAP.md           what is planned, built or still open
├── CHANGELOG.md      what changed and when, in plain language
├── LICENSE           the licence: all rights reserved; playing on the official website is allowed (English and Turkish)
└── .gitignore/       private, only on the owner's PC, never uploaded: checks and tools, drafts, word lists,
                      plans, and archived recordings and tools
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
- The **Dictionary** button looks up any word of the game while you type: its types, meanings, levels and sound.
- **My playlist** (the third button in the top bar): put games on a list with the round "+" on a difficulty card, play them in order, and see ticks for the finished ones. The list is saved in that browser. In **Student** mode a second tab, **Teacher's games**, opens a six-digit code (or a link ending in `#482913`) from a teacher; **Teacher** mode shows "Create code" to share a list. Codes need the share service (`CONFIG.GAMES_SERVICE_URL`); without it the game says it cannot reach the service.

**Play online:** https://verbagame.org/ (nothing to download).

## Configuration

All tunable numbers are in the `CONFIG` object in `js/config.js`:

| Key | Value | Meaning |
|---|---|---|
| `DIFFICULTIES[].seconds` | Easy 60, Medium 45, Hard 30, Very Hard 20 | per-question time with the switch OFF |
| `DIFFICULTIES[].weight` | Easy 1, Medium 1.25, Hard 1.5, Very Hard 2 | weight of a play in the overall result (owner); shown on History |
| `SAME_DURATION_SECONDS` | 60 | per-question time for every difficulty with the switch ON |
| `TIMER_TICK_MS` | 100 | how often the quiz timer is redrawn (ms) |
| `QUESTIONS_PER_QUIZ` | 8 | |
| `AWL` | 10; 60 s, 45 s | AWL questions and times (`js/awl.js`) |
| `CHILD` | see code | `js/child.js` |
| `PROMPT_*`, `QUIZ_FIT_*` | `js/config.js` | quiz text and screen size |
| `POINTS_CORRECT` | 12.5 | added on a correct answer (8 × 12.5 = 100) |
| `POINTS_INCORRECT` | 6 | subtracted on an incorrect answer |
| `EXTENSION_SECONDS` / `EXTENSION_PENALTY` | 10 / 10 | time-out extension: +10 s for −10 points |
| `SCORE_MIN` / `SCORE_MAX` | 0 / 100 | score limits |
| `UNGRADED_TYPES` | `[]` | types that give/take no points (none: Matching is graded) |
| `MC_OPTIONS`, `MATCH_PAIRS`, `FILL_BANK_MIN/MAX` | 4, 4, 3–4 | question shape |
| `MC_MIN_OPTIONS` | 2 | grammar quizzes only: the fewest options of a Multiple Choice question |
| `MC_MAX_SAME_POSITION_IN_A_ROW` | 2 | the correct option is never in the same position more often in a row |
| `MATCH_MIN_QUESTIONS` / `MATCH_MAX_LOREM_QUESTIONS` | 2 / 4 | Matching quizzes have a variable length; lorem ones have 2–4 questions |
| `FILL_MISSPELLED_SHARE` | 0.5 | a misspelled Fill answer earns this share of `POINTS_CORRECT` (6.25), no penalty |
| `SPELL_EXACT_MAX_LENGTH` | 3 | answers up to this many letters must be typed exactly: no "misspelled" half points (owner) |
| `SPELL_SHORT_MAX_LENGTH` | 5 | answers up to this many letters count as short |
| `SPELL_MAX_EDITS_SHORT` / `SPELL_MAX_EDITS_LONG` | 1 / 2 | allowed spelling differences for short / longer answers |
| `TIMER_LOW_RATIO` | 0.25 | timer bar pulses below this fraction |
| `WORD_SAY_DELAY_MS` | 650 | answer word |
| `TICK_LAST_SECONDS` | 5 | tick sound in the last N seconds (normal and extra time) |
| `CONFETTI_MIN_SCORE` | 80 | Multiple Choice, Fill, True or False: confetti when final score ≥ this |
| `CONFETTI_MIN_MATCH_SCORE` | 75 | Matching: confetti when final score ≥ this |
| `CONFETTI_COUNT` / `CONFETTI_MS` | 90 / 2800 | confetti pieces and duration |
| `AUDIO_FOLDER` / `AUDIO_EXTENSION` | `audio/` / `.mp3` | the folder of the word recordings (relative to `index.html`, or a full web address) and their file ending. The only place that knows the folder; file names come from `wordAudioFile()` (`docs/GAME_LANGUAGE_AND_LOOK.md` "Word audio") |
| `LOCKED_LEVELS` | `[]` | levels behind the developer password (`docs/DECISIONS.md`, "Locked levels") |
| `LOCKED_PARTS` | Grammar of A1 to B2 | single parts of an open level that ask for the same password (category button, "Next exercise"; owner); empty the list to open them |
| `DEV_PASSWORD_HASH` | a short scrambled text | the developer password, scrambled by `devHash()` in `js/dev-lock.js`; the password is written nowhere in the game or the docs. To change it: run `devHash('new password')` in the browser's console and paste the result here. A curtain, not security |
| `DICTIONARY_PAGE_SIZE` | 40 | Dictionary: results at first and per "More" |
| `DICTIONARY_RECENT` | 5 | Dictionary: recent words shown |
| `TEST_LIMITS` | see `js/config.js` | the limits of a teacher-made test: 3 to 20 questions, name 40 characters, question 300, explanation 200, option 60, 3 or 4 options, 4 pairs, 5 to 300 seconds, 20 000 characters in all |
| `GAMES_LIST_MAX` | 20 | the most games in My playlist or in the teacher's list (the share service allows the same) |
| `GAMES_LIST_CATEGORY_CODES` | `v`, `g` | the letter of each category in a game key such as `A2.v3.mc.2`; never change a letter once codes exist |
| `GAMES_SERVICE_URL` / `GAMES_SERVICE_TIMEOUT_MS` | the owner's Google Apps Script address / 10000 | the address of the share service (Google Sheet + Apps Script, code in the private `.gitignore/drafts/sheet_service/`; empty means codes answer "no service") and how long to wait for it |
| `WELCOME_FINISHED_LEVELS` | `['A1', 'A2', 'B1', 'B2', 'C1', 'AWL']` | the welcome pop-up's last page: these level codes are shown solid, the others pale; change it together with the text `welcomeNoteFinished` when another level is finished |
| `FOCUS_MAX` | 200 | Words you missed: the most words kept; the oldest go first |
| `ACH_*` | see `js/config.js` | Achievements: pop-up, sound, two limits |
| `HISTORY_MAX` | 500 | finished plays kept in the history; when it is full the oldest are dropped first |
| `SYNC_CHECK_MS`, `SYNC_PULL_MIN_MS`, `SYNC_MAX_WRITES` | 4000, 15000, 30 | Google sync: look for changes; pull again after; most saves in ten minutes |
| `ACCOUNT_DELETE_WAIT_MS` | 30000 | wait before "Delete my data" can be pressed |
| `GOATCOUNTER_URL` | verbagame.goatcounter.com | visit counting address; empty = off |
| `GOOGLE_SIGNIN`, `FIREBASE_SDK`, `FIREBASE` | false, gstatic 13.5.1, the project | sign-in for everyone (always on localhost); Google's code; the public web settings |
| `SYNC_HISTORY_MAX`, `SYNC_COUNTED_MAX` | 200, 600 | Google sync: games kept in the cloud copy; ids remembered as counted |
| `HISTORY_PAGE_SIZE` | 10 | History screen: rows shown at first, and added by each press of "More" |
| `OVERALL_MIN_PLAYS` | 3 | overall result: with fewer plays than this in the shown view there is **no comment** under the number, and the line "Play a few more quizzes for a fairer picture." shows (one or two plays can't say whether to try harder quizzes; owner) |
| `OVERALL_COMMENT_BANDS` | [40, 60, 80, 95] | overall result: the comment changes at these whole scores (below 40, 40 to 59, 60 to 79, 80 to 94, 95 and up; the rounded score that is shown decides) |
| `OVERALL_RECENT_COUNT` | 10 | overall result: the "Recent plays" view uses this many of the newest finished plays (the totals keep exactly this many) |
| `TIPS_MAX` | 2 | tips: at most this many are shown at a time (the best priority first) |
| `TIPS_REVIEW_MIN_PLAYS` | 3 | tips: "review your mistakes" needs this many history plays with questions to review |
| `TIPS_TREND_MIN_PLAYS`, `TIPS_TREND_GAIN` | 20, 8 | tips: the good-news trend needs this many finished plays and the recent score this many points above the all-plays score |
| `TIPS_WELCOME_BACK_DAYS` | 3 | tips: "welcome back" after this many days without a play; a "new best" this old or older is not shown |
| `TIPS_RETRY_MIN_EARLIER`, `TIPS_RETRY_DROP` | 3, 25 | tips: retry needs this many earlier plays of that difficulty and the last play this many points below their average |
| `TIPS_BALANCE_MIN_PLAYS`, `TIPS_BALANCE_SHARE`, `TIPS_BALANCE_MIN_AVERAGE` | 10, 0.7, 70 | tips: the difficulty hint needs this many plays, this share of them in one difficulty (not Very Hard) and an average of at least this much in it |
| `TIPS_TYPE_MIN_PLAYS`, `TIPS_TYPE_SHARE` | 10, 0.6 | tips: the question type hint needs this many plays and this share of them in one question type |
| `WORD_CARDS` | 60,380,360 | cards |
| `OPENING` | 850,350,260,1650 | the name at start: ms; the last is the longer "welcome back" of a signed-in player |
| `PAGE_SWAP` | 100, 260, 28, 6 | page change: out, in, step ms, steps |
| `QUIZ_MOTION` | see file | quiz motion: ms and px |
| `TREE_CLOSE_MS` | 280 | how long the menu tree's close animation runs before the panel is hidden (matches the CSS, 0.28 s) |
| `LEVEL_GROUPS` | A: A1, A2; B: B1, B2; C: C1 | which levels sit in which group on the level screen (`id` + `levels`). Group headings, level names and the names of categories, types and difficulties are **texts**, so they live in `I18N` (English and Turkish), not here |

`CREDITS` holds the people shown in the Credits pop-up as `{ name, role }` (Ahmet Kaan Sarılarlı, Claude, Enes Miraç Ateş). The name is not translated. `role` is the text key of the tagline under it (`credits.ahmet`, `credits.claude`, `credits.enes` in `I18N`, both languages).

### Topics

- `TOPICS_BY_SECTION` holds real topic names per section, keyed `level|category` (e.g. `'A1|grammar'`). Array order = button order. Any number of topics is allowed.
- `DEFAULT_TOPICS` (10 lorem ipsum names) is used for every section without an entry.
- `getTopics(nav)` returns the right list. `renderTopicButtons()` rebuilds the topic grid each time a category is chosen; `breadcrumbParts()` also uses `getTopics()`.
- `nav.topic` is the topic's **index** in that list, so quiz keys (`quizKey()`, `QUESTION_BANK`) use the index. Don't reorder a section's topics after real questions are added for it: saved and shared game codes use the topic's number too.
- In the code every menu item at this step is a "topic". In the docs, Vocabulary items are called **vocabulary themes** and Grammar items **grammar topics**.
- Decided so far: **A1 Vocabulary** (15 vocabulary themes, in textbook order) and **A1 Grammar** (21 grammar topics); their words are in `ORG_A1_WORDS.md`. The A2 Vocabulary themes are named too.
- Which quizzes have real questions: see `docs/QUESTION_BANK.md`, "Content (questions)". The others use lorem ipsum.

## Testing

AGENTS.md rule 6 lists what to check before handing over. The notes below are practical help.

### Teacher lists, offline
The share service is not needed to try the lists: run `py -I .gitignore/tools/share_fake_service.py 8787` and set `CONFIG.GAMES_SERVICE_URL` to `http://localhost:8787/` while testing (put it back before a commit). `py -I .gitignore/tools/test_share_service.py` tests the service; `.gitignore/tools/test_game_lists.html` is a browser test page for the list code and is opened by hand.

### Saved settings need a real web address
A preview of the file (a `data:` address, or a file shown as a snapshot) blocks `localStorage`, so language, theme, sound, same-duration and SmartBoard mode cannot be tested there.

1. Start the private test server. It serves the game folder `game/` at `http://localhost:8766/`:

```
py -I .gitignore/tools/serve_test.py
```

2. Open that address and test.
3. Clear the test storage afterwards (`localStorage.clear()` in the console).
4. Stop the server (Ctrl+C, or end its Python process).

- The server never serves a cached page, so a reload always shows the latest `index.html`.
- If it says the port is busy, an old server is still running: stop it, or start another with `--port 8767` and open that port.
- If it was started hidden (for example by an assistant), stop it with:

```
Get-CimInstance Win32_Process -Filter "Name='python.exe' OR Name='py.exe'" | Where-Object { $_.CommandLine -like '*serve_test.py*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
```

- The tool is private (in `.gitignore/tools/`) and only for testing; players never need it.

### Hidden test buttons
The owner's test helper is `js/demo-data.js`. The owner decided:
- The box is **not shown**, and the code is **kept on purpose**, also in the published game: the owner wants to use it after publishing.
- **Do not delete `js/demo-data.js`**, and do not call `initDemoData()` on load.
- The owner will later put a way to open it in a place other players cannot find easily. Until then, type `initDemoData()` in the browser console to see the box.
- It is hidden, not secret: anyone who reads the page's code can find it. It only changes the fake plays in that player's own browser.

The box sits in the bottom right corner of every screen, marked "TEST ONLY":

| Control | What it does |
|---|---|
| **Add 15 random plays** | adds fake plays |
| **Remove all test data** | takes out only the fake plays and keeps real ones; after a scenario it puts the saved real data back |
| **More** | folds open the controls below (made to test the tips carefully) |
| **Scenario** list + **Build** | replaces the history and the totals with a clean set of plays that makes that tip apply: newBest, welcomeBack, retry, review, difficulty, type, trend, everything |
| **One play** + **Add 1 play** | difficulty, question type and score; the totals are updated the way a real play does it; a score under 100 gets questions to review |
| **Newest play ... days old** + **Set** | changes the newest play in the history and in the totals (for welcome back and the age of a new best) |
| **Show tips and numbers** | a text panel: the saved numbers, which tips apply, which are shown (marked `*`) and each exact sentence in the current language |

- **A scenario saves your real history and totals first** (`lg-demo-backup`, once).
- Scenario plays follow the `CONFIG` thresholds, so they keep working if a number changes.
- Fake plays are made from real quizzes with random scores, missed questions (real questions and explanations), some quit plays, and dates within the last 30 days.
- They go through the game's own saving functions. The list is kept newest first by date, and the overall result totals are built again from it.
- Every fake play carries `demo: true`.
- "Show tips and numbers" calls `currentTips()` in `js/tips.js`, the same call the tips card uses.
- `saveHistory([])` writes nothing for an empty list, so an empty history is saved by removing the key (`clearHistory()` does this).

**Only if the owner asks to remove the helper for good:**
1. Delete `game/js/demo-data.js` and its script tag in `game/index.html`.
2. Delete its row in the banner table of the file map.
3. Delete the play-through test sections "Demo data (temporary test buttons)" and "Demo data: scenarios, one play, days, the panel".
4. Delete this section.
5. Run the file map check and the play-through test.

### Play-through test
Start the test server with the same command as above and open the address with `?playtest` at the end. `--root <folder>` serves another folder. The server adds the test (`.gitignore/tools/playthrough.js`) to the page; the files on disk are never changed.

- About 6 seconds after the page loads, `window.__playtest.summary` holds the result. There should be no errors in the browser console.
- Every check should pass. A failure is looked into before anything else; an outdated check is updated only when the new behavior is wanted.
- The number of checks changes a little when a theme is written, and grows with new tests.
- The test finds the first theme that is still lorem ipsum by itself (the name LOREM at the top of the test file), so writing a new theme needs no change to it.
- It uses only the game's global names, so it must work the same after files are split; run it before and after every split step.
- Stop the server as above, with `'*serve_test.py*'` in the filter.

What it covers:

| Area | Checked |
|---|---|
| Playing | Multiple Choice, True or False, typed and tapped Fill in the Blanks and Matching (right, wrong and misspelled answers), on real and placeholder quizzes |
| Rules | scores, timer, time-out, extra time, game over, Quit, Next exercise, same duration |
| Screens | language and theme switches, Settings, Credits, the menu tree and menu buttons, the gray "not finished" buttons with their pop-up (menus and Next exercise) |
| Trick or Treat | the switch, the grayed Theme row, Turkish texts, menu changes |
| Word list | the lists of all 15 A1 themes compared with an independent union of the words of their quizzes (plus a made-up bank); the screen with real clicks: topic rows and counts, tabs (click and keys), Back, a gray topic, Turkish |

### Checks after a change
- **Questions or the check script:** run `py -I .gitignore/tools/check_questions.py`. Expect 0 errors. Read the warnings that `.gitignore/tools/questions/check_brief.py` lists as new (`docs/CHECK_SCRIPT.md`, "Known warnings").
- **The check script itself:** also run `py -I .gitignore/tools/test_check_questions.py`. Every test must say PASS and the last line `0 failed` (`docs/CHECK_SCRIPT.md`, "Changing the script").
- **Structural change** (a banner, function, id, doc heading or file added, removed, renamed or moved): run `check_filemap.py`. Expect 0 errors and 0 warnings (`docs/FILE_MAP.md`, "File map", F).
- The file map check also reports function and constant names written in the docs that no longer exist in the code, so run it after editing docs that name code too. Its `-Lines` option prints the current line ranges.

### Checking a work folder
For a separate working copy of another branch, point the tools at it:

| Tool | Option |
|---|---|
| `check_filemap.py` | `--work <work>` (it finds the page, the css files and the notes there; the private files are still looked for in the main folder) |
| `check_questions.py` | `--html <work>\game\index.html` |
| `serve_test.py` | `--root <work>\game` |

The self-tests (`test_check_questions.py`) always run from the main folder, because the private tools live only there.

### Phone width and previews
- **Phone width:** use a 375px wide view (the preview's Mobile size) and reset it to desktop afterwards. Changing the size can reload the page, so set the state again.
- **The preview's phone view does not apply the page scale** (`initial-scale=0.9`, see docs/DESIGN.md "Phone page scale"). It lays the page out about 417px wide but shows it at full size, so the right edge looks cut off (header buttons, pop-ups) although a real phone shows everything.
- Do not report that as a bug and do not trust `innerWidth` there. Judge sizes and wrapping, and ask the owner how it looks on a real phone (owner: it fits).
- **Animations in previews:** the preview can run slower than a real browser, and a screenshot may catch a pop-up in the middle of its slide, so take a second screenshot before judging the final look. How smooth an animation feels can only be judged on a real device.

### Reaching any screen quickly
- In the browser console, set `state.nav` and call `startQuiz()` or `showResults()`.
- The order of Next exercise can be tested with `getNextExercise(nav)` (all quizzes are visited once, in order).

### Website check
Every change must work in both ways: from the folder on a PC, offline, and on a website. Before handing over any change to `game/`:

1. Every link and path in the page and the files is relative and does not start with `/` (a site may live in a sub-address, not only at the root).
2. Every file name in `game/` is lowercase and matches its script or link tag letter for letter (a PC ignores capital letters, a web server does not).
3. No `fetch`, no ES modules (`import`, `type="module"`), nothing that works only from a website or only from a folder.
4. No file or class names with `ad(s)`, `banner`, `sponsor`, `tracker` or `popup` (adblockers).
5. The page makes no outside request to draw itself (the font is in `game/fonts/`).
6. The play-through test passes on the served folder (`serve_test.py`, a real web address) **and** the page opens by double-click from the folder (`file://`), with no console errors in either.
7. Saved settings belong to the web address, so a new address starts fresh.
8. Every local link in the page carries a version number (`?v=` and a fingerprint of the linked file): run `set_versions.py` after changing any file in `game/`, and `set_versions.py --check` must say OK before a commit.

`check_filemap.py` already checks lower case names of the code files and that the page loads every file. It does not check the other points, so read them yourself.

### Website as an app (owner, 2026-12-30; website only, a double-clicked copy is unchanged)
- `js/web-app.js`: offline, `startQuiz()` starts nothing and a "please connect" pop-up shows. When the connection drops, only the "My playlist" notification bar shows (owner: no pop-up in a game) and the timer runs on. `navigator.onLine` is the test, so it is not airtight.
- `sw.js` only shows "please connect" when the website is opened offline. It stores nothing, so no old copy is ever served.
- Settings shows "Add to Home Screen" on a phone when the game is not installed; iPhone gets the Share steps.
- Icons: `game/icons/`, drawn by `.gitignore/tools/make_icons.py`.
- Test offline by stopping the local server, then unregister the service worker of that test address.

### Publishing
- **GitHub Pages** (owner): the workflow `.github/workflows/pages.yml` uploads the `game/` folder on every push to `main`. There is no build step.
- The folder layout stays as it is, because GitHub Pages serves only the repository root or `docs/` by itself.
- The Pages source in the repository settings is "GitHub Actions".
- Cloudflare Pages is not used: it is blocked in Turkey.
- The site is at `https://verbagame.org/` (own domain, 2026-12-30); `www.` and the old `ahmetkaans.github.io/Verba/` forward to it. A `/game/` address has no redirect (owner).
- Domain: registered at Porkbun; its DNS has four A and four AAAA records of GitHub Pages, a `www` CNAME to `ahmetkaans.github.io` and GitHub's verification TXT record (keep it). The domain is set in the repository's Pages settings, so no CNAME file.
- The test buttons' code stays in the published game, hidden (see "Hidden test buttons").

## Changelog

[CHANGELOG.md](CHANGELOG.md) lists every change in plain language, newest first, so friends and visitors can follow what was built.

**With every commit, add one entry at the top:**
- its date, a short title and two or three simple sentences about what was added or changed (what a player or a reader would notice, not the code);
- the commit's short ID in brackets after the title. The commit that adds an entry cannot know its own ID, so the newest entry gets its ID in the next commit.

Commit messages stay as they are (they list the details for developers).
