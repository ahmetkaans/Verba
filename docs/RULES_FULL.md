# RULES_FULL.md: the full working rules

The complete text of the owner's rules. AGENTS.md is the short index that points here by rule number.
When a rule changes, change it in both places (rule 11). Don't change either file unless asked.
What to read for each kind of task: AGENTS.md, "What to read (and what not)".

## Rules 1 to 5: asking and the game
1. **Ask first.** Before changing any file (code, notes, documents, rules, tools), ask the owner about every important decision and wait for the answers. Rule 17 says what is important.
   - An answer covers only the item it was given for: a question, a request to explain, or a "yes" to one item is not a go-ahead for the other items.
   - When unsure whether something was approved, ask.
   - Made without asking first: the small fixes of rule 17 (made and reported), and the memory notes and plan files that rule 19 lets you write.
2. **Plain files, no build step.** The game is plain files in `game/`: `index.html`, `css/`, `js/`, `data/`, `audio/`, and for the website app `icons/`, `manifest.webmanifest`, `sw.js`.
   - No build step, no tools that must run before the game opens.
   - No image files except the app icons (owner, 2026-12-30), and no audio files except the word recordings in `game/audio/` (owner): one .mp3 per tested word, named after the word, made once by the private audio tools (rule 14) and shipped with a `LICENSE` file. The game only plays them. One more file is allowed (owner, 2026-12-10): the achievement sound, copyright free, in its own folder game/sounds with a short licence note.
   - It must open by double-click from the folder, offline; the website itself starts no exercise offline (owner, 2026-12-30). Nothing is loaded from outside: the Inter font is in `game/fonts/`, with its licence (owner, 2026-12-30). One exception: Google's sign-in and database code, loaded only when sign-in is used (owner, 2026-12-30).
   - File names are lowercase. Private material lives only in `.gitignore/`.
3. **Placeholder content.** Any text the owner has not explicitly named stays lorem ipsum. The list of names fixed by the owner is in `docs/DESIGN_STATUS.md`.
4. **Don't decide open questions.** Do not invent rules for things that are still undecided. Follow the notes in `docs/QUESTION_WORKFLOW.md`, "Open questions", and the open questions in `docs/ROADMAP.md`, and ask the owner.
5. **Numbers live in `CONFIG`.** Change times, points, thresholds and similar values only in the `CONFIG` object, and update the Configuration table in README.md whenever `CONFIG` changes.

## Rules 6 to 8: testing, git, the private folder
6. **Test before handing over:**
   - no errors in the browser console;
   - works at phone width;
   - check both light and dark mode;
   - works with "reduce motion" turned on;
   - exception (owner): when only question or glossary data changes, skip the dark mode and "reduce motion" tests; the phone width check stays;
   - test remembered settings (language, theme, sound, same duration, SmartBoard mode, which questions the cards show, Trick or Treat) in a normal browser, because previews served as `data:` URLs block `localStorage`;
   - works both as a website and by double-click from the folder, offline (README.md, "Testing", "Website check");
   - in the browser pane it is tested on localhost only (`preview_start`, name `verba-static` in `.claude/launch.json`), never by opening `game/index.html` as a file; the double-click test is done in a normal browser (owner);
   - the version numbers on the page's file links are current: after you change any file in `game/`, run `py -I .gitignore/tools/set_versions.py`, and `set_versions.py --check` must say OK before you commit (`docs/ROADMAP.md`, item 11, and README "Website check").
7. **Git.** Commit only when asked, with a meaningful message. Do not push unless asked. **Every commit adds an entry to `CHANGELOG.md`** (README.md, "Changelog").
   - **Gate before a commit and before a merge (owner).** Before a theme commit run `py -I .gitignore/tools/questions/theme_gate.py --tier fast` (add `--prefix <Prefix>` while the theme is still a draft).
   - **Before ANY merge to `main` run `py -I .gitignore/tools/questions/theme_gate.py --tier full`; it must say PASS** (the whole `run_all_tests.py` suite with nothing skipped; a `--quick` run does not count).
   - A merge with a failing full gate waits until the cause is fixed or the owner decides (rule 10).
   - Nothing in git enforces this (no hook is built): the writer keeps the rule, and the report says which tier was run.
8. **Private `.gitignore/` folder.** Its files must never be uploaded to GitHub: never `git add`, commit or push them. The folder is excluded locally through `.git/info/exclude` (a folder named `.gitignore` cannot work as an ignore file).
   - `tools/`: check scripts, test server, play-through test; `questions/` = question-writing helpers; `lib/` = helper library.
   - `audio/`: `tools/` the publishing script, `recordings/` the recordings workspace, `voices/` the Amy voice, `piper15/` the new Piper and its scripts, `third_party/` programs and docs that are not ours, `licence_evidence/`.
   - `drafts/`: drafts in progress, sorted in `themes/`, `proposals/`, `mockups/`, `old/`.
   - `words/`: word lists. `exports/`: generated copies made for other people.
   - `plans/`: theme plans in `questions/`, audio guide and log in `audio/`.
   - `archive/`: only what cannot be remade or may be needed again (old audio, retired notes, retired tools): never changed, never needed for a task.
     Other finished material goes to `.gitignore/Removables/`.
   - For work on a level, read `words/ORG_<LEVEL>_WORDS.md`.
   - Read `words/<LEVEL>_WORDS.md` only when you create a file in the same format as `ORG_<LEVEL>_WORDS.md` (for example for another level), to see how the original word file becomes a useful file for AI, or when the owner asks.

## Rules 9 to 11: drafting, inconsistencies, changes
9. **Draft, validate, review, then write.** Don't add questions (or explanations, glossary meanings or target-word plans) to the files right after you write them.
   - Write the draft in a draft file in `.gitignore/drafts/`, run the check script on it (`docs/CHECK_SCRIPT.md`, "Check script") and fix what it reports.
   - Show the owner a readable draft and remind the owner to ask you to review it against `docs/QUESTION_WORKFLOW.md`, "Review checklist".
   - The quality bar is the textbook tier of rule 15.
   - The review is done by reading, item by item, with a quote as evidence for every hard item; a script result is evidence, never approval.
   - Change the files only after that review and the owner's go-ahead. The steps are in `docs/QUESTION_WORKFLOW.md`, "Workflow: draft → review → write".
   - For new question work at any level (A2 to C1, and new A1 work), the order of the steps, the level rule and the level settings are in `docs/QUESTION_METHOD.md`; grammar topics are in `docs/QUESTION_GRAMMAR.md` (owner).
10. **Check for inconsistencies first.** Check only the files you have read. If two of them disagree, quote both lines, tell the owner, and wait (owner's wording).
    - Before doing anything the owner asks, check whether something in what you have read stands in its way or doesn't fit together: two rules that contradict each other, a rule that contradicts the request, docs that don't match the code (or the code and `CONFIG`), or anything else inconsistent (for example a target-word plan and its questions, or `docs/DESIGN.md` and the page).
    - If you find something, tell the owner what it is and where, suggest a fix, and wait for the answer before you continue.
    - **Root cause first (owner).** When a script fails, a check catches an error, or a step costs extra effort, find the cause before patching. A small, needed fix of that cause is made and reported (rule 17).
    - A backward-compatible guard that stops the whole class of error (a new check plus a self-test (rule 13), a tightened rule, a structural guard) is proposed, and waits for the owner's go-ahead.
    - Never weaken a check, a cap or a CEFR ceiling to make something pass.
    - **Guard what you touch (owner; with rule 16).** When you create or change a file (code, docs, data, private tools), check the parts you touch:
      - they stay modular and in the folder layout of rule 16(a), repeat no fact and stay within the line, section and file limits (`doc_check.py`);
      - they hardcode no level or theme count and add no context-token bloat or search noise.
    - Flag also: `game/data/` near 1 MB (`docs/ROADMAP.md`, "Later, not planned yet: splitting the file"), and a game change that affects the Turkish strings in `game/js/texts.js`.
    - Flag also a change to phone tap targets (`docs/DESIGN.md`, "Layout and tap targets", which lists the allowed smaller buttons).
    - Leave the rest to the scripts. A tiny, obvious fault in a part you already change: fix and report it (rule 17). Structural, architectural or risky: stop, explain in plain words and ask for the owner's opinion.
    - **Spotted while working (owner).** While reading files the task already needs (no extra exploratory reads), note any stale path or doc, inconsistency, or clear token or speed gain in a short "Spotted while working" note at handoff. Touch nothing outside the active task until the owner approves.
11. **Change a rule everywhere.** When you change a rule, a decision, a name, a number or any other fact, find every place it appears and change it in all of them:
    - the docs: AGENTS.md, `docs/RULES_FULL.md`, `docs/ADDING_QUESTIONS.md`, README.md, `docs/FILE_MAP*.md`, `docs/GAME_*.md`, `docs/QUESTION_*.md`, `docs/DESIGN*.md`;
    - the game files: `game/index.html`, the css files in `game/css/`, the code in `game/js/` and the data in `game/data/` (code, `CONFIG`, comments, texts, styles, questions);
    - the check script, and the private files in `.gitignore/` (organized word files, plans; never `A1_WORDS.md` or another original word list, which are never changed);
    - your memory notes.
    - Search (for example with grep) instead of relying on memory, because some rules are written in several places. Then tell the owner which places you changed.
12. **Keep the file map true.** Enforced by a script: full text in Appendix A.
13. **Keep the question check script and its guide true.** Enforced by scripts: full text in Appendix A.

## Rule 14: audio
14. **Audio (the word recordings).** Recordings are made with the new Piper only (`.gitignore/audio/piper15/`) and published with `.gitignore/audio/tools/publish_audio.py`.
    - The old Piper and its scripts are retired to the archive and never used again (owner).
    - Recordings workspace: `.gitignore/audio/recordings/`. The one guide: `.gitignore/plans/audio/AUDIO_GUIDE.md`. Every pronunciation problem: `.gitignore/plans/audio/audio_pronunciation_log.md`. Before any audio work (making, listening, fixing, copying, deleting) read both.
    - (a) **An approved recording is never regenerated** (Piper is random: the same word made twice sounds different). To change a word, `make_fixes.py` makes takes, the owner chooses, and the chosen take is copied (owner).
    - (b) **A theme is made only into its folder in `<LEVEL>_VOICES/`** (`.gitignore/audio/piper15/make_audio.py` never writes into `game/audio/`); only `publish_audio.py` copies approved files to `game/audio/`.
    - (c) **One word, one file.** A word with one pronunciation has one recording. While it is unpublished, an identical copy is in the folder of every theme that tests the word; once it is published, `game/audio/` holds it. The recording script copies it instead of making it again; `publish_audio.py` stops on two different takes in the theme folders.
    - **Finished audio files** go to `.gitignore/archive/audio/` without asking (owner): a word's takes as soon as its choice is in place, its theme and `_made/` copies when it is published (`publish_audio.py` does this itself).
    - **Publishing never overwrites silently:** when a file already exists in `game/audio/` with a different take, `publish_audio.py` says so and the owner decides (keep, replace with `--replace`, or it is another pronunciation of the word).
    - (d) **A word with more than one pronunciation uses the pronunciation of the meaning used in the theme.** This needs a naming rule, glossary links, tool support and a game change that are not built, so ask the owner when such a word appears.
    - (e) **Learn from the log:** before making audio read the log; after the owner listens, add every new mispronunciation, so the next level avoids it.
    - Changing an audio tool or file name rule means updating the guide, the tool's header and `docs/GAME_LANGUAGE_AND_LOOK.md`, "Word audio", together (rule 11).

## Rules 15 and 16: two hats and four habits
15. **Two hats, always.** Work as a software engineer (modular, fast, deterministic, regression-free scripts, code, data and files) and as an experienced EFL teacher (every word split, wrong option, collocation, hint and game mechanic is pedagogical, fair and clear for that CEFR level).
    - **Textbook tier (owner; with rule 9).** A "passable" sentence or a mechanical template is not enough. Every sentence, wrong option and explanation meets published CEFR coursebook quality:
      - natural native collocations; varied openers, moods and clue structures; no subtle repetition.
    - It applies to the items you write or review. Quote each one that falls short, tell the owner, and list them together at the end of the task. No script can prove this.
    - Never sacrifice teaching quality for a quick code hack, and never write fragile or bloated code for a narrow teaching edge case. When they pull apart, say so and ask (owner; `docs/QUESTION_METHOD.md`, "Dual working principle").
16. **Four habits, in every folder (owner).** They apply to the whole project folder and every subfolder, on top of rule 15. The guard of rule 10 applies to all four.
    - **(a) Keep every folder tidy and modular.** The layout (never mix these):
      - `game/` = the production game only (`index.html`, `css/`, `js/`, `data/`, `audio/`); `docs/` = documentation;
      - `.gitignore/` = private, never uploaded: `tools/` (daily tools; `questions/` = question-writing helpers and their tests; `lib/` = helper library), `plans/` (`questions/` plans and word-limit lists, `audio/`), `words/` (word lists and the frequency list), `exports/` (generated copies);
      - `drafts/`: `themes/` = ACTIVE drafts only, `gen/` = generator scripts of drafts, `proposals/` = generated proposal sheets, `mockups/` = HTML mock-ups, `old/` = finished drafts kept for history, `a2_themes_taken_out_*` = content taken out of the game on purpose;
      - `audio/` (as in rule 14), `archive/` (history, never changed, never needed).
    - No temporary file belongs in the tree (use the session scratchpad), and no `__pycache__` folder (set `PYTHONDONTWRITEBYTECODE=1` when running the tools).
    - Whoever works in a folder flags what is stale there: a draft already in the game, a duplicate or retired script, a misplaced or temporary file, a doc that names a path that no longer exists. Nothing is moved or deleted without the owner's approval, and every move updates the file map (rule 12).
    - **A script is retired** (moved to `archive/tools/`) only when its replacement passes a byte-for-byte or golden-output regression on every approved theme and the owner agrees.
    - Keep data indexes, file-name conventions (themes, glossary, audio) and modules decoupled: a new topic, level or game mode is a new data file plus a registration, never a rewrite.
    - **(b) Learn from friction and write the lesson where the next session will read it.** A recurring error, a solver stall, a pedagogical edge case or a manual bottleneck is never only mentioned in chat. Every lesson starts from the root cause (rule 10), not from the symptom. Where it goes:

| Lesson | Its place |
|---|---|
| method or pedagogy | `docs/QUESTION_METHOD.md`, `docs/QUESTION_LESSONS.md` and, for a review rule, `docs/QUESTION_WORKFLOW.md`, "Review checklist" |
| a word or option limit or exception | `plans/questions/word_groups.txt`, `level_share_exceptions.txt`, `glossary_exceptions.txt`, `option_settings.txt` |
| a mistake a script could catch | a new check in `check_questions.py` (or the tool's own check) plus a self-test (rule 13) |
| a working rule | AGENTS.md AND this file (rule 11) |
| an owner decision | `docs/DECISIONS.md` |
| a tool's behavior | its header, the file-map row and its test |

  - Memory keeps the owner's preferences plus ONE rolling state note (`project-a2-themes-progress`).
  - **(c) Keep data and asset wiring synchronized** and **(d) Optimize safely, with zero regressions:** both are enforced by scripts; full text in Appendix A.

## Rules 17 to 20: how to work
17. **Do small fixes; ask about important decisions (owner).** A question the owner cannot follow protects nothing: ask only when the owner's judgment is needed.
    - **Do, then report:** small, needed fixes you would recommend, in code or in teaching, using the best pedagogical and logical judgment (rule 15). Examples: a bug, so that something works as it was already meant to; a small fault in a helper tool; a word outside the level lists; a sentence that is too long; a passive; an a / an giveaway; a wrong option that could also be right; a typo; a stale path.
    - **Ask first:**
      - what players or students experience: how the game behaves, scoring, the timer, saved progress, what a screen shows;
      - teaching decisions: a word's core meaning or tested type, an approved plan (the split of words, the test counts), a level-share exception, the repetition cap of 4, a CEFR ceiling;
      - big or risky code changes: rebuilding how part of the game or a main tool works, deleting things, anything hard to undo;
      - checks and their lists: changing what a check accepts or rejects, or adding one. Never weaken one without the owner's yes (rules 10 and 13).
    - **How to ask:** in plain words, what would change for the owner or the students, your recommendation, and what happens on a "no".
    - **How to report:** a short table at the end of the turn, in everyday language: where, what was wrong, what changed, why.
    - Commit, push, merge and publishing still follow rule 7 and need the owner's yes.
    - A small fix that turns out to need an "Ask first" item is no longer small: stop and ask.
    - **Finished-theme freeze (owner, 2026-12-17).** A theme is frozen when its outside reply has been handled, the questions that reviewer didn't check have been read, there are no script errors (plan approval included) and the owner says so. It is recorded with the date in `docs/ADDING_QUESTIONS.md`, "Frozen themes".
      - Reopen it only for: two right answers, or none; a wrong key, swapped pair or contradicting explanation; a wrong meaning, in a question or pop-up; ungrammatical or broken English (not just stiff phrasing); a word or grammar above the level that is needed to answer; an accidental grammar giveaway (a / an, wrong word type; not a taught collocation); a rude, harmful or unsuitable reading; a problem a teacher or student reports that fits one of these.
      - Everything else gets one line in `.gitignore/plans/questions/FROZEN_BACKLOG.md`, and nobody acts on it unless the owner asks. This overrides the small fixes of this rule.
      - After a fix, read the edited question with every option and run the scripts on the theme; new style or closeness warnings go to the backlog, not back into the theme.
      - A later rule or check reports on a frozen theme only as a warning, unless it fits the reopen list (no script does this yet: raise it when such a check is added).
18. **Circuit breaker (owner).** Stop at once, and do not try the same thing a third time, when:
    - an action drags (a command or tool that runs for more than about 2 minutes; the known long suites, `run_all_tests.py` and the full gate, run in the background and do not count);
    - an action loops (three fix-and-recheck rounds on one question type or one file);
    - or the same error appears twice on the same row or file.
    - Then look for the root cause (rule 10): if it is small, fix it and say so in the summary; if the fix needs an "Ask first" item of rule 17, stop and ask the owner in plain words, with the options and a recommendation.
    - A pile-up of warnings is not a loop; a repeated ERROR is.
19. **Clean-desk flush (owner).** This extends rule 16(b): nothing important may live only in the chat, so the owner can run `/clear` at any moment with no loss.
    - Before the final reply of every finished, self-contained task or milestone (a wired theme, an audit or polish pass, a new tool, a rule change), write the new lessons, audit tables, pending follow-ups and session state into their permanent home.
    - A memory note or a plan / audit file may be written without asking (update the existing file; do not create a new one each time). Rule files, `docs/QUESTION_METHOD.md` and game files only as rules 1 and 17 allow. A `CHANGELOG.md` entry only together with a commit (rule 7).
    - Then end the report with a 3-line status block: `Saved to disk:` (what was written and where), `Uncommitted / open:` (changed files not yet committed, unfinished or unverified items), `Next step:` (the one thing to do next).
    - **Memory hygiene:** overwrite the state note, never append. A dated or finished note is retired in the same flush (moved to `.gitignore/archive/memory_retired/`). `MEMORY.md` stays at or below ~30 lines and 4 KB (each line ≤ 150 chars).
    - **Memory upkeep (trim as you go):** at each flush, shorten any note over about 3 KB (the state note too) and retire finished ones to `.gitignore/archive/memory_retired/` (never delete). Never drop an open item, a reminder, an owner preference or a decision that nothing else records. Report what was shortened or retired in one line.
    - **Ready for a new window (owner).** After each step that finishes something, before replying, save each new detail where it belongs:
      progress, open items and the next step in the state note; owner reminders and preferences in memory; decisions, method and lessons in
      their permanent file (rule 16 table; rules 1 and 17 still apply, so what needs a yes waits in the state note). Before a long step, note
      what is in progress. End the reply with "Safe to open a new window" only when all of it is saved; otherwise say what is not.
    - **No pile-up:** before adding to a note, replace or delete what the new fact makes outdated; overwrite the state note. After saving, run
      `py -I .gitignore/tools/notes_check.py` (it must say OK: note and index size limits, no repeated lines; `--selftest` checks the check).
20. **No helper agents (owner).** Do not use or recommend helper agents or sub-sessions for reviews or searches; do the work in the main conversation and split a big task into steps. The one exception is the helper review of a theme: one helper agent, once per theme (`docs/ADDING_QUESTIONS.md`, step 3b and "Helper review").

## Appendix A: Enforced by script
These rules are checked by a script, so a session runs the command and reads only the failing lines.

12. **Keep the file map true.** The "File map" (`docs/FILE_MAP*.md`) must always match the files.
    - In the same change, update it whenever you add, remove, rename or move a section banner, function, HTML id, data file, code file, CSS section anchor, doc heading or file that the map lists, or change what it says lives where.
    - Then run `py -I .gitignore/tools/check_filemap.py`; it must say OK before you hand over. If the map and the files disagree, fix the one that is wrong and tell the owner (rule 10).
13. **Keep the question check script and its guide true.** When you add, change or remove a check, an option, a number or a file format the script depends on, update in the same change: the script's header, the guide (`docs/CHECK_SCRIPT.md`, "Check script"), the list the script prints with `--checks`, the self-test cases, and every place that quotes the expected result.
    - Run the self-tests and compare the real bank's report before and after: it must stay the same unless the change is meant to change it, and then tell the owner what changed.
    - Never weaken a check to make a question pass.
16. **Four habits**, parts (c) and (d) (parts (a) and (b) are in the rules above).
    - **(c) Keep data and asset wiring synchronized, checked by a script, not by memory.** These must agree whenever content changes: theme registration (`js/topics.js`), the question files and their `<script>` tags, the glossary meanings, the audio files in `game/audio/` and `index.json`, the bank index, the file map and the version numbers.
      - `check_questions.py`, `check_filemap.py`, `set_versions.py --check` and `sync_check.py` do this. Run `py -I .gitignore/tools/run_all_tests.py` after every content change.
      - `sync_check.py` checks registration <-> data files <-> script tags <-> glossary <-> recordings <-> `index.json`, and every path and script name in AGENTS.md, README.md and docs/*.md. It fails only for ACTIVE themes (pending or unpublished content is info); a missing doc path always fails.
    - **(d) Optimize safely, with zero regressions.** Make small, focused, backward-compatible changes (old flags and output formats keep working); never rewrite a working module when a targeted fix works.
      - Never weaken a pedagogical check, a repetition cap or a CEFR vocabulary ceiling to make a question or a test pass.
      - After ANY change to a script or to game code run the whole regression suite and report the result: **one command: `py -I .gitignore/tools/run_all_tests.py`** (the script lists its own steps;
        a self-test whose tool and test data did not change since it last passed is left out, `--all` runs it too (owner, 2026-12-30); `--quick` skips the slow steps and is for working; a full run is needed before a report). For game code also the browser load test (README "Testing"). A change that breaks any of them is fixed or reverted before it is shown.

### The two-tier gate (rule 7)
Script: `.gitignore/tools/questions/theme_gate.py` (owner). Self-test: `questions/test_theme_gate.py` (a step of `run_all_tests.py`).
- `--tier fast` (a few seconds) runs the whole-bank question check, `sync_check.py`, `set_versions.py --check`, `check_filemap.py` and the repetition check; with `--prefix <Prefix>`, `draft_check.py` first.
- `--tier full` runs the draft check (with `--prefix`), `run_all_tests.py --all` without `--quick` (the suite already contains the bank, sync, versions and file-map steps, so they are not run twice) and the repetition check.
- The repetition check (`review_tool.py repeat`): in a game theme changed since the last commit, no wrong option used more than 6 times may be used more than before.
- Every stage must report an item count above zero (quizzes, links, rows, suite steps, draft questions): a check that read nothing never passes (`docs/QUESTION_LESSONS.md`, lesson 9).
- The output is one verdict line, one counts line and only the failing lines.

## Appendix B: Reader-only checklist (what no script can check)
The writer and the reviewer read, with a quote as evidence (rule 9); a script result is evidence, never approval.
1. **One right answer:** every wrong option argued against, a quote each; `risk_table.py` points to where to look (`docs/QUESTION_METHOD.md` steps 3 and 6).
   - **Again after every change (owner),** also a small fix: a new or moved option, bank word, Matching meaning or sentence. Put each wrong option into the finished sentence and write why it cannot be right. If you cannot, the change is not done. Show this list with the change. A script PASS says nothing about it.
2. **Natural collocations and native-speaker English:** the answer sits in a natural pairing (*measure height*, not *a big height*); read the finished sentence aloud (step 6).
3. **Word type and grammar at the level:** the word is used in the tested type; no grammar above the level (the scripts see only the listed patterns, checks 29 and 36 to 40).
4. **Fresh contexts across modes:** the same target word in Multiple Choice and Fill gets different settings, actors and sentence frames (step 4); check 22 sees only identical sentences.
5. **Sentence variety:** moods mixed, the colon shortcut rare, True or False Easy grounded in situations (`docs/QUESTION_LESSONS.md`, lesson 15).
6. **Suitable for learners, no second bad reading:** kids, teens and adults; rude or sensitive readings; stereotypes (`docs/QUESTION_WORKFLOW.md`, "Review checklist", section 4).
7. **The difficulty is real** at its level, and options get closer from Easy to Very Hard.
8. **Synonym clusters:** near words get a collocation clue that only the answer fits, one per question (swap test).
