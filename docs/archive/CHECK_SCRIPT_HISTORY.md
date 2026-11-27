# History of docs/CHECK_SCRIPT.md

Dates, old wording and the record of the move to Python. Not a rule source.

## The removed section, word for word

### The Python port (2026-11-24)

The owner decided on 2026-11-24 to move the read-only question tools from Windows PowerShell to Python (standard library only, run as `python -I`): faster (the whole bank in a few seconds instead of about 1 minute; the 77 self-tests in a few seconds instead of about 2 minutes, because they run in one process) and easier to keep right (no Turkish-locale `i` / `I` problems, no one-item-array traps, UTF-8 and real `json` reading on purpose). Ported: `check_questions.py` (+ `test_check_questions.py`), `questions/option_check.py` (+ `option_check_selftest.py`), `questions/repetition_report.py`; second batch, also 2026-11-24: `questions/blueprint_check.py` (+ `blueprint_check_selftest.py`, 31 cases), `questions/multi_meaning_report.py`, `questions/repetition_overview.py`, `questions/repetition_propose.py` (proved on the A2 theme 3 and 4 blueprints and 8 broken blueprints, six report variants, all 15 A1 themes at two limits: the swaps files and the multi-meaning tables are identical; only the order of hash-ordered lists and of tied names differs). Not ported on purpose: the scripts that change files (`repetition_fix.ps1`, `build_theme_file.ps1`, `merge_glossary.ps1`). `questions/check_brief.py` replaced `check_brief.ps1`. **The `.ps1` originals are frozen and kept as the oracle in `.gitignore/archive/tools/ps_oracles/`** (nothing in them was changed); change the Python files only. (The `CHECK_BRIEF_ENGINE=ps` switch of `check_brief.py` was removed on 2026-11-25: it pointed to a `check_questions.ps1` that is no longer next to the tools.)

**Third batch, 2026-11-24 (owner approved items 1 to 4 of the improvement list; item 5, loading questions on demand in the game, waits):** `make_readable.py`, `check_brief.py`, `bank_index.py` and `review_sheet.py` are ported (the PowerShell originals were retired to `.gitignore/archive/tools/ps_oracles/` on 2026-11-24 after their outputs were frozen in `.gitignore/tools/golden/`; the only edit to an oracle: `make_readable.ps1` now sorts the word types in the by-word table, because their order came from a PowerShell hash table and changed with the word count). `draft_check.py` runs the whole draft check in one command, `pool_check.py` predicts POOL TIGHT / SHORT before a plan is approved, and `risk_table.py` lists, read-only, where a second answer is likely. Each was proved by its own regression test before the next was started (see the file map rows).

**Parity proof (done before any doc or wrapper was changed):** the whole 272-quiz bank (quiet report and `-All`), `-Only` for A2 themes 3 and 4, `-ShowLevel A1` and `A2`, `-Checks`, `-Worksheet` samples (A1 theme 1, A2 theme 4 mc, the theme 4 draft), the real drafts of A1 themes 3 and 10 to 14 and A2 themes 3 and 4 (with their glossaries) and three machine-made "edge-case" drafts (about 20 broken quizzes each, also under made-up keys such as `B1|...`, `A1|vocabulary|99|...`: missing fields, odd keys, dialogues, British words, accept lists, unknown levels and types) gave the **same errors, warnings, info lines and exit codes** in both versions. `option_check` (A1 themes 0 to 14, A2 themes 3 and 4, the theme 4 draft files, a level with no settings, a missing theme) is identical. `repetition_report` (every written A1 theme, the real drafts, the A2 files, changed limits) has the same numbers. The 77 self-tests were ported one by one (`77 passed, 0 failed`).

**Known differences** (all on purpose, none changes a verdict):
- PowerShell kept its hashtables in no fixed order. Where a report lists several things from such a table, the Python version lists them in the order found: the unknown words of one question in warning 7 (`canada, america, usa` instead of `canada, usa, america`), the order of the check 12 / 22 / 25 groups and of the lines of `-ShowLevel`, and, in `repetition_report`, which of several entries with the **same count** are named at the cut-off of a "top N" list (the counts are always the same).
- **A bug of the old script that the port does not have:** a word called `keys`, `count` or `values` hides the `.Keys` / `.Count` property of a PowerShell hashtable. In the written bank the word *keys* is a wrong option in theme 13, so the old script printed **no** check 33 info line for theme 13 (*door* and *shoe*, 6 times each, never an answer); the Python version prints it (`A1|vocabulary|13 - wrong options that are never an answer in this theme: door (6), shoe (6)`). This is the only line that differs on the real bank.
- `avg close` in `option_check` is written `2.8` (the old script wrote `2,8` on a Turkish Windows). Error texts of a broken JSON file name the Python error. The "run with -Checks / -Worksheet" reminder lines and the `--worksheet needs --only` message name the new flags.
- When a draft **replaces** a real quiz key, the quiz moves to the end of the list in both versions (the PowerShell `Add-Member -Force` did that; the Python port copies it on purpose).

## Dates of owner decisions and changes

| Date | What |
|---|---|
| 2026-11-01 | Balance checks 25 and 26; digits |
| 2026-11-12 | Language names |
| 2026-11-13 | Holiday names |
| 2026-11-16 | End a theme number with a bar in --only |
| 2026-11-19 | Checks 28 to 34; check 30 tuned; the older copy of the writing steps removed from this guide because the copies had drifted apart |
| 2026-11-21 | Glossary exceptions option; check 23 changed |
| 2026-11-22 | Check 35 |
| 2026-11-23 | Checks 29 (A2), 36, 37, 38 and the level-share exceptions |
| 2026-11-24 | Python replaced check_questions.ps1; checks 39 and 40; 36 and 37 vocabulary only |
| 2026-11-26 | Grammar quiz rules for checks 4, 12, 13, 14, 23, 26 and 30 |

Checks 39, 40 and the grammar rules: the real bank report was identical before and after each change (self-tests added: four, six and seven cases).

Old wording: the script was once fixed after flagging correct English, as happened with *like* and with names such as *Lisa's*.

README "Testing" used to say: 0 errors and 27 known warnings (16 old, 11 from the checks 30 and 31, all judged false alarms).
