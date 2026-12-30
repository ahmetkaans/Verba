# File map: other files

## D. Other files

Docs, tools and private files. The page, css, data and code files are in `docs/FILE_MAP_GAME.md`.

### Rules and project files

| File | What and when |
|---|---|
| `AGENTS.md` | the working rules as a short index (what to read, one short entry per rule, commands); read first, every session |
| `docs/RULES_FULL.md` | the full text of every rule; read the rule there when you apply it; change it together with AGENTS.md |
| `LICENSE` | the licence, in English and Turkish (owner's text) |
| `.ignore` | folders the search tools skip (history in `docs/archive/`); git is not affected |
| `.gitignore/.ignore` | private folders the search tools skip: archive, frozen test copies, old drafts, generated text, exports |
| `CHANGELOG.md` | plain-language log; do not read it to add an entry: use `changelog_add.py` |
| `.github/workflows/pages.yml` | publishes the `game/` folder on GitHub Pages after every push to `main` |

- `LICENSE`: all rights reserved; playing on the official website is free of charge, also in a classroom.
- Permission for anything else is asked through the GitHub issues page. Third-party material (the voice recordings) keeps its own licences.
- It is "as is", with no warranty. If the English and Turkish versions differ, the English one prevails (owner). A plain-language text, not reviewed by a lawyer.
- `pages.yml`: official GitHub actions only, no build, no secrets. Pages is on (repository Settings > Pages > Source: GitHub Actions).
- The site is live at `https://verbagame.org/` (Roadmap item 11, "Website check").

### Map, design and game docs

| File | What and when |
|---|---|
| `docs/FILE_MAP.md` | the "File map" section: what to read for a task (A), docs by section (C), change together (E), keeping the map true (F) |
| `docs/FILE_MAP_GAME.md` | file map section B: the page, the css, data and code files |
| `docs/FILE_MAP_OTHER.md` | file map section D: this page |
| `docs/DESIGN.md` | the design language: style, colors, light and dark, fonts, motion, sound, where the controls are |
| `docs/DESIGN_COMPONENTS.md` | the "Components" section: every button, switch, pop-up, toggle and card |
| `docs/DESIGN_STATUS.md` | the "Status" section: what is decided, the names fixed by the owner and the approved texts (English and Turkish) |
| `docs/GAME_SCREENS.md` | screens and pop-ups, state, scoring, the timer, answer feedback |
| `docs/GAME_RESULTS.md` | the saved plays, the overall result and the tips |
| `docs/GAME_LANGUAGE_AND_LOOK.md` | the two languages; theme, sound, saved settings, confetti, word audio |
| `docs/DECISIONS.md` | the "Confirmed decisions" section: what the owner has decided |
| `docs/ROADMAP.md` | the "Roadmap" section: the "All items" table, the open items and ideas, the open questions, later ideas |
| `docs/ROADMAP_TEACHER_MODE.md` | the agreed design of item 10 and 23 (the games list, the mode switch, shared codes), moved out of the roadmap on 2026-12-09 |

### Question docs

| File | What and when |
|---|---|
| `docs/ADDING_QUESTIONS.md` | the recipe for questions and glossary meanings: the minimal read list, shapes, steps, checks; read it first for any question task |
| `docs/QUESTION_METHOD.md` | the question method for every level (A2 to C1 and new A1 work); read it after ADDING_QUESTIONS.md for A2 and higher (owner) |
| `docs/QUESTION_GRAMMAR.md` | the method for grammar topics: planning, writing, testing, fixing faults, the steps |
| `docs/QUESTION_LESSONS.md` | lessons learned while writing questions, numbered (other docs name them by number) |
| `docs/QUESTION_WORKFLOW.md` | draft, review and write; the Review checklist; the open questions of the method |
| `docs/QUESTION_TYPES.md` | the question shapes, typed and SmartBoard Fill in the Blanks, Matching, shuffling, dialogues |
| `docs/QUESTION_BANK.md` | the question bank and glossary, the word lists, question repetition, the closeness check |
| `docs/CHECK_SCRIPT.md` | the guide of the question check script: commands, checks, reading the report, known warnings, changing the script |

`QUESTION_METHOD.md` holds the content rules for every question (targets, wrong options, plans, writing), the level rule, the level settings and the step order with the blueprint step.

### Doc history

History only: never read for a task.

| File | What and when |
|---|---|
| `docs/archive/AGENTS_HISTORY.md` | from AGENTS.md and docs/RULES_FULL.md: how they began, the old reading rule, rule dates |
| `docs/archive/README_HISTORY.md` | from README: text that is no longer true or current |
| `docs/archive/FILE_MAP_HISTORY.md` | from the file map docs: the folder split step, a dated incident, old wording |
| `docs/archive/DESIGN_HISTORY.md` | from the DESIGN docs: superseded design text |
| `docs/archive/GAME_SCREENS_HISTORY.md` | docs/GAME_SCREENS.md as it was before the rewrite, word for word (dates, removed features) |
| `docs/archive/GAME_RESULTS_HISTORY.md` | docs/GAME_RESULTS.md as it was before the rewrite, word for word (dates, build steps) |
| `docs/archive/GAME_LANGUAGE_AND_LOOK_HISTORY.md` | docs/GAME_LANGUAGE_AND_LOOK.md as it was before the rewrite, word for word (dates, build rounds, test reports) |
| `docs/archive/DECISIONS_HISTORY.md` | docs/DECISIONS.md as it was before the rewrite, word for word (dates, the stories behind decisions) |
| `docs/archive/ROADMAP_HISTORY.md` | docs/ROADMAP.md as it was before the rewrite, word for word (dates, measurements) |
| `docs/archive/ROADMAP_DONE.md` | the BUILT Roadmap items, exactly as they were in README (owner) |
| `docs/archive/ADDING_QUESTIONS_HISTORY.md` | from docs/ADDING_QUESTIONS.md: dates, helper review measurements, why the guide was made |
| `docs/archive/QUESTION_METHOD_HISTORY.md` | from docs/QUESTION_METHOD.md: dates, A1 writing order, how rules were found |
| `docs/archive/QUESTION_GRAMMAR_HISTORY.md` | from docs/QUESTION_GRAMMAR.md: dates, old headings and wording |
| `docs/archive/QUESTION_WORKFLOW_HISTORY.md` | from docs/QUESTION_WORKFLOW.md: dates, where rules were found, finished code changes |
| `docs/archive/QUESTION_TYPES_HISTORY.md` | from docs/QUESTION_TYPES.md: dates, old wording |
| `docs/archive/QUESTION_BANK_HISTORY.md` | from docs/QUESTION_BANK.md: finished themes, dates, measurements |
| `docs/archive/QUESTION_CONTENT_HISTORY.md` | the old content method doc, before its rules moved into docs/QUESTION_METHOD.md |
| `docs/archive/CHECK_SCRIPT_HISTORY.md` | from docs/CHECK_SCRIPT.md: the move to Python, dates, old wording |
| `docs/archive/AUDIT_2026-11-25.md` | a dated report: the efficiency and consistency audit (11 ranked findings, the root-cause rule); not checked |

`ROADMAP_DONE.md` holds items 3 to 9, 12, 13, 15, 18, 20, 28 and 29 and the body of "Draft design: history, ...".
docs/ROADMAP.md lists every item number in "All items", so every "Roadmap item N" still resolves. Open items, ideas and item 14 stay in docs/ROADMAP.md.

### Project check tools

| File | What and when |
|---|---|
| `.gitignore/tools/run_all_tests.py` | the WHOLE regression suite with one PASS / FAIL summary (rule 16 d); `--quick` skips slow steps, `--list` shows the steps |
| `.gitignore/tools/sync_check.py` | ONE check that registration, question files, script tags, glossary, recordings and doc paths are in step (owner, rule 16 c) |
| `.gitignore/tools/test_sync_check.py` | self-test of `sync_check.py` on broken copies of `game/` and on made-up doc paths |
| `.gitignore/tools/awl_check.py` | checks the Academic Word List questions and meanings in `game/data/awl/` (and that they match the drafts) |
| `.gitignore/tools/test_awl_check.py` | self-test of `awl_check.py` on broken copies of the AWL data |
| `.gitignore/tools/check_filemap.py` | file map check, also for stale function and constant names in the docs; run after any structural change or doc edit (F) |
| `.gitignore/tools/test_check_filemap.py` | self-test of the split-docs part of `check_filemap.py`, on a scratch copy of the docs and the game |
| `.gitignore/tools/lib/jsnames.py` | the scanner behind the header check of `check_filemap.py`; not run by hand |
| `.gitignore/tools/set_versions.py` | puts a fingerprint after `?v=` on every local file link of `game/index.html`; `--check` only reports |
| `.gitignore/tools/make_icons.py` | draws the app icons |
| `firestore.rules` | database access rules (not published) |
| `.gitignore/tools/test_sync_data.html` | browser self-test of `sync-data.js` |
| `.gitignore/tools/test_account.html` | browser self-test of sign-in with a stand-in for Google (serve.py, localhost) |
| `game/sw.js` | "please connect" page; stores nothing |
| `game/manifest.webmanifest` | app name and icons |
| `game/icons/` | app icons (PNG) |
| `game/fonts/` | the Inter font and its licence (no outside font request) |
| `game/legal/` | Terms of Use and Privacy Notice pages (EN, TR), written by `make_legal.py`; not linked from the game yet |
| `.gitignore/tools/make_legal.py` | writes `game/legal/` from `drafts/legal/legal_{en,tr}.md` |
| `.gitignore/tools/test_set_versions.py` | golden test of `set_versions.py` on a fixture game |
| `.gitignore/tools/doc_check.py` | size limits and dead heading pointers of the working docs (owner); `--all`, `--save-baseline` |
| `.gitignore/tools/doc_check_baseline.json` | generated by `doc_check.py --save-baseline`: the old text that only warns |
| `.gitignore/tools/test_doc_check.py` | self-test of `doc_check.py` on made-up projects; run by `run_all_tests.py` |
| `.gitignore/tools/notes_check.py` | pile-up check of the memory notes (rule 19), with `--selftest` |
| `.gitignore/tools/word_lookup.py` | is a word in the word lists of a level, at which level and in which word types (`load_types`, `lookup`, `unknown_words`); checks a sentence or a source file; read-only, nothing generated |
| `.gitignore/tools/test_word_lookup.py` | self-test of `word_lookup.py` on a made-up project folder |
| `.gitignore/tools/lib/tool_common.py` | the shared file helpers of the Python tools (owner): `read_text`, `read_lines`, `strip_parens`, `norm`, `ci_in`, `uniq`, `test_pair`, `sort_key`, `get_words` |
| `.gitignore/tools/lib/safefiles.py` | whole-file writes and strict JSON reading for the tools that change files |
| `.gitignore/tools/lib/porttest.py` | the harness of the tests of the tools ported from PowerShell (scratch projects, golden records) |
| `.gitignore/tools/golden/ports/` | what the PowerShell originals printed and wrote, recorded for `lib/porttest.py` |
| `.gitignore/tools/test_publish_audio.py` | self-test of `publish_audio.py` on made-up recordings |
| `.gitignore/tools/test_wav_to_mp3.py` | self-test of `wav_to_mp3.py` on made-up tones |
| `.gitignore/tools/test_backup.py` | self-test of `backup.py` on a made-up project |
| `.gitignore/tools/test_run_all_tests.py` | self-test of the daily skip of `run_all_tests.py` |
| `.gitignore/tools/questions/test_make_draft_kit.py` | self-test of `make_draft_kit.py` |
| `.gitignore/tools/questions/test_blind_sheet.py` | self-test of `blind_sheet.py` |
| `.gitignore/tools/questions/test_repetition_fix.py` | self-test of `repetition_fix.py` |
| `.gitignore/tools/questions/test_build_theme_file.py` | self-test of `build_theme_file.py` |
| `.gitignore/tools/questions/test_merge_glossary.py` | self-test of `merge_glossary.py` |
| `.gitignore/tools/lib/copied_clue.py` | how a Matching meaning copies a pop-up meaning; used by check 44 and by `bulk.py` |
| `.gitignore/tools/test_tool_common.py` | self-test of `tool_common.py`; fails when a tool defines its own copy again |

**`sync_check.py`**
- It covers the theme registration (`js/topics.js`), the question files and their `<script>` tags, the glossary, the recordings in `game/audio/` and `index.json`.
- It fails only for ACTIVE themes (a question file in `game/data/questions/` and a name in `topics.js`).
- Pending or unpublished content is only INFO: a registered theme with no questions, the A2 glossary words, recordings published ahead of their level.
- It compares the file name rule of the game (`wordAudioFile`) with the publishing script's.
- Section 4: every backticked `.gitignore/...`, `docs/...` or `game/...` path in `AGENTS.md`, `README.md` and `docs/*.md` must exist.
- Skipped there: paths with `< > * { }`, `NN` / `XX` placeholders, `:line` suffixes, `docs/AUDIT_*.md`.
- Every backticked script name (`x.py`, `x.ps1`) outside the archive must exist too, unless the text near it marks it as history.
- `test_sync_check.py`: the real project passes; each kind of breakage of an active theme fails; pending A2 content stays a pass; a missing path fails.

**Others**
- `run_all_tests.py` runs its steps side by side (`--jobs`; the two that use the live drafts run alone). It runs the self-tests, `golden.py check`, `test_golden`, `test_draft_check`, `test_pool_check`, `test_risk_table`, `test_theme_gate`, `test_grammar_tools`, `test_review_tool`,
  the whole-bank question check, `sync_check`, the file map and the version numbers.
- `doc_check.py`: what `doc_check_baseline.json` lists is a warning, anything new is an error. `--save-baseline` prints what it adds.
- `jsnames.py` finds the names a code file defines and the names it uses from other files.
- `set_versions.py`: a browser then never mixes old and new files. Exit code 1 from `--check` means a number is missing or old. Run it after any change in `game/` and before a commit.
- `test_set_versions.py` plays a fixture (LF, CRLF, non-ASCII, an old number, an external link, a missing file) against `golden/set_versions/transcript.txt`.
- `test_check_filemap.py`: a missing heading, an unlisted heading, a wrong file and a missing file must each fail.
- `tool_common.py`: reads are UTF-8 with the BOM dropped and accept CRLF, LF or CR, like .NET `ReadAllLines`.
- The lenient readers of `show_section.py` / `set_versions.py` and the `read_lines` of `blueprint_solve.py` stay local on purpose.
- `test_tool_common.py` compares with the old copies on tricky files and on the real word lists, plans and game data.

### Helper tools

| File | What and when |
|---|---|
| `.gitignore/tools/show_section.py` | prints one section by its heading from README.md and `docs/*.md`; never changes a file |
| `.gitignore/tools/test_show_section.py` | golden test of `show_section.py` |
| `.gitignore/tools/bank_index.py` | index of the question bank: counts, line of each quiz, where a word is used (`--only`, `--word`, `--data`) |
| `.gitignore/tools/changelog_add.py` | adds ONE entry to `CHANGELOG.md` without reading the file (owner, AGENTS.md rule 7) |
| `.gitignore/tools/test_changelog_add.py` | self-test of `changelog_add.py` (17 cases on scratch copies); run by `run_all_tests.py` |
| `.gitignore/tools/export_for_teacher.py` | read-only export of themes for real English teachers; never changes `game/` |
| `.gitignore/tools/test_export_for_teacher.py` | self-test of `export_for_teacher.py` (26 checks) |
| `.gitignore/tools/share_fake_service.py` | local fake of the share-code service (mirror of the private Apps Script draft); `py -I share_fake_service.py [port]` serves it for testing |
| `.gitignore/tools/test_share_service.py` | self-test of the fake service rules (14 checks, a test kind too: unique codes, same ordered list = same code, leading zeros, refusals, rate limit, row cap); run by `run_all_tests.py` |
| `.gitignore/tools/test_test_format.html` | browser self-test of `game/js/test-format.js` (about 65 checks: the good test, every error code, limits, plain text only); no Node is installed, so it runs in the preview server at `http://localhost:8765/.gitignore/tools/test_test_format.html` |
| `.gitignore/tools/test_game_lists.html` | browser self-test of `game/js/game-lists.js` (about 175 checks, a teacher-made test too: keys, lists, ticks, saving, the share calls with a fake fetch; `?live=8787` also tests the real fetch against `share_fake_service.py`); no Node is installed, so it runs in the preview server and is not part of `run_all_tests.py` |

**`show_section.py`**
- `--file` names one file, also a plan or word file. `--list` shows the headings with line number and size (use the line for a `Read` with `offset`/`limit`).
- `--find <word>` shows the headings that contain a word and the sections whose text uses it.
- Its output is byte for byte that of the frozen `show_section.ps1`. The test has 15 cases from that original on `golden/show_section/fixture.md` plus a `--find` case.

**`bank_index.py`**
- The `-Only` spelling works too. Its output matches the frozen original line for line (the outputs are in `.gitignore/tools/golden/`).

**`changelog_add.py`**
- `--title`, `--body`, `[--date YYYY-MM-DD] [--dry-run]`. Under the newest heading when the date matches, else a new date heading.
- It keeps CRLF or LF and refuses a bad date, an empty body, a `#` line or a duplicate title. The commit ID is still added by hand.

**`export_for_teacher.py`**
- It takes a wired theme: `--themes 5`, `1 3 5`, `1-5`, or `--all`; `--level A1|A2`. It writes Markdown, print-ready HTML and a PDF (`--pdf`, `--both`).
- The PDF is made by headless Edge / Chrome when found; no PDF library is needed.
- Modes: `key` (answers marked), `worksheet` (no answers, seeded shuffle that never leaves the correct option first), `audit` (explanations, target types, teacher-notes lines).
- `--split` makes one file per theme. It writes only to `.gitignore/exports/teacher/` and refuses a folder inside `game/`.
- The word table shows only the word types the questions test (`targetType`). Headings read Easy / Medium / Hard / Very Hard.
- A question block never splits across printed pages.
- The test checks: `game/` byte for byte unchanged, output inside `game/` refused, theme parsing, counts.
- Also: the worksheet has no answers and is identical on every run, audit notes, file names, page break, check marks, layout, Very Hard heading, glossary types.

### Looking at and testing the game

| File | What and when |
|---|---|
| `.gitignore/tools/serve.py` | private, read-only static server for the browser pane (`--port`, default 8765); started by `.claude/launch.json`; `/` leads to `/game/index.html` |
| `.gitignore/tools/backup.py` | copies the project (with `.git` and `.gitignore/`) and the memory notes into a new dated folder, by default on `D:`; never deletes or overwrites |
| `.gitignore/tools/lib/httpserve.py` | the shared server part of `serve.py` and `serve_test.py` |
| `.gitignore/tools/test_serve.py` | self-test of both servers |
| `.gitignore/tools/serve_test.py` | private test server for any folder (also a split one); `?playtest` adds the play-through test (README Testing) |
| `.gitignore/tools/playthrough.js` | the play-through test: every question type, the timer, pop-ups, language and settings through the real screens (README Testing) |

`serve.py` also shows mock-ups in `.gitignore/drafts/mockups/`. The play-through test is run by `serve_test.py`. Neither server nor test is part of the game.

### Question check and gate

| File | What and when |
|---|---|
| `.gitignore/tools/check_questions.py` | question check, draft check and review worksheet; the daily command; run after any question change |
| `.gitignore/tools/test_check_questions.py` | self-tests of the question check; the last line must say `0 failed`; run after changing that script |
| `.gitignore/tools/questions/check_brief.py` | the short view of `check_questions.py`: errors, warnings per check with two examples, what is new |
| `.gitignore/tools/questions/theme_gate.py` | the TWO-TIER GATE in one command (owner; AGENTS.md rule 7, `docs/RULES_FULL.md` Appendix A) |
| `.gitignore/tools/questions/test_theme_gate.py` | self-test of `theme_gate.py` (29 cases with fake tool outputs); run by `run_all_tests.py` |

- `check_questions.py` is Python with the standard library only, run as `py -I` (`docs/CHECK_SCRIPT.md`, "Check script" and "Changing the script").
- `check_brief.py` accepts the PowerShell flag spellings (`-Draft`, `-DraftGlossary`, `-Only`...).
- `theme_gate.py --tier fast`: whole-bank question check, `sync_check`, `set_versions --check`, `check_filemap`, the repetition check (plus `draft_check` with `--prefix`).
- `theme_gate.py --tier full`: `run_all_tests.py` without `--quick`, then the repetition check; it must say PASS before ANY merge to `main`.
- The repetition check (`review_tool.py repeat`): in a changed game theme no wrong option over 6 uses may be used more than in the last commit.
- Every gate stage reports an item count above zero (a check that read nothing never passes). It prints PASS, or only the failing lines and one counts line.
- `test_theme_gate.py`: real samples pass; empty checks and missing verdicts fail; tiers and exit codes.

### Planning and drafting tools

| File | What and when |
|---|---|
| `.gitignore/tools/questions/pool_check.py` | the POOL MATH of a vocabulary theme BEFORE its plan is approved (OK / TIGHT / SHORT) |
| `.gitignore/tools/questions/test_pool_check.py` | regression test: `pool_check.py` against `blueprint_solve.py` |
| `.gitignore/tools/questions/blueprint_solve.py` | PROPOSES the blueprint of an A2+ vocabulary theme from the approved plan and the word files |
| `.gitignore/tools/questions/blueprint_check.py` | checks a theme's blueprint before any sentence is written (`--file <blueprint> --level A2 [--detail]`) |
| `.gitignore/tools/questions/blueprint_check_selftest.py` | 31 cases for `blueprint_check.py`, in one process (`RESULT: 31 passed, 0 failed`) |
| `.gitignore/tools/questions/make_draft_kit.py` | writes `draft_kit_<LEVEL>.md` from the `ORG_<LEVEL>_WORDS.md` files (`--level A2`) |
| `.gitignore/tools/questions/build_org_words.py` | builds `ORG_<LEVEL>_WORDS.md` from the raw list, an assignment file and a template; stops on any gap or double; `--prove <ORG file>` rebuilds an existing one |
| `.gitignore/tools/questions/pick_options.py` | chooses the wrong options of one theme from hand-vetted candidates (`<N> [--write] [--view]`); lists what it cannot fill |
| `.gitignore/tools/questions/bulk.py` | unattended bulk drafting of vocabulary themes, any level (`run`, `capacity`, `build`, `feasible`, `pick` (`--only`, `--thorough`), `preview`, `lint`, `groups`, `check`, `recheck`, `view`, `fix`, `packet`); writes a run log |
| `.gitignore/tools/questions/test_bulk.py` | self-tests of `bulk.py` on a made-up theme in a temporary folder |
| `.gitignore/tools/questions/draft_check.py` | ONE command for the whole draft check of a theme (owner), one PASS / FAIL line per stage and a verdict |
| `.gitignore/tools/questions/test_draft_check.py` | regression test: `draft_check.py` reports what the single tools report, for every draft theme |
| `.gitignore/tools/questions/build_theme_file.py` | builds the game data file of ONE vocabulary theme from its four draft files (dry run with `--out-dir`, `--apply` writes) |
| `.gitignore/tools/questions/merge_glossary.py` | puts the glossary drafts of new themes into the level's glossary file (dry run with `--out-dir`, `--apply` writes) |

**Pool check**
- Per word type: how many level wrong options the planned questions need, and whether the theme can supply them with each word used at most 6 times.
- Also the slot arithmetic (8 different answers per quiz). Usage: `--level A2 --theme "Daily Life and Habits"`.
- Its test: the four A2 themes (OK means the solver finds every row; SHORT means it fails) plus a made-up SHORT case.

**Blueprint solver**
- Reads the plan, `ORG_<LEVEL>_WORDS.md`, `word_groups.txt`, `option_settings.txt` and `level_share_exceptions.txt`.
- Proposes the wrong options of every `mc` and `fill` row under the same rules as `blueprint_check.py`; `tf` and `match` rows are copied from the plan.
- A row it cannot solve is marked `POOL TIGHT` or `NO CANDIDATE`, never bent.
- Usage: `py .gitignore/tools/questions/blueprint_solve.py --level A2 --theme "Food and Cooking"`.
- Search time is capped at 15 seconds. `--pin FILE` keeps hand-fixed rows; `--avoid a,b` bans unfit words.
- Plan lines `Tested types:` and `Only as:` name a word's type; it must be a type that ORG_<LEVEL>_WORDS.md lists for the level (docs/QUESTION_METHOD.md level rule 5).
- Then run `blueprint_check.py` on the result. It does not judge meaning: a reader checks every close option; rows with unrelated fillers carry a `## FILLER` note.
- It is step 3 of docs/QUESTION_METHOD.md.

**Draft kit and draft check**
- The kit holds the level rule, the order of work, look-alike words in no list up to the level, limited word types, and every word of the level and lower levels.
- `make_draft_kit.py` refuses A1 (its kit is older and kept).
- `py -I .gitignore/tools/questions/draft_check.py --prefix A2_vocabulary_1` runs: readable file, blueprint check, question check, repetition report, option check and (with `--sheet-dir`) the review sheet.
- A grammar draft skips the option check (closeness of meaning does not apply; a reader judges the wrong options).
- `test_draft_check.py` also checks that the readable file is the one `make_readable.py` writes.

**Writing into the game**
- `build_theme_file.py --number <N> [--level A1]` then checks: pure ASCII, 16 keys, equal to the joined draft. It refuses to overwrite a theme file.
- `merge_glossary.py --themes "11,12,13" [--level A1]` appends new words, replaces entries in place and prints every replaced one for the owner to approve.

### Review and repetition tools

| File | What and when |
|---|---|
| `.gitignore/tools/questions/make_readable.py` | writes `<Prefix>_READABLE.md` and `<Prefix>_ALL.json` of a draft (`--prefix`, `--title`, `--drafts-dir`; `-Prefix` works too) |
| `.gitignore/tools/questions/review_sheet.py` | the review sheet of a draft: sheet, prompt, map, `--score`, `--packet` (for an outside reviewer) |
| `.gitignore/tools/questions/blind_packet.py` | a review packet with the answers hidden, and `--score` (three planted two-answer questions) |
| `.gitignore/tools/questions/test_blind_packet.py` | self-tests of `blind_packet.py` on made-up questions |
| `.gitignore/tools/questions/review_tool.py` | an external review round: `changes` (before and after sheet), `claims` (fixed / rejected / open), `try` (edits on a temporary copy), `repeat` (repetition against the last commit) |
| `.gitignore/tools/questions/test_review_tool.py` | self-tests of `review_tool.py` on made-up questions; run by `run_all_tests.py` |
| `.gitignore/tools/questions/blind_sheet.py` | the blind-solve sheet of a draft and its answer key; now only an optional extra for Matching quizzes |
| `.gitignore/tools/questions/risk_table.py` | READ-ONLY table of second-answer risks in a draft; it says where to look, the reader judges |
| `.gitignore/tools/questions/test_risk_table.py` | regression test of `risk_table.py` |
| `.gitignore/tools/questions/option_check.py` | closeness audit of the wrong options of one theme or one draft file (`--theme N`, `--level A2`, `--file <draft>`, `--detail`) |
| `.gitignore/tools/questions/option_check_selftest.py` | proves `option_check.py` catches what it should (8 cases, about 1 second) |
| `.gitignore/tools/questions/multi_meaning_report.py` | writes the table of words that may need more than one glossary meaning |
| `.gitignore/tools/questions/repetition_report.py` | repetition inside one theme (`--draft N`, `--theme N`, `--files a.json b.json`) |
| `.gitignore/tools/questions/repetition_overview.py` | one line per A1 theme with the repetition numbers (`--limit 6`) |
| `.gitignore/tools/questions/repetition_propose.py` | proposes replacements for repeated wrong options of a written A1 theme; changes no game file |
| `.gitignore/tools/questions/repetition_fix.py` | A1 only: lists the repeated wrong options of a written theme, or applies a swaps file (`--swaps`) to the theme file |
| `.gitignore/tools/questions/test_grammar_tools.py` | self-test of the grammar rules of the draft tools on made-up drafts; run by `run_all_tests.py` |

**Readable file and sheets**
- `make_readable.py`: the `.md` is byte for byte that of the frozen original (word types in the by-word table are sorted in both); the `.json` has the same content.
- It is also imported by `draft_check.py`. Grammar drafts show "Correct or Incorrect" with Yes / No, the pop-up of `<Prefix>_popup.json`, and no glossary line.
- `review_sheet.py`: for vocabulary the sheet, prompt, planted questions' places, score text and exit code are those of the frozen original.
- `--packet` goes further (not in the original): the SENSE pass, the suitability, difficulty and copied-meaning points and one more planted question (`docs/ADDING_QUESTIONS.md`, "Helper review").
- Grammar drafts have their own rubric and planted questions (written for "To be"; a new topic needs its own) and show the Matching instruction and `accept`.
- They add the writer's notes `<Prefix>_review.txt` (rival forms, mistake list, acceptable forms) and the pop-up (findings `P | ...`).
- `blind_sheet.py`: `<Prefix>_BLIND.md` (questions and options shuffled, no answers or explanations, reader instructions) and `<Prefix>_BLIND_KEY.json` (writer only).
- When it is used: docs/ADDING_QUESTIONS.md "Helper review", step 6.

**Risk table and option check**
- `risk_table.py` lists every wrong option close to the answer in `word_groups.txt`: VETO, HIGH (same group), MEDIUM (same family).
- It shows each sentence completed with that option and writes `<Prefix>_RISK.md`.
- Its test: it finds the four risks the helper found in theme 0 (not a control question), lists every `option_check.py` TOO CLOSE, and changes no draft file.
- `multi_meaning_report.py`: `--out <file.md> --level A1 --drafts "11,12,13" --guesses <file>`.

**Repetition**
- `repetition_report.py`, grammar files (every quiz key is a grammar key; owner): repeated wrong options and explanation openings are info only.
- New per-quiz limits there, Matching not counted: a name in at most 2 questions, the same first two words in at most 2.
- `repetition_overview.py` runs `repetition_report.py` in the same process.
- `repetition_propose.py --theme N --limit 6` (optional `--out`, `--sheet`) writes the review sheet and the swaps file into `.gitignore/drafts/proposals/`.
- `repetition_fix.py` takes `--theme <N> [--limit 6]`. A swap is applied only when safe; a backup goes to `%TEMP%`. Run the question check after it.
- `test_grammar_tools.py` covers `repetition_report`, `draft_check`, `make_readable` and `review_sheet`: each rule works for grammar and leaves vocabulary alone.

### Golden outputs and frozen originals

The Python question tools are ports of PowerShell scripts. The originals are retired and frozen; the ports must print what they printed.

| File | What and when |
|---|---|
| `.gitignore/tools/questions/golden.py` | the golden outputs check: `check`, `make`, `rebaseline <case>` |
| `.gitignore/tools/questions/test_golden.py` | self-test of `golden.py rebaseline` |
| `.gitignore/tools/golden/` | the frozen inputs and the expected outputs (`expected/<case>/`) of `golden.py` |
| `.gitignore/archive/tools/ps_oracles/` | the 14 PowerShell originals of the question tools, retired after their outputs were frozen; never changed |

- `check` runs every Python tool on frozen inputs and compares with what the originals printed (124 cases).
- Covered: readable file, sheet, score, check_brief, bank_index, question check, option check, repetition, blueprint check, multi-meaning.
- `make` rebuilds the folder from the originals. `rebaseline <case>` accepts a reviewed change. In the four cases below it rewrites only the Python tool's own expected output, never the original's.
- Four cases carry a documented difference: the Python question check is stricter on three A1 drafts, and check 40 exists only in Python.
- Some tools also read live data (word lists, groups, glossary), so their golden outputs can move although the draft inputs are frozen.
- The frozen inputs are `inputs/drafts` (the drafts of 16 themes) and `inputs/data` (a copy of `game/data`).
- The originals: `check_questions`, `test_check_questions`, `bank_index`, `option_check` and its self-test, the three `repetition_*`.
- Also `blueprint_check` and its self-test, `multi_meaning_report`, `check_brief`, `make_readable`, `review_sheet`.
- The swaps files of `repetition_propose.py` are identical to the original's. The `multi_meaning_report.py` file differs only in the tool name in line 1.
- The originals of `show_section` and `set_versions` are frozen in the same folder.

### Word lists, plans and drafts

| File | What and when |
|---|---|
| `.gitignore/words/ORG_A1_WORDS.md` | A1 word lists, about 40,000 characters: read only the theme or topic you need |
| `.gitignore/words/ORG_A2_WORDS.md` | the new A2 words only, organized like `ORG_A1_WORDS.md`: read only the theme or topic you need |
| `.gitignore/words/ORG_B1_WORDS.md` | the new B1 words only, organized the same way (18 themes): read only the theme or topic you need |
| `.gitignore/words/A1_WORDS.md` | the original A1 list, never changed, almost never read |
| `.gitignore/words/A2_WORDS.md` | the A2 list (871 entries: only words and word types new at A2) |
| `.gitignore/words/B1_WORDS.md` | the B1 list (809 entries new at B1), the source of `ORG_B1_WORDS.md` |
| `.gitignore/words/B2_WORDS.md` | the B2 list (entries new at B2) |
| `.gitignore/words/ORG_B2_WORDS.md` | B2 words sorted into vocabulary themes and the grammar topics |
| `.gitignore/words/C1_WORDS.md` | the C1 list (1,310 entries new at C1) |
| `.gitignore/words/AWL_WORDS.md` | the Academic Word List headwords in 10 sublists: a private reference, not a level list, read by no script |
| `.gitignore/words/ORG_C1_WORDS.md` | C1 words sorted into 24 vocabulary themes and the grammar topics (2026-12-16) |
| `.gitignore/words/GRAMMAR_LIST.md` | CEFR grammar points per level and the Grammar topics (not described elsewhere) |
| `.gitignore/plans/questions/PLAN_A1_VOCABULARY.md` | the A1 target-word plans, over 100,000 characters: read only the theme you need |
| `.gitignore/plans/questions/PLAN_A2_VOCABULARY.md` | the A2 target-word plans, one section per theme, in writing order |
| `.gitignore/plans/questions/level_share_exceptions.txt` | exceptions to the level rule (check 37 and blueprint B3) (owner) |
| `.gitignore/drafts/` | private, never committed: question drafts, generators, proposals, mock-ups |

**Word lists**
- A2: made from the 3000 word list in the style of `A1_WORDS.md`. A2 questions may also use all A1 words.
- `ORG_A2_WORDS.md`: 15 vocabulary themes (approved by the owner, now in `topics.js`), the 24 grammar topics of `GRAMMAR_LIST.md`, "Both" words.
- It also has a "Watch out" list and the full A2 word-type list. `check_questions.py --show-level A2` says OK.
- B1: from the 3000 word list, plus the one B1 word of the 5000 word list, *specialize*. B1 questions may also use all A1 and A2 words.
- `ORG_B1_WORDS.md`: vocabulary themes (owner, 2026-11-28), built by `build_org_words.py`; its assignment, template and audit notes are in `.gitignore/drafts/words/`.
- B2: from the B2 entries of the 3000 and 5000 word lists. C1: from the C1 entries of the 5000 word list; its column 3 is always "-".
- Each level may also use all lower-level words.

**Exceptions file**
- Lines: `<level> | <answer word> | <max lower-level wrong options> | <reason>`.
- For answers whose word type has too few words in the theme (A2: fresh, sweet, taste, serve, boil).

**Sub-folders of `drafts/`**

| Folder | Holds |
|---|---|
| `themes/` | ACTIVE question drafts only (candidate and unpublished themes stay here, untouched), with glossary drafts, audit reports and generated files |
| `written/` | the finished drafts of the A1 themes 3 to 14, kept as a regression corpus |
| `gen/` | the generator scripts that write the draft files of a theme (`t1_mcfill.py`, `t1_rest.py`) |
| `a2_themes_taken_out_2026-11-24/` | the question files of the A2 themes 3 and 4, taken out of the game on purpose |
| `proposals/` | work still open (option review proposals, repetition sheets, theme 14 notes, the dialogue list) |
| `mockups/` | the `verba_*.html` design mock-ups |
| `old/` | finished or built drafts, kept only in case |

`themes/` is flat, because the tools find the files by name: `A2_vocabulary_<N>_<type>.json`. Audio work is in `.gitignore/audio/`.

### Audio

| File | What and when |
|---|---|
| `.gitignore/plans/audio/AUDIO_GUIDE.md` | private: the one guide for the word recordings; read it completely before any audio work (AGENTS.md rule 14) |
| `.gitignore/plans/audio/audio_pronunciation_log.md` | private: every pronunciation problem so far; read before making audio, add every new mistake |
| `.gitignore/plans/audio/PLAN_audio_words.md` | private: decisions, licence facts and the credit text of the word audio (history; the workflow is in the guide) |
| `.gitignore/audio/piper15/` | private: the new Piper in `venv/` with our scripts |
| `.gitignore/audio/tools/publish_audio.py` | private: copies the waiting recordings from the theme folders to `game/audio/` and rebuilds `index.json` |
| `.gitignore/audio/recordings/` | private: all the audio work, one `<LEVEL>_VOICES/` folder per level, holding what is not published yet |
| `.gitignore/archive/audio/` | private, history only: the old settings tests, A1 takes and problem words, the A1 remake round and blind tests |
| `.gitignore/audio/voices/amy/` | private, not ours: the Amy voice; its licence is NOT settled |
| `.gitignore/audio/licence_evidence/` | private: copies of what the voice credit rests on; its README says what each is |
| `.gitignore/audio/third_party/piper1-gpl_docs/` | private, not ours: the docs of the new Piper project, trimmed; read a named file only |
| `.gitignore/audio/third_party/espeak-ng_docs/` | private, not ours: the README and licence files of espeak-ng, trimmed |

**Guide and log:** the guide holds the rules, where everything is, the workflow and the candidates rounds. The log holds patterns, one row per word and a watch-list.

**`piper15/`** (piper-tts 1.8.0)
- `make_audio.py` makes the recordings of a level's vocabulary themes in stages (first used for A2, into `recordings/A2_VOICES/`).
- `wav_to_mp3.py` converts them. `make_fixes.py` (with `audiolib.py`) makes variants of reported words into `recordings/<LEVEL>_VOICES/_variants/<word>/`.
- `make_variants.py` was for the A1 round; `AUDIO_GUIDE.md` still points to it for a word that sounds wrong.
- None of them plays anything unless asked. The A1 round (`round1/`, the 54 remade words) and the blind tests (`tests/`) are in `.gitignore/archive/audio/piper15/`.

**Other audio folders**
- `publish_audio.py` stops on two takes of one word and lists existing different files for the owner to decide.
- `recordings/`: `A1_VOICES/` (empty: all published) and `A2_VOICES/` (waiting words and takes), `README_VOICE.md` (index and status).
- `voices/amy/`: `en_US-amy-medium.onnx` and its json, the helper json copies made for the old Piper, a copy of the model card. Shared by both Pipers; licence: plan, decision 7.
- `licence_evidence/`: the model card, Piper's licence pages and fingerprints of the voice files.

### Archive and git leftovers

| File | What and when |
|---|---|
| `.gitignore/archive/tools/serve.ps1` | the old test server (served only an `index.html` in the project folder), replaced by `serve_test.py` |
| `.gitignore/archive/tools/batch_themes_11_14/` | the batch helpers that wrote the A1 themes 11 to 14; retired, the themes are written |
| `.gitignore/archive/tools/dryrun_split.ps1` | dry run of the folder split into a scratch folder, with the text proofs |
| `.gitignore/archive/tools/split_css.ps1` | folder split step 2: cut the old `<style>` block into the five css files |
| `.gitignore/archive/tools/split_data.ps1` | folder split step 3: moved the question bank and glossary into `game/data/` |
| `.gitignore/archive/tools/split_code1.ps1` | folder split step 4a: moved the first nine sections of the script into `game/js/` |
| `.gitignore/archive/tools/split_code2.ps1` | folder split step 4b: moved the rest of the script into 14 more files of `game/js/` and removed the main script from the page |

- Batch helpers: `make_plan`, `check_plan`, `cross_check`, `merge_drafts`, `themes_11_13`, `themes_14`.
- Each split script was used once, proves that nothing changed and is kept as the record.

**Git leftovers (local only, nothing to do with them).**
- The tag `before-split` marks the last version where the whole game was one `index.html`.
- It exists only on the owner's PC (never pushed) and may not be deleted without asking. A new session can ignore it.
- To look at the old single-file game: `git checkout before-split` (look only, then `git checkout main`).
