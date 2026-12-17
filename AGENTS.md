# AGENTS.md

A short index of the owner's working rules. Full text: `docs/RULES_FULL.md`, same numbers.
Read the rule there when you apply it or are unsure.
Don't change AGENTS.md or `docs/RULES_FULL.md` unless asked. When a rule changes, change both.

## What to read (and what not)

### Reading lists by task
- **Questions or glossary meanings** (writing, checking, reviewing): read `docs/ADDING_QUESTIONS.md` first and nothing else. It lists the few doc sections you need.
- **New question work at any level** (A2 to C1, and new A1 work such as grammar): also read `docs/QUESTION_METHOD.md` (level rule, level settings, step order); grammar: also `docs/QUESTION_GRAMMAR.md`. It wins over the recipe where they differ, and a disagreement goes to the owner (rule 10).
- **Changing the game** (code, css, data, a text, a number):
  1. Read `docs/FILE_MAP.md`, "File map", **section A only**, and find your task's row.
  2. Read the README / `docs/` sections that row points to.
  3. Before the change, also read `docs/DECISIONS.md` and the matching "Change together" row (section E of the map; B is `docs/FILE_MAP_GAME.md`, D is `docs/FILE_MAP_OTHER.md`).
- **A plain question about how things work:** you may skip "Confirmed decisions" and "Change together". When unsure, read more, not less.
- **A mock-up:** `docs/DESIGN.md`, "Making a mock-up"; start from `.gitignore/drafts/mockups/_template_frame.html`.
- **Audio** (making, listening to, fixing, copying or deleting word recordings): read `.gitignore/plans/audio/AUDIO_GUIDE.md` completely, then `.gitignore/plans/audio/audio_pronunciation_log.md` (rule 14). Nothing else is needed.

### Reading one section
- Print it: `py -I .gitignore/tools/show_section.py "<heading>"`. It searches README and `docs/`.
- Options: `--file` names one file; `--list` lists headings with line number and size; `--find <word>` shows which headings and sections use a word.
- To edit a section: take its line from `--list`, `Read` that range with `offset`/`limit`, then `Edit`. Never read a whole README or DESIGN.

### Never read (large, generated or old)
- A whole theme file or glossary file `game/data/glossary/*.js`. Search them with `.gitignore/tools/bank_index.py --word <word>`.
- `.gitignore/archive/`, `docs/archive/`, `.gitignore/drafts/**/*_ALL.json`, `.gitignore/tools/playthrough.js`.
- The `.mp3` and `.wav` files of `.gitignore/audio/` (its `.md` notes are fine), `.gitignore/audio/voices/`, `.gitignore/audio/piper15/venv/`.
- Of `.gitignore/audio/third_party/` read only a named file.
- `CHANGELOG.md`: add an entry with `changelog_add.py` (see Commands).

### Reports and doc edits
- Tools write full reports to disk. Read them with `offset`/`limit` or print only the short view. Never print a whole report, blueprint or review sheet in chat.
- Edit README.md, `docs/FILE_MAP*.md`, `docs/DECISIONS.md`, `docs/ROADMAP.md`, `docs/GAME_*.md`, `docs/QUESTION_*.md` and `docs/DESIGN*.md` when it is needed and logical.
- README: algorithms and details a future change needs. DESIGN: design process and language.

## Active rules (full text: `docs/RULES_FULL.md`, same numbers)
The numbers never change. A script PASS is evidence, never approval (rule 9).
Rules a script checks fully (12, 13, 16 c, 16 d) are in Appendix A; their number stays here as a stub.

### Rules 1 to 8: asking, the game, git
1. **Ask first** about every important decision (rule 17 says which) before changing a file, and wait.
   - An answer covers only its own item. A question, an explain request or one "yes" is not a go-ahead for the rest.
   - No asking needed: the small fixes of rule 17, and the memory notes and plan files of rule 19.
2. **Plain files, no build step.** `game/` = `index.html`, `css/`, `js/`, `data/`, `audio/`.
   - It opens by double-click, offline. Only the Inter font is external. Lowercase file names.
   - No image files. No audio except the word recordings (one .mp3 per word, with a licence file, made by the private audio tools, rule 14) and one achievement sound (copyright free, in its own folder game/sounds, owner 2026-12-10).
   - Private material only in `.gitignore/`.
3. **Placeholder content.** Text the owner has not named stays lorem ipsum (names fixed by the owner: `docs/DESIGN_STATUS.md`).
4. **Don't decide open questions.** Follow `docs/QUESTION_WORKFLOW.md`, "Open questions", and the ones in `docs/ROADMAP.md`, and ask.
5. **Numbers live in `CONFIG`.** Change them only there, and update the README Configuration table.
6. **Test before handing over:** no console errors; phone width; light and dark; "reduce motion"; website and double-click offline (README "Testing", "Website check").
   - Browser pane: localhost only, never the file.
   - Remembered settings: test in a normal browser, not a `data:` preview.
   - A change of question or glossary data only skips dark mode and "reduce motion"; phone width stays.
   - After any change in `game/` run `py -I .gitignore/tools/set_versions.py`; with `--check` it must say OK before you commit.
7. **Git.** Commit only when asked, with a meaningful message. Don't push unless asked. **Every commit adds a `CHANGELOG.md` entry** (README "Changelog").
   - **Gate (owner):** before any merge to `main`, `py -I .gitignore/tools/questions/theme_gate.py --tier full` must say PASS (every suite step, nothing skipped).
   - Before a theme commit run `--tier fast` (add `--prefix <Prefix>` while it is still a draft).
8. **Private `.gitignore/` folder.** Never `git add`, commit or push it (it is excluded through `.git/info/exclude`).
   - Drawers: `tools/` (daily tools; `questions/`, `lib/`), `audio/`, `drafts/`, `words/`, `exports/`, `plans/` (`questions/`, `audio/`), `archive/` (never changed, never needed).
   - For a level read `words/ORG_<LEVEL>_WORDS.md`. Read `words/<LEVEL>_WORDS.md` only to build a file in the same format, or when asked.

### Rules 9 to 14: drafting, checking, audio
9. **Draft, validate, review, then write** (`docs/QUESTION_WORKFLOW.md`, "Workflow: draft → review → write").
   - Drafts only in `.gitignore/drafts/`. Run the check script, show a readable draft.
   - Review item by item with a quote as evidence (a script result is evidence, never approval). Change the files only after the owner's go-ahead.
10. **Check for inconsistencies first,** in the files you have read. If two disagree (rules, docs vs code vs `CONFIG`, a plan vs its questions), quote both lines, tell the owner, suggest a fix, and wait.
    - **Root cause first:** when a script fails, a check catches an error or a step costs extra effort, find the cause before patching.
    - Small, needed fix: do and report (rule 17). A new guard (check plus self-test, tighter rule): propose and wait.
    - Never weaken a check, cap or CEFR ceiling to pass.
    - **Guard what you touch (also rule 16):** check changed parts for modularity, layout, duplicate facts, size limits, hardcoded level/theme counts, token bloat; scripts check the rest. Tiny fix there: do and report (17). Structural or risky: ask first.
    - **Spotted while working:** note stale paths or docs, inconsistencies and clear token or speed gains seen in files the task already needs (no extra reads); report them in a short note at handoff; touch nothing else until the owner approves.
11. **Change a rule everywhere.** Grep for every place a rule, name, number or fact appears:
    - AGENTS.md, `docs/RULES_FULL.md`, `docs/ADDING_QUESTIONS.md`, README, `docs/FILE_MAP*.md`, `docs/GAME_*.md`, `docs/QUESTION_*.md`, `docs/DESIGN*.md`;
    - the game files, the check scripts, the private files (never `A1_WORDS.md` or another original word list) and memory notes.
    - Tell the owner which places changed.
12. **Keep the file map true.** Enforced by `check_filemap.ps1`: Appendix A.
13. **Keep the question check script and its guide true.** Enforced by the self-tests and `run_all_tests.py`: Appendix A.
14. **Audio.** Before any audio work read `.gitignore/plans/audio/AUDIO_GUIDE.md` and `audio_pronunciation_log.md`.
    - **Never regenerate an approved recording** (Piper is random: a remake is a different take).
    - Use only the new Piper: `.gitignore/audio/piper15/make_audio.py`, and `make_fixes.py` for a wrong word. The old Piper is retired and never used again (owner).
    - A theme is made only into its folder in `.gitignore/audio/recordings/<LEVEL>_VOICES/`, never into `game/audio/`. Only `publish_audio.ps1` copies approved files there.
    - One word, one file. While unpublished it is in the folder of every theme that needs it; once published, `game/audio/` holds it.
    - Finished audio files (chosen takes, published copies) go to `.gitignore/archive/audio/` without asking (owner).
    - `publish_audio.ps1` never overwrites a different file silently: the owner decides.
    - A word with several pronunciations uses the one of the theme's meaning (not built: ask the owner first).
    - Log every new mispronunciation, and learn from the log for the next theme.

### Rules 15 to 20: how to work
15. **Two hats, always** (owner; `docs/QUESTION_METHOD.md`, "Dual working principle").
    - Software engineer: modular, fast, deterministic, regression-free scripts, code, data and files.
    - Experienced EFL teacher: every word split, wrong option, collocation, hint and game mechanic is pedagogical, fair and clear for that CEFR level.
    - **Textbook tier (also rule 9):** sentences, wrong options and explanations you write or review match a published CEFR coursebook. Quote any that fall short and tell the owner.
    - Never trade teaching quality for a quick code hack, nor write fragile or bloated code for a narrow teaching edge case. When they pull apart, say so and ask.
16. **Four habits, in every folder (owner).**
    - (a) **Tidy and modular:** `game/` is production only, `docs/` documentation, `.gitignore/` private (layout: RULES_FULL rule 16). No temp files or `__pycache__` in the tree.
    - Flag stale drafts, duplicate or retired scripts and misplaced files; move or delete only with the owner's approval. A script is retired only after its replacement passes a byte-for-byte or golden-output test.
    - (b) **Codify every lesson in the right permanent file, from the root cause** (rule 10; table in RULES_FULL rule 16): method and pedagogy in `docs/QUESTION_METHOD.md`, word limits in `plans/questions/*.txt`, a recurring error as a new check plus a self-test (rule 13), a rule here and in RULES_FULL (rule 11).
    - Memory keeps the owner's preferences plus ONE rolling state note (`project-a2-themes-progress`).
    - (c) wiring in sync and (d) safe optimizing are checked by scripts: Appendix A.
17. **Do small fixes; ask about important decisions (owner).**
    - **Do, then report:** small, needed fixes you recommend, in code or teaching (a bug against the intended behavior, a small tool fault, a weak wrong option, a long sentence, a typo).
    - **Ask first:**
      - what players or students experience (behavior, scoring, timer, saved progress, screens);
      - teaching decisions (a word's meaning or tested type, an approved split or test count, level-share or repetition limits);
      - big or risky code changes (rebuilding part of the game or a main tool, deleting, hard to undo);
      - checks: changing what one accepts or rejects, or adding one. Never weaken one without a yes (rules 10 and 13).
    - **Ask in plain words:** what changes for the owner or students, your recommendation, what "no" means.
    - **Report** small fixes in a plain table (where, wrong, changed, why).
    - A frozen theme overrides this (RULES_FULL).
18. **Circuit breaker (owner).** Stop at once when an action drags (a command over about 2 minutes; the known long suites run in the background and do not count), loops (three fix rounds on one question type) or hits the same error twice on the same row or file.
    - If the cause is small, fix it and say so in the summary. If it needs an "Ask first" item of rule 17, stop and ask.
19. **Clean-desk flush (owner).** Before the final reply of a finished task, save its lessons, open items and state in their permanent file.
    - A memory note or plan file needs no permission. Rule files, `docs/QUESTION_METHOD.md` and game files only as rules 1 and 17 allow. `CHANGELOG.md` only with a commit (rule 7).
    - End the reply with 3 lines: `Saved to disk`, `Uncommitted / open`, `Next step`.
    - Overwrite the state note, never append. Retire a dated or finished note in the same flush `MEMORY.md`: about 30 lines, 4 KB, 150 characters a line. Upkeep: RULES_FULL rule 19.
20. **No helper agents (owner).** No helper agents or sub-sessions for reviews or searches, and don't recommend them. Split a big task into steps.
    - One exception: the helper review of a theme, one agent, once per theme (`docs/ADDING_QUESTIONS.md`, step 3b and "Helper review").

## Appendix A: Enforced by script (full text in `docs/RULES_FULL.md` Appendix A)
The script judges: don't re-check by hand; read only the failing lines.

| Rule | What the script enforces | Command |
|---|---|---|
| 6 (mechanical part) | version numbers on the page's file links are current (the browser tests stay manual) | `py -I .gitignore/tools/set_versions.py` after a change in `game/`, then `--check` must say OK |
| 12 | the file map (`docs/FILE_MAP*.md`) matches the files, both ways | `powershell -ExecutionPolicy Bypass -File .gitignore/tools/check_filemap.ps1` must say OK |
| 13 | the question check, its guide, `--checks` list and self-tests agree; the real bank's report is compared before and after | `py -I .gitignore/tools/test_check_questions.py`, inside `run_all_tests.py` |
| 16 (c) | registration, data files, script tags, glossary, recordings, `index.json`, doc paths agree | `py -I .gitignore/tools/sync_check.py` |
| 16 (d) | zero regressions after any script, data or game-code change | `py -I .gitignore/tools/run_all_tests.py` (`--quick` while working only) |
| 7 gate | **fast** = whole bank + sync + versions + file map + repetition (+ draft check with `--prefix`); **full** = the whole suite + repetition; a stage that read nothing fails | `py -I .gitignore/tools/questions/theme_gate.py --tier fast\|full [--prefix <Prefix>]` |

## Reader-only checklist (no script checks these; read each, with a quote as evidence)
1. **One right answer:** every wrong option argued against, a quote each, **again after every later change** (full: RULES_FULL, Appendix B).
2. **Natural collocations and native-speaker English:** the answer sits in a natural pairing; read the finished sentence aloud (step 6).
3. **Word type and grammar at the level:** the word is used in the tested type; no grammar above the level (the scripts see only the listed patterns).
4. **Fresh contexts across modes:** the same target word in Multiple Choice and Fill gets different settings, actors and frames (step 4; check 22 sees only identical sentences).
5. **Sentence variety:** moods mixed, the colon shortcut rare, True or False Easy grounded in situations (QUESTION_LESSONS 15).
6. **Suitable for learners, no second bad reading** (kids, teens, adults; rude or sensitive readings, stereotypes).
7. **The difficulty is real** at its level, and options get closer from Easy to Very Hard.
8. **Synonym clusters:** near words get a collocation clue that only the answer fits, one per question (swap test).

## Commands

### Question check
- Short view for chat: `py -I .gitignore/tools/questions/check_brief.py --only 'A1|vocabulary|4|'`.
- Same options as `check_questions.py`. Full report: `%TEMP%\check_brief_full.txt`.
- Full report: `py -I .gitignore/tools/check_questions.py [--only ...]` (no option: the whole bank). Options: `docs/CHECK_SCRIPT.md`, "Check script".

### Other tools
- Changelog entry (rule 7): `py -I .gitignore/tools/changelog_add.py --title "Short title (documentation only)" --body "Two or three plain sentences."`
  - Options `--date YYYY-MM-DD`, `--dry-run`. Add the commit ID by hand after the commit.
- Bank index (counts, quiz lines, where a word is used): `.gitignore/tools/bank_index.py`.

### New theme drafts
- `pool_check.py`, `draft_check.py`, `risk_table.py`: `docs/QUESTION_METHOD.md`, "The tools".

### Audio
- Making and fixing words: the commands are in `AUDIO_GUIDE.md` (read it first).
- Copy approved files to the game: `.gitignore/audio/tools/publish_audio.ps1 -DryRun`.
