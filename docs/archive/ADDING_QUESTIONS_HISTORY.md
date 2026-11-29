# History of docs/ADDING_QUESTIONS.md

Dates, old wording and measurements taken out of the guide. Not current; never needed for a task.

## Dated notes
- 2026-11-19: the guide, `show_section.py`, `bank_index.py` and the deny list were made (see below).
- 2026-11-19: the helper review was approved by the owner and replaced the blind-solve step.
- 2026-11-19: a missing `READ:` line stopped being a reason for a follow-up message (it caused extra round trips).
- 2026-11-21: "run the check after every draft file" was added: a glossary draft edited after the last check turned out to be invalid JSON.
- 2026-11-22: the dialogue line breaks and the repetition and closeness checks were added (owner).
- 2026-11-24: the checks run in Python; the old `check_questions.ps1 -Draft ...` is frozen as the oracle in `.gitignore/archive/tools/ps_oracles/` (read-denied) and gives the same report.
- The written themes 0 to 13 were measured on 2026-11-22 and several repetition limits are broken there (`docs/QUESTION_BANK.md`, "Question repetition").

## Reading cost, as written in the guide
- "Question content method" was about 12.6k tokens; the sections to read about 9k; "How to make a plan" about 2k; the drafting kit about 3k.

## Helper review measurements
- Record of the second-answer canary: with the plain prompt it was missed 2 times in 15 reads (the other 13 caught it); with the two-pass prompt it was caught 3 of 3.
- On themes the owner had already reviewed, about 90% of the findings were false alarms.
- Cost, 2026-11-19: about 75k tokens and 30 to 80 seconds inside the helper per theme of about 110 questions; the reply in the chat about 1k tokens when it follows the limits.
- `blind_sheet.ps1` on theme 9: matched 112 of 112 and found nothing (68k tokens).
- Theme 6 (110 questions, 2026-11-19): Sonnet with the first prompt about 72k tokens and 34 s (53 flagged ids, about half noise, reply about 3.5k tokens in the chat);
  Haiku with the tuned prompt about 85k tokens and 68 s (4 findings on real questions). Both caught both canaries and reported every id read,
  so the cheaper model was **not** cheaper in tokens or time (the price per token was not measured).
  Neither reader flagged the three passive sentences that check 29 finds for free in that theme.
  The prompt change and the model change happened together, so their effects are not separated.

## Why the guide and its "do not read" list exist (2026-11-19)
- A question task used to read about 75k tokens before writing (the File map 10k, the whole "Content" and "Question content method" parts 22k, whole plan and word files, a whole theme file 8k, the glossary 13k).
  The recipe needs about 25k. The owner's quality rules (Review checklist, self-audit) are kept in full; only the reading around them was cut.
- Full reasons and measurements: `docs/ROADMAP.md`, item 14, d.

## Why the kit, the table and "check after every file" exist (2026-11-21)
- The first drafts of themes 11 to 13 cost far more than planned: many natural words were not A1 words (*sky, pet, hole, ground, side, top, direction*),
  files were rewritten in full, one PowerShell text replace corrupted two files, and whole reports were printed in the chat.
  Three themes in one chat made every step more expensive.
- The fix: one theme per fresh chat, the drafting kit read once, the check after every file, the multi-meaning table at plan time.
  The saving is expected, not measured. The owner's decisions: `docs/DECISIONS.md` (2026-11-21).
