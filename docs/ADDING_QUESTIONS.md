# Adding questions (read this, not the whole README)

The recipe for writing questions and glossary meanings: what to read and what to run.

The order is always **draft → check → self-audit → review → owner's go-ahead → write**.
The owner's rules apply (AGENTS.md rules 1, 3, 4, 9, 10, 17):
- ask first about important decisions;
- names the owner has not fixed stay lorem ipsum;
- never decide open questions.

## Read only this
Run every command from the project folder.
`py -I .gitignore/tools/show_section.py "<heading>"` prints one section. It searches README and `docs/`.
Add `--file` for another file. `--list` lists the headings; `--find <word>` finds a word.

1. `py -I .gitignore/tools/show_section.py "Confirmed decisions"`
2. Once, before drafting, these sections only (same command, the heading in quotes):
   - `"Never ambiguous"`, `"Target words and difficulty"`, `"How similar the wrong options are"`, `"Writing the questions"`;
   - `"Workflow: draft"` and `"Review checklist"`;
   - for Matching also `"Matching quizzes have a variable length"`.

   **Not** `"Question content method"`: it prints the whole content part, with much that you do not need.
   `"Question types"` is not needed either: the shapes are under "Shapes" below.
3. This theme's part of the plan and of the word list (private files):
   - `... show_section.py "<theme name>" --file .gitignore/plans/questions/PLAN_<LEVEL>_VOCABULARY.md`
   - the same with `--file .gitignore/words/ORG_<LEVEL>_WORDS.md`
   - once per word list also `"Rules for <LEVEL> questions"`.

   **No approved plan for this theme yet?**
   - First read `"Target-word plans"` (it has "How to make a plan") and write the plan.
   - Show it to the owner and save it with "Status: approved by the owner (date)". Do not draft questions before that.
   - A note for the theme in `docs/QUESTION_METHOD.md`, "Theme notes", goes into its plan as a `Notes:` line.
4. What already exists in the theme: `py -I .gitignore/tools/bank_index.py --only '<LEVEL>|vocabulary|<N>|'`.
   Where one word is used (questions and glossary): `... bank_index.py --word banana`.
5. **Once at the start:** the level's drafting kit, `.gitignore/tools/questions/draft_kit_<LEVEL>.md`.
   - It has the level's word list, the words of the lower levels, look-alike words that are NOT in them, and the order of work.
   - A script makes it from `ORG_<LEVEL>_WORDS.md`.
6. **At plan time:** `py -I .gitignore/tools/questions/multi_meaning_report.py --out <file> --level <LEVEL>`.
   - For every word in two or more themes, decide whether they test different meanings.
   - **The meaning on a word card must be the one that game tests** (owner; `docs/QUESTION_METHOD.md`, "Glossary meanings"). Check every tested word, also one with a single stored meaning.
   - Such a word gets tagged meanings in the glossary draft (`docs/QUESTION_METHOD.md`, "Writing the questions"; `docs/DECISIONS.md`, "Confirmed decisions").
7. **A new level** (for example when the owner gives a new `ORG_<LEVEL>_WORDS.md`):
   - First compare its layout with `ORG_A1_WORDS.md`: headings, the "Words" lines, the full word-type list.
   - `py -I .gitignore/tools/check_questions.py --show-level <LEVEL>` shows how the script reads it.
   - Tell the owner every difference, and only then use the tools with `--level`. Do not guess its shape.
   - The number and names of the themes come from `js/topics.js`.
   - Every rule and tool here is for every level; a rule that is only for A1 says so.

**New question work at any level** (A2 to C1, and new A1 work such as grammar; owner): also read `docs/QUESTION_METHOD.md`.
It has the level rule, the level settings and the blueprint step. Grammar topics: `docs/QUESTION_GRAMMAR.md`.
Its section "The tools" lists `pool_check.py`, `draft_check.py`, `risk_table.py` and `theme_gate.py`.

## Do not read
- A whole theme file or glossary file `game/data/glossary/*.js`.
  For a glossary entry, `bank_index.py --word <word>` gives the line; then Read that line range only.
- The whole README or DESIGN.
- `.gitignore/drafts/**/*_ALL.json`, `.gitignore/archive/`, `.gitignore/tools/playthrough.js`.
- The `.mp3` and `.wav` files of `.gitignore/audio/`, `.gitignore/audio/voices/`, `.gitignore/audio/piper15/venv/`.
- `CHANGELOG.md`. At commit time add the entry with `py -I .gitignore/tools/changelog_add.py --title "..." --body "..."`.

`.claude/settings.json` denies Read for some of these (very large, old or binary files; the list is in that file).
The Edit tool cannot change a file it may not read. If `playthrough.js` must change, lift its line for a moment, then put it back.

## Shapes (the correct answer is always FIRST; the game shuffles)
These are the shapes of **vocabulary** questions.
A grammar topic differs (number of options, bank, Matching instruction): `docs/QUESTION_GRAMMAR.md`, "Grammar topics".
- `mc`: `{ "type": "mc", "prompt": "… ___ …", "options": [correct, w1, w2, w3], "explanation": "…" }`
  - **A1 only**, Hard and Very Hard: if all 3 wrong options are from other themes, the audit names the closer option you considered and why you rejected it.
  - A closer option that could be right is never used.
- `tf`: `{ "type": "tf", "prompt": "…", "answer": true, "target": "word", "explanation": "…" }`
  - 4 true and 4 false in a quiz; at most 1 true statement is a bare definition.
  - False statements: absurd or opposite at Easy; one wrong detail at Hard and Very Hard, but still clearly false.
- `fill`: `{ "type": "fill", "before": "…", "after": "…", "answer": "x", "bank": ["x", "w1", "w2"], "explanation": "…" }` (bank of 3 or 4, the answer first)
- `match`: `{ "type": "match", "prompt": "Match each word with its meaning.", "pairs": [ { "left": "…", "right": "…" } ×4 ], "explanation": "…" }`
- Optional (the full table is `docs/QUESTION_TYPES.md`, "Question types"):
  - `target`: the dictionary form when the answer is inflected ("laughs" → "laugh");
  - `targetType`: the answer has several word types;
  - `accept: [...]` (fill).
- Key: `"A1|vocabulary|<N>|<mc|tf|fill|match>|<easy|medium|hard|veryhard>"`, with N as in the topics list (no leading zero: `|4|`, not `|04|`).
- A theme has 16 quizzes. mc, fill and tf quizzes have 8 questions.
  Matching quizzes have a variable length (`docs/QUESTION_METHOD.md`, "Matching quizzes have a variable length").
- Each question is **one line** (a matching question has its pairs on extra lines).
- The file part between `Object.assign(GAME_DATA.questions, ` and `);` must stay valid JSON.

**Dialogue** (two or more people talk in one question; owner):
- Put a **line break `\n` before each speaker after the first**, in the `prompt` (mc, tf) or in `before` / `after` (fill; the blank stays inside its speaker's line).
- At most 3 lines; the words do not change.
- Forms: `Anna: \"...\"`, `Ali says, \"...\"` (also *asks*, *answers*), or two quotes in a row.
- Good: `"prompt": "Anna: \"What's your ___, Tom?\"\nTom: \"It's 130 Green Street.\""`. Bad (check 35 gives an ERROR): the same text with a space instead of `\n`.
- A single speaker needs no `\n`.
- The game shows one speaker per line with the name in bold, so no code change is needed for any level or theme.
- The rest: `docs/QUESTION_TYPES.md`, "Dialogues".

## Steps
1. **Draft** in `.gitignore/drafts/themes/<LEVEL>_vocabulary_<N>_<type>.json` (same shape as the bank: `{ "<key>": [ ...8 questions... ] }`).
   New glossary meanings go in `<LEVEL>_vocabulary_<N>_glossary.json` (`{ "<LEVEL>": { "word": ... } }`). Nothing goes into `game/` yet.
2. **Check the draft:** `py -I .gitignore/tools/check_questions.py --draft <file> --draft-glossary <file>`. Fix every error, read every warning.
   - **Run it after EVERY draft file** (not only at the end), and make a check the last step of every working turn, never an edit.
   - Change files with small Edit calls only: never a text replace in PowerShell, never a whole-file rewrite for a few words.
   - Do not print the whole report in the chat. Run `py -I .gitignore/tools/questions/check_brief.py <the same arguments>` instead (same exit code).
   - It prints the summary, every error, the warnings counted per check (two examples each) and what is new. The full report is `%TEMP%\check_brief_full.txt`.

2b. **Check repetition** (owner: "too many repetitive sentences in structure"). Run it when the four type files are drafted:
   `py -I .gitignore/tools/questions/repetition_report.py --files <the four type files>`
   - `--draft <N>`, `--theme <N>` and no option (one line per written theme) read **A1 files only**. For A2 and higher use `--files` or `draft_check.py`.
   - Limits inside the theme:
     - a wrong option or bank word used at most 6 times;
     - an explanation opening (first 3 words) at most 6 times;
     - "A/An/To X is ..." explanations at most 45 %;
     - a name in at most 6 questions;
     - a 5-word phrase in at most 3 questions.
   - A "-ed / -ing" pair question (answer *boring*, wrong option *bored*) is not counted: the pair is its point.
   - It must say `RESULT: 0 repeated pattern(s)`. Fix by changing the question files, never by loosening the limits.
   - While drafting, mix the shapes of explanations (scene first, "When you ...", "X means ...", a contrast).
   - Give every word a different scene in each question type. The script cannot see the same scene twice (for example the same sentence in Multiple Choice and Fill): look for it in the by-word table of the readable file.

   **To fix a WRITTEN theme** (A1 only: `repetition_propose.py` and `repetition_fix.ps1` read A1 files):
   1. `py -I .gitignore/tools/questions/repetition_propose.py --theme <N> --limit 6`. It changes nothing.
      It writes a sheet `.gitignore/drafts/proposals/propose_theme_NN.md` (each sentence filled in with the new word) and a swaps file.
   2. READ every line (clearly wrong? could it also be right? reads well?) and delete the lines you do not accept.
   3. Apply with `repetition_fix.ps1 -Theme <N> -Swaps <file>`.
   4. Run the repetition report, the check script, `set_versions.py` and the browser load test.

   "POOL TIGHT" and "NO CANDIDATE" lines are the owner's decision (a small word pool), never decided silently.

   **Closeness of wrong options** (owner):
   - Add the theme's words to `.gitignore/plans/questions/word_groups.txt` (group, family, `must:` sets; read its header).
   - Run `py -I .gitignore/tools/questions/option_check.py --theme <N> --level <LEVEL> --detail`. Always give the level: the default is A1.
   - It must have no VETO and no UNKNOWN. A reader judges every TOO EASY / TOO CLOSE line (`docs/QUESTION_BANK.md`, "Wrong options: closeness check").
   - A level without rows in `option_settings.txt` stops the tool: ask the owner for its numbers.
3. **Self-audit twice** (the eight points in the Workflow section).
   - Write `<Prefix>_audit.md`.
   - Make the readable file: `.gitignore/tools/questions/make_readable.py --prefix <LEVEL>_vocabulary_<N>` (it also writes the joined `<Prefix>_ALL.json`).
   - Run the **helper review (3b)** once all four question types of the theme are drafted.
   - Fix what is real and run `make_readable.py` again.
   - Show the owner the readable file and the helper table, and remind them to ask for the review.
   - Do not reread the readable file to check your work (it repeats the JSON). When something must change, fix the `.json` files and run `make_readable.py` again.

3b. **Helper review** (owner; **once per theme**, after all four types are drafted and `make_readable.py` has made `<Prefix>_ALL.json`; see "Helper review" below):
   - `py -I .gitignore/tools/questions/review_sheet.py --draft .gitignore/drafts/themes/<Prefix>_ALL.json --draft-glossary .gitignore/drafts/themes/<Prefix>_glossary.json --out-dir <scratchpad folder>`
   - Start ONE helper agent (model Sonnet) with the text of `<folder>\prompt.txt` as its prompt, and save its reply.
   - `... review_sheet.py --score --out-dir <folder> --findings <reply file>`
4. **Review** only when the owner asks: `py -I .gitignore/tools/check_questions.py --worksheet --draft <file>` and the Review checklist, with a quote as evidence for every hard item.
   A "cold review" means the owner opens a new chat and pastes the readable file there. Never start a helper agent yourself (the one exception is step 3b).
5. **Write** only after the owner's go-ahead.
   - First save the whole-bank `bank_index.py` output (no options) in the scratchpad, to compare in step 6.
   - Then small, exact Edit calls: one question per line, inside the array of its key. A glossary meaning goes next to its alphabetical neighbour in the level's file in `game/data/glossary/`.
   - A whole new theme is written by `.gitignore/tools/questions/build_theme_file.ps1` instead (its glossary words: `merge_glossary.ps1`).
   - Use the Edit tool, never PowerShell strings.
6. **Verify the theme:** `py -I .gitignore/tools/check_questions.py --only '<LEVEL>|vocabulary|<N>|'; $LASTEXITCODE` (the number must be 0; end the theme number with `|`).
   Then the whole bank once, with no options. Compare `bank_index.py` before and after: only the intended counts change.
7. `py -I .gitignore/tools/set_versions.py`, then the same with `--check` (must say OK).
   For a question-only change (AGENTS.md rule 6): the console shows no errors, the new quizzes play in a normal browser and fit at phone width.
   Skip the dark mode and "reduce motion" tests unless code changed.
8. **A new theme data file only** also needs:
   - the script tag in `game/index.html`;
   - a row in the Data file table (`docs/FILE_MAP_GAME.md`);
   - the plan, and the names list in `docs/DESIGN_STATUS.md` (`docs/FILE_MAP.md`, row "A vocabulary theme");
   - "Written so far" under `docs/QUESTION_BANK.md`, "Content (questions)".

   The theme's name is already in `TOPICS_BY_SECTION` (`js/topics.js`; the A1, A2 and B1 vocabulary names exist): look, and add one only for a brand-new topic.
   Then `powershell -ExecutionPolicy Bypass -File .gitignore/tools/check_filemap.ps1` (must say OK).
9. **Commit** only when asked, with a `CHANGELOG.md` entry (AGENTS.md rule 7).

## Helper review (drafts of a new theme, and written themes; owner)
One helper agent reads one sheet file and returns only findings. It is the one allowed use of a helper agent (owner).
**Bulk runs (owner, 2026-11-28): an external review packet replaces the internal helper** (`review_sheet.py --packet <file>`; the owner pastes it into another AI and brings the reply back for `--score`).
A written theme's packet: `review_sheet.py --theme <N> --level <LEVEL> --out-dir <folder> --packet <file>`.
All packets go in `.gitignore/drafts/PACKETS/`; each reply is saved in `.gitignore/drafts/REPLIES/<LEVEL>_vocabulary_<N>_PACKET_reply.txt` (owner).
A packet also asks about suitability, difficulty and copied pop-up meanings. A packet adds an explanation pass (**SENSE**: would a person say it?) with its own 40 lines, and a fourth planted question, a senseless
explanation. `--score` says NOT TRUSTED FOR EXPLANATIONS when it is not reported as SENSE (owner, 2026-11-29). The internal sheet is unchanged.
A vocabulary packet puts its four faults inside four of the theme's own questions, so they cannot be picked out (owner, 2026-12-17); `map.json` names them. The outside reader does not check those four: read them yourself.
Never read the questions in this chat. `review_sheet.py` does the rest (its header is the full usage).

1. **Make the sheet:** `--draft <Prefix>_ALL.json [--draft-glossary <Prefix>_glossary.json] --out-dir <scratchpad folder>` for a new theme, or `--theme <N>` for a written one. It writes:
   - `sheet.md`: one line per question with the answers, a two-pass rubric, 3 planted bad "canary" questions (one in each third), the new pop-up meanings;
   - `prompt.txt`: the exact helper prompt;
   - `map.json`: for the writer only.
2. **Run the helper:** ONE helper, model Sonnet, prompt = the text of `prompt.txt` unchanged.
   It reads only `sheet.md`; never give it `map.json`, the draft files or the key. Save its reply to a text file.
3. **Score:** `... review_sheet.py --score --out-dir <folder> --findings <reply file>`.
   - **NOT TRUSTED** (exit 1) only when a planted question was missed: run the sheet again with the same prompt.
   - The canaries are the evidence: one is always a second-answer canary in the LAST third, so catching it shows the reader got to the end.
   - The `READ:` line is only the reader's claim: a missing or incomplete line is a note, not a reason for a follow-up message.
4. **Verify every finding** against the sheet line the scorer prints.
   - Findings are claims, mostly false alarms (the reader does not know every owner decision, cannot see the word lists, and over-reads). Never forward the raw list.
   - Fix the real ones: draft files for a new theme; Edit calls for a written one (draft, check, review, go-ahead as always).
   - Run the check script; for a new theme run `make_readable.py` again.
5. **Tell the owner** in a short table: finding, kept or rejected, why. The owner's review stays the last word (the helper is the same kind of model as the writer).
6. The rubric in the script is a short copy of the Review checklist: change it with the checklist (AGENTS.md rule 11).
   `blind_sheet.ps1` (answers hidden, the reader picks) is an optional extra for Matching quizzes.
8. **Blind round: optional, not a routine step** (owner, 2026-11-29: after the trial it added little). Only when the owner asks: `blind_packet.py --draft <Prefix>_ALL.json --out-dir <review folder> --packet <PACKETS>/<Prefix>_BLIND.md`.
   The reply is saved as `REPLIES/<Prefix>_BLIND_reply.txt`; score it with `blind_packet.py --score --out-dir <review folder> --findings <reply>`.
9. **Findings log** (owner): every accepted finding gets a row in `.gitignore/plans/questions/review_findings_log.csv` (columns and rules: the `.md` file beside it).
7. **Run the script checks first.** The reader is for what scripts cannot see: second answers, natural English, narrow meanings.

## Frozen themes
A frozen theme is not reviewed or polished again (rule and reopen list: `docs/RULES_FULL.md`, rule 17). Check this list before any question work.

| Theme | Frozen on |
|---|---|
| A1 theme 0 (Greetings and Feelings) | 2026-12-17 |
| A1 theme 1 (Numbers and Amounts) | 2026-12-17 |
| A1 theme 2 (People and Family) | 2026-12-17 |
| A1 theme 3 (School and Classroom) | 2026-12-17 |
| A1 theme 4 (Time and Dates) | 2026-12-17 |
| A1 theme 5 (Home and Daily Routine) | 2026-12-17 |
| A1 theme 6 (Food and Drink) | 2026-12-17 |
| A1 theme 7 (Clothes and Colors) | 2026-12-17 |
| A1 theme 8 (Town and Shopping) | 2026-12-17 |
| A1 theme 9 (Free Time and Sports) | 2026-12-17 |
| A1 theme 10 (Body and Health) | 2026-12-17 |
| A1 theme 11 (Nature and Animals) | 2026-12-17 |
| A1 theme 12 (Travel and the World) | 2026-12-17 |
| A1 theme 13 (Jobs and Technology) | 2026-12-17 |
| A1 theme 14 (Learning and Ideas) | 2026-12-17 |
| A2 theme 0 (Personality and Relationships) | 2026-12-17 |
| A2 theme 1 (Daily Life and Habits) | 2026-12-17 |
| A2 theme 2 (Home and Household) | 2026-12-17 |
| A2 theme 3 (Food and Cooking) | 2026-12-17 |
| A2 theme 4 (Shopping and Money) | 2026-12-17 |
| A2 theme 5 (Clothes and Appearance) | 2026-12-17 |
| A2 theme 6 (Health and Body) | 2026-12-17 |
| A2 theme 7 (School and Learning) | 2026-12-17 |
| A2 theme 8 (Work and Careers) | 2026-12-17 |
| A2 theme 9 (Travel and Transport) | 2026-12-17 |
| A2 theme 10 (Places and Directions) | 2026-12-17 |
| A2 theme 11 (Weather, Nature and Environment) | 2026-12-17 |
| A2 theme 12 (Free Time and Entertainment) | 2026-12-17 |
| A2 theme 13 (Media, Technology and Communication) | 2026-12-17 |
| A2 theme 14 (Opinions, Ideas and Experiences) | 2026-12-17 |

## Traps
- **Do not split `glossary/a1.js` into several files.** The data files are joined with `Object.assign`, which is shallow: a second file with the key `"A1"` would replace the first.
- **Do not trust a plain `^## ` search of a doc.** A code fence can hold such a line (`## Food and Drink` in `docs/QUESTION_METHOD.md`, "Target-word plans"). `show_section.py` skips code fences.
- **One theme per fresh chat** (the owner opens it), the drafting kit read once, the check after every file, the multi-meaning table at plan time.

## Risks the checks do not catch
A second possible right answer, an unnatural sentence, a sentence that can be read rudely, a word above the level.
Only reading catches them (Review checklist).
