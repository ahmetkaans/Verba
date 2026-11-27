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
