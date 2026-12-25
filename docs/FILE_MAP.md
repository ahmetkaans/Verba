# File map: where things are

## File map

**Read AGENTS.md first; it says what to read for your kind of task.**
- A change to the game: read section A of this map, then the rows and sections it points to.
- Questions: `docs/ADDING_QUESTIONS.md` is enough to start.
- Print one section with `py -I .gitignore/tools/show_section.py "<heading>"`.

This map says where things are and what to read for a task, so nobody has to read whole files. **No line numbers are stored here** (they change with every edit).

Other parts of this map: **B** (the page, css, data and code files) is `docs/FILE_MAP_GAME.md`; **D** (other files) is `docs/FILE_MAP_OTHER.md`.

### Where the game files are

| What | Where |
|---|---|
| The page (only the screens and the list of files to load) | `game/index.html` |
| CSS | `game/css/` |
| Questions and word meanings | `game/data/` (the Data file table in B) |
| All the code, one or more files per script banner | `game/js/` (the File column of the Banner table in B) |

- In this map and in README, `index.html` means `game/index.html`.
- A name of code (a function, a constant, `CONFIG`, `I18N`) is found with a search in `game/js/`; the Banner table says which file.
- The tools find the files by themselves.

### How to read code and docs

- **Code (`game/js/`): read a window, or a whole small file.** Search for the anchor (`grep -n`, the Grep tool or any search tool).
- Then read about 60 lines around the hit (the Read tool with `offset` and `limit`, or `sed -n`).

| To find | Search for |
|---|---|
| a script **banner** | `^ \* NAME`, for example `^ \* TIMER` (the bare word also appears in many other places) |
| a **function** | `^function name(` |
| a **CSS anchor** | `/\* anchor` |
| an **id** | `id="name"` |
| a **JSON key** | the key itself |

- Search every anchor of your task's row in **one** call (for example `grep -n -E "^ \* (TIMER|TEXTS)"`).
- Read the routed doc sections in parallel calls.
- **Docs (README.md, docs/*.md): read the whole section the map points to.** Find it with `^## Heading` (for example `^## Screen flow`); it runs to the next `## ` heading.
- **Current line ranges** of every banner and `##` heading: `powershell -ExecutionPolicy Bypass -File .gitignore/tools/check_filemap.ps1 -Lines`.
- The same script, run without `-Lines`, checks that this map matches the files (see F).

### What to read whole, and what always

- **Do not read whole:**
  - the data files in `game/data/`. The theme files of `data/questions/` and the glossary files are large: search a key, for example `A1|vocabulary|1|mc|easy`, and read around it;
  - `docs/QUESTION_METHOD.md`, `docs/QUESTION_WORKFLOW.md` and `docs/QUESTION_BANK.md`, unless you work on questions;
  - the private word lists in `.gitignore/` (about 11,000 to 43,000 characters each).
- `index.html`, the code files of `game/js/` and the CSS files in `game/css/` may be read whole.
- **Always read** for a change to the game: section A of this map.
- **Before you change something, also read** `docs/DECISIONS.md`, "Confirmed decisions", and the "Change together" row (E) for your task.
- For a plain question about how things work you may skip those two. **When unsure, read more, not less.**

### Editing files safely

This machine runs Windows PowerShell 5.1. Change text files with the Edit tool (or Write), **never by pushing text through PowerShell strings or here-strings.** Three things go wrong there:
- A script saved without a byte-order mark is read in the old Windows code page, so every non-ASCII character (Turkish letters, arrows, dashes, the check mark) comes out garbled.
- A backtick followed by `n`, `r`, `t` or a space is an escape, so a Markdown code span such as `noRightYet` silently turns into a new line or a carriage return.
- A replacement needs the exact old text, so a table row can be merged with the next one or split.

If a script is the only way:
- keep it ASCII (write special characters as character codes, or as `\u` escapes inside JavaScript strings);
- after every scripted edit, look at the changed lines with `git diff` and run `check_filemap.ps1`.

### A. Start here: the task, then what to read

| Task | Anchors in the code files (or the CSS files) | Docs to read (README / DESIGN) |
|---|---|---|
| Change a visible text, or a Turkish text | `TEXTS`, `LANGUAGE` | `docs/GAME_LANGUAGE_AND_LOOK.md` Language (English / Turkish); DESIGN_STATUS Status |
| Change a number (time, points, thresholds) | `CONFIG` | README Configuration |
| Add or change a setting | `SETTINGS`, `MENU BUTTONS` (`initMenus` loads some saved settings), `TEXTS`, `LANGUAGE`, `THEME`, `SOUND` | `docs/GAME_LANGUAGE_AND_LOOK.md` Theme, sound and confetti ("To add a setting"), Language (English / Turkish); DESIGN_COMPONENTS Components |
| Change a screen, menu, level or navigation | `NAVIGATION / MENUS`, `MENU BUTTONS`, `NEXT EXERCISE`, `MENU TREE`, `HISTORY SCREEN` | `docs/GAME_SCREENS.md` Screen flow; DESIGN Controls placement |
| Change a pop-up | `MODAL` (the engine), `TEXTS` (its texts), and the banner that opens it: `NEXT EXERCISE` (main menu, end of category), `QUIZ FLOW` (words, quit), `TIMER` (time out, game over), `SETTINGS` | `docs/GAME_SCREENS.md` Screen flow; DESIGN_COMPONENTS Components |
| Change a question type, answer checking or scoring | `QUESTIONS`, `RENDERERS`, `QUIZ FLOW`, `CONFIG` (`POINTS_CORRECT`, `POINTS_INCORRECT`, `SPELL_EXACT_MAX_LENGTH`, `SPELL_SHORT_MAX_LENGTH`, `SPELL_MAX_EDITS_SHORT`, `SPELL_MAX_EDITS_LONG`) | `docs/QUESTION_TYPES.md` Question types (with "Typed Fill in the Blanks"); `docs/GAME_SCREENS.md` Scoring algorithm, Answer feedback |
| Change the timer or the time-out | `TIMER`, `TEXTS` (its pop-up texts), `CONFIG` (`EXTENSION_SECONDS`, `EXTENSION_PENALTY`) | `docs/GAME_SCREENS.md` Timer and time-out algorithm |
| Change the results screen | `RESULTS` | `docs/GAME_SCREENS.md` Answer feedback, Screen flow |
| Change the Dictionary | `DICTIONARY`, `CONFIG` (`DICTIONARY_PAGE_SIZE`, `DICTIONARY_RECENT`), `TEXTS`; css `Dictionary` | `docs/GAME_SCREENS.md` Screen flow (Dictionary); DESIGN_COMPONENTS Components |
| Change what is saved of a finished play (the history) | `HISTORY`, `RESULTS` (where `recordPlay()` is called), `QUESTIONS` (`quizIsReal`), `CONFIG` (`HISTORY_MAX`) | `docs/GAME_RESULTS.md` History |
| Change the overall result (the totals, the weights, the maths) | `OVERALL RESULT`, `HISTORY` (where `recordStats()` is called), `CONFIG` (`DIFFICULTIES[].weight`) | `docs/GAME_RESULTS.md` Overall result, History |
| Change the tips (which tips show, the thresholds) | `TIPS`, `OVERALL RESULT` (`last`, `best`, `byType`), `CONFIG` (`TIPS_*`) | `docs/GAME_RESULTS.md` Tips, Overall result |
| Change the look (colors, spacing, motion) | CSS anchors (B), in `game/css/` | DESIGN or DESIGN_COMPONENTS (the matching sections) |
| Write or review questions or glossary meanings (see "Question work" under this table) | the theme files of `game/data/questions/` and the level file of `game/data/glossary/` (search keys), the check script (`--draft`, `--worksheet`; `docs/CHECK_SCRIPT.md`, "Commands") | `docs/QUESTION_BANK.md`, `docs/QUESTION_METHOD.md` (grammar: `docs/QUESTION_GRAMMAR.md`) and `docs/QUESTION_WORKFLOW.md` ("Workflow: draft → review → write", "Review checklist"; AGENTS.md rule 9) |
| Add a vocabulary theme | `TOPICS AND DATA`, a new file in `game/data/questions/` with its script tag in the page | `docs/QUESTION_BANK.md`; `docs/ADDING_QUESTIONS.md`, "Steps" |
| Plan something new, or check what is decided or still open | none | `docs/ROADMAP.md` (with its "Open questions"), `docs/QUESTION_WORKFLOW.md` ("Open questions"), `docs/DECISIONS.md`; AGENTS.md rule 4 |
| Commit | none | AGENTS.md rule 7, README Changelog, CHANGELOG.md |

**Question work** (the questions row above):
- **Start with `docs/ADDING_QUESTIONS.md`**; it lists the few sections to read.
- A change task: also read `docs/DECISIONS.md` and the matching row of E.
- Private files: `.gitignore/plans/questions/PLAN_<LEVEL>_<CATEGORY>.md` (the theme's approved plan) and `.gitignore/words/ORG_<LEVEL>_WORDS.md` (only that theme's lines).

### C. Docs: which section when

| README section | Read when |
|---|---|
| `Where things are` | a pointer or code comment names a section that is not in this page |
| `How to play` | the player-facing instructions change |
| `Configuration` | any number in CONFIG, and the topic lists |
| `Testing` | before handing over |
| `Changelog` | when committing |

| Doc section | File | Read when |
|---|---|---|
| `File map` | `docs/FILE_MAP.md` | always, first |
| `B. The page, the css, data and code files, in file order` | `docs/FILE_MAP_GAME.md` | finding code, css or data (section A names the rows) |
| `D. Other files` | `docs/FILE_MAP_OTHER.md` | finding a doc, tool or private file |
| `Status` | `docs/DESIGN_STATUS.md` | any visible text, fixed names, approved texts, Turkish names |
| `Style: "clean study app"` | `docs/DESIGN.md` | layout and general look |
| `Level colors` | `docs/DESIGN.md` | level colors |
| `Other colors` | `docs/DESIGN.md` | answer, timer and surface colors |
| `Light and dark mode` | `docs/DESIGN.md` | theme work |
| `Typography` | `docs/DESIGN.md` | fonts |
| `Motion` | `docs/DESIGN.md` | animations |
| `Sound` | `docs/DESIGN.md` | sounds |
| `Controls placement` | `docs/DESIGN.md` | top bar, Back button, footer |
| `Components` | `docs/DESIGN_COMPONENTS.md` | any button, switch, pop-up, toggle or card |
| `Making a mock-up` | `docs/DESIGN.md` | a mock-up to show the owner before a change |
| `Open design work` | `docs/DESIGN.md` | planning design |
| `Screen flow` | `docs/GAME_SCREENS.md` | any screen, pop-up, menu, tree or navigation change |
| `State` | `docs/GAME_SCREENS.md` | the state or a quiz record changes |
| `Scoring algorithm` | `docs/GAME_SCREENS.md` | points, penalties, score limits |
| `Timer and time-out algorithm` | `docs/GAME_SCREENS.md` | timer, extra time, game over |
| `Language (English / Turkish)` | `docs/GAME_LANGUAGE_AND_LOOK.md` | any text, the language switch, Turkish wording |
| `Theme, sound and confetti` | `docs/GAME_LANGUAGE_AND_LOOK.md` | Settings internals, theme, sound, saved settings, confetti |
| `Answer feedback` | `docs/GAME_SCREENS.md` | feedback box, partly correct answers, result cards |
| `History` | `docs/GAME_RESULTS.md` | the saved plays: record format, saving rules, limits, what is recorded and what is not |
| `Overall result` | `docs/GAME_RESULTS.md` | the overall result: the totals per difficulty, the weights, the maths, saving rules, what counts, what is decided and what is still to build |
| `Tips` | `docs/GAME_RESULTS.md` | the tips ("Tips for you"): the kinds, the thresholds, the priority, what is decided and what is still to build |
| `Question types` | `docs/QUESTION_TYPES.md` | stored question shapes, typed and SmartBoard Fill, Matching, shuffling |
| `Content (questions)` | `docs/QUESTION_BANK.md` | question bank, glossary, A1 word lists, organized word files |
| `Grammar topics (owner)` | `docs/QUESTION_GRAMMAR.md` | any grammar topic |
| `Lessons from the first A2 themes (owner and writer, 2026-11-24)` | `docs/QUESTION_LESSONS.md` | before writing or reviewing questions |
| `Question content method` | `docs/QUESTION_METHOD.md` | planning and writing questions |
| `The tools (private, in `.gitignore/tools/`; run every command from the project folder)` | `docs/QUESTION_METHOD.md` | running a question tool |
| `The level rule (owner)` | `docs/QUESTION_METHOD.md` | wrong options and word levels at A2 and higher |
| `The two word rules (owner)` | `docs/QUESTION_METHOD.md` | wrong options and word levels at A2 and higher |
| `Level settings` | `docs/QUESTION_METHOD.md` | sentence length, grammar words, closeness numbers, B2 B1-word preference |
| `Steps (one theme per fresh window; the owner opens it)` | `docs/QUESTION_METHOD.md` | the order of work on a theme |
| `Unattended bulk runs (owner)` | `docs/QUESTION_METHOD.md` | drafting several themes in one run |
| `Dual working principle (owner; AGENTS.md rules 15 and 16)` | `docs/QUESTION_METHOD.md` | a change that touches code and teaching |
| `What each step prevents (A1 mistakes)` | `docs/QUESTION_WORKFLOW.md` | why a step exists |
| `Workflow: draft → review → write (AGENTS.md rule 9)` | `docs/QUESTION_WORKFLOW.md` | drafting, reviewing and writing |
| `Review checklist` | `docs/QUESTION_WORKFLOW.md` | reviewing questions |
| `Open questions (ask the owner; do not decide)` | `docs/QUESTION_WORKFLOW.md` | what the method leaves open |
| `Confirmed decisions` | `docs/DECISIONS.md` | before you change something (not needed for a plain question) |
| `Roadmap` | `docs/ROADMAP.md` | planning, owner's ideas, history design, the file split |
| `Roadmap: teacher mode and the games list` | `docs/ROADMAP_TEACHER_MODE.md` | the agreed teacher-mode design, mock-ups and texts (before building it) |

Sub-sections (`###`) you may need, inside the sections above. The map check does not list them, so check the name when you search.

| Inside section | Sub-sections |
|---|---|
| `Theme, sound and confetti` | "Word audio" |
| `Question types` | "Typed Fill in the Blanks", "How to add an optional part to a question (recipe)", "SmartBoard Fill in the Blanks", "Matching" |
| `Content (questions)` | "A1 word lists", "Building an organized word file for a level" |
| `Question content method` | "Target-word plans", "Writing the questions", "Theme notes" |
| `Roadmap` | "Open questions (ask the owner before building)", "Draft design: history, overall calculation, resets, recommendations", "Later, not planned yet: splitting the file" |

### E. Change together (AGENTS.md rule 11 as a lookup)

| If you change | Also check and change |
|---|---|
| A visible text | `I18N` in both languages; `data-i18n` in the HTML; `docs/GAME_LANGUAGE_AND_LOOK.md` Language; DESIGN_STATUS Status when it is a fixed or approved text |
| A number | CONFIG; the README Configuration table; any README text that quotes it |
| Any file in `game/` that the page links (js, css, data) | run `py -I .gitignore/tools/set_versions.py` (new fingerprints in the links), then with `--check` it must say OK; open the page by double-click again |
| A setting: the code | `openSettings` (a row made with `settingSwitch`, its input in `settingsUi`, its row in the list), a setter and its `lg-` storage key, `refreshSettings`, loading the saved value at start-up (step 5 of "To add a setting") |
| A setting: texts and names | the `I18N` texts in both languages, the `SETTINGS` banner comment, and this map when a function is new |
| A setting: game docs | `docs/GAME_LANGUAGE_AND_LOOK.md` Theme, sound and confetti (Settings internals and the storage line); README How to play and Testing; `docs/GAME_SCREENS.md` Screen flow (top bar); `docs/ROADMAP.md` item 9 and Open questions (Storage, Settings) |
| A setting: design and rules | DESIGN_STATUS Status (Settings texts); DESIGN Controls placement; the AGENTS.md rule 6 list (and the same rule in `docs/RULES_FULL.md`), but **ask the owner first** (AGENTS.md changes only when asked) |
| A level | `CONFIG.LEVELS`, `LEVEL_GROUPS`, `levelName.X` in both languages, a `--lvl-X` color and `body[data-level]` CSS; DESIGN Level colors; the check script lists |
| A vocabulary theme | `TOPICS_BY_SECTION`, a new file in `game/data/questions/` (name, keys, script tag in the page, row in the Data file table), the level file in `game/data/glossary/`, the plan file, DESIGN_STATUS names list; run the question check. **The Vocabulary lists need nothing** (they are built from the questions and the glossary when asked); look at the new topic's list in the Vocabulary screen to see its word count |
| The Vocabulary screen or lists: the code | `VOCAB LIST` and `VOCABULARY SCREEN` in `js/vocab-list.js`; `renderLevelGroups` (`MENU BUTTONS`), `showScreen` (`NAVIGATION / MENUS`: own accent), `treeSteps` (`MENU TREE`: Main menu + the page), `setLanguage` (`LANGUAGE`: `refreshVocab`), `state.vocab` (`STATE`); `#screen-vocab`, `#vocab-btn` |
| The Vocabulary screen or lists: the rest | `vocab*` texts (both languages); the `Vocabulary lists` css; `docs/GAME_SCREENS.md` Screen flow; `docs/ROADMAP.md` item 17; DESIGN Controls placement; DESIGN_COMPONENTS |
| The Dictionary | `DICTIONARY` in `js/dictionary.js`, `css/dictionary.css`, `#screen-dictionary`; `showScreenRaw` (`NAVIGATION`), `startWalker`; the `dict*` texts (both languages); `docs/GAME_SCREENS.md` Screen flow; DESIGN Controls placement; DESIGN_COMPONENTS; DESIGN_STATUS Status; README Configuration |
| The cards of the Category, Topic and Question type pages | `js/menu-art.js`, `css/menu-cards.css`; `docs/DESIGN_COMPONENTS.md`, "Menu page cards" |
| The "Game words" flashcards (before a quiz) | `js/word-cards.js`, `css/word-cards.css`; `docs/DESIGN_COMPONENTS.md`, "Word cards"; `CONFIG.WORD_CARDS` |
| The pronunciation button or the audio folder: the code | `WORD AUDIO` in `js/word-audio.js` (`wordAudioButton(word, file)`: a meaning's own recording); `CONFIG.AUDIO_FOLDER` and `AUDIO_EXTENSION`; the rows `vocabRow` (`VOCAB LIST`) and `wordRow` (`QUIZ FLOW`); `showScreenRaw` (`NAVIGATION / MENUS`), `closeModal` (`MODAL`) and `renderVocabList` stop the sound |
| The pronunciation button or the audio folder: the rest | the `audio*` texts in both languages; the `Vocabulary lists` css (`.audio-btn`); the script line in the page; `docs/GAME_LANGUAGE_AND_LOOK.md` "Word audio"; README Configuration; DESIGN_COMPONENTS Components; the file names must follow `piper15/make_audio.py` and `publish_audio.ps1` |
| The shape of a question | `docs/QUESTION_TYPES.md` Question types, the renderers, `generateLoremQuestions`, the check script |
| A screen | its HTML section, `SCREEN_DEPTH`, `showScreen`, the menu tree steps; `docs/GAME_SCREENS.md` Screen flow |
| The Halloween theme or the walker | `css/halloween.css` (tokens and outlines), `js/halloween-walker.js` (drawing, timing), `CONFIG.HALLOWEEN_WALKER_*` and the README Configuration table, `halloween*` texts (both languages), `setHalloween` and the Settings rows (`settings.js`), `<head>` script, `#walker` / ghost; `docs/GAME_LANGUAGE_AND_LOOK.md` Theme, sound and confetti; DESIGN Light and dark mode; DESIGN_COMPONENTS Components; DESIGN_STATUS Status (texts); the play-through test |
| A function, banner, id or doc heading name | this map (rule 12) and the `Provides` / `Needs` header of its code file in `game/js/`, then run the map check |
| The question check script (a check, an option, a number it reads) | the script's header, the check-name list and the review map in `check_questions.py` (the `.ps1` is frozen), `test_check_questions.py`, `docs/CHECK_SCRIPT.md` (the guide, "Known warnings"), README Testing, the `CONFIG` numbers it reads (rule 13) |

### F. Keeping the map true (AGENTS.md rule 12)

**Update this map in the same change** whenever you **add, remove, rename or move** one of these, or whenever what the map says lives where is no longer true:
- a script banner, a function, a listed constant, a listed HTML id;
- a data file, a CSS anchor, or a file listed in D;
- a `##` heading of README.md or of a section doc.

Then run:

```bash
powershell -ExecutionPolicy Bypass -File .gitignore/tools/check_filemap.ps1
```

It must end with `OK`. If the map and the files disagree, fix the one that is wrong and tell the owner.

#### What the map check reports

- **Error:** the map names something that does not exist.
- **Error:** something exists but is not in the map. Checked this way: every top-level function, script banner, `screen-` section, JSON block, data file, css file and `##` heading.
- **Error:** a theme file's name does not match the keys inside it.
- **Error:** a function is listed under the wrong banner.
- **Error:** a table row of the three map docs has more or fewer cells than its header (an escaped `\|` is text).
- **Warning:** a CSS anchor is not found in the css file the map names, or a private file is absent.
- **Error:** a css file is not named in the map, not linked by the page, or named but missing.

**Code files:** it also checks every file of `game/js/`:
- the page must load it, and its name must be lower case;
- `'use strict';` must follow its header (each file needs its own);
- its header must list exactly the names the file defines (`Provides`) and the names of other files that it uses (`Needs`).

A name used only as an object key, or inside a string or comment, does not count. So when a code file gets a new function, or starts using something from another file, change its header in the same change. The scanner is `jsnames.ps1`.

**Stale names in the docs:** it reports an **error** when a doc names something that is not in the code (the page and `game/js/`), a renamed or removed name:
- a function name written in backticks with round brackets right after it;
- an UPPER_CASE name written alone in backticks.

The docs read this way: README.md, AGENTS.md, the section docs (`docs/FILE_MAP*.md`, `docs/DESIGN*.md`, `docs/GAME_*.md`, `docs/QUESTION_*.md`, `docs/DECISIONS.md`, `docs/ROADMAP*.md`) and `docs/CHECK_SCRIPT.md`.

CSS words that look like calls (`rgba`, `scale` …) and names the docs mention on purpose (such as the removed `THEME_LABELS`) are in two lists at the top of the script, `$DOC_ALLOWED_CALLS` and `$DOC_REMOVED_NAMES`. Add to them when the check gives a false alarm. Names of the private question tools that the docs mention are in `$DOC_PRIVATE_NAMES`: the check looks for their definition in those tools.

#### What the map check does not do

It does not check these, so read them with a critical eye and fix any that are wrong:
- the "Holds" and "Read when" descriptions;
- the names inside tables A and E;
- the `###` sub-sections;
- names written another way (for example `CONFIG.LEVELS`, or without backticks);
- whether every CSS anchor is listed.

- The script is private (it lives in `.gitignore/tools/`, which is never uploaded). On a copy without that folder the check cannot run: compare by hand and tell the owner.
- **Table syntax the script relies on:** the first cell of a row is the thing to find, written in backticks; function and constant cells are plain names separated by commas; do not put a `|` inside a cell.
