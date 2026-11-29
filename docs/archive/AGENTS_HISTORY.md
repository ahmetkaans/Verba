# History of AGENTS.md and docs/RULES_FULL.md

History only, never read for a task. Text removed from the two rule files, as it stood.

## Why AGENTS.md is a short index (2026-11-19)
This file was shortened **only to save context**: the owner's context window drained fast, and the old "always read the whole File map" rule cost about 10k tokens per session. **No quality rule changed** (only the reading rule was shortened); the full wording is in `docs/RULES_FULL.md`. The reading lists, `docs/ADDING_QUESTIONS.md`, the two tools and `.claude/settings.json` belong to the same change. Reasons and measurements: `docs/ROADMAP.md`, item 14, d, and `docs/DECISIONS.md`.

## How RULES_FULL.md began
This is the complete text of the owner's rules, moved here unchanged from the old AGENTS.md on 2026-11-19. **Why:** to save the helper's context (the old AGENTS.md told every session to read the whole 10k-token File map first); no rule was changed or dropped, only moved.

## The old reading rule (superseded 2026-11-19, owner approved)
Kept word for word. Its first heading was "AGENTS.md".

> **Superseded on 2026-11-19 (owner approved):** do NOT read the whole File map first. Read `docs/FILE_MAP.md`, "File map", **section A only** to find your task's row, then the sections it points to (AGENTS.md, "What to read"). The paragraph below is the old wording, kept for the record.

Before doing anything with the game files (`game/index.html` and the files next to it), read the "File map" in `docs/FILE_MAP.md` first, then read in full the README.md and `docs/` (`docs/GAME_*.md`, `docs/DESIGN*.md`) sections it points to for your task (always the map; before you change something, also `docs/DECISIONS.md` and the matching "Change together" row of the map; for a plain question about how things work you may skip those two). When unsure, read more, not less. When it is needed and logical to edit README.md, `docs/GAME_*.md` and `docs/DESIGN*.md` files, you can. README.md file should be filled with important details, the algorithms, anything you will need for the changes in the game files to guide you in the future. `docs/DESIGN*.md` files should be filled with important details about the design process and design language and style. Don't change AGENTS.md unless asked.

## Dates of the rules and notes
| Item | Date |
|---|---|
| rule 2, word recordings; rule 14 | 2026-11-22 |
| rule 9, QUESTION_METHOD; rules 15 and 16 | 2026-11-23 and 2026-11-24 |
| rule 10 wording | 2026-11-19; root cause first and spotted while working 2026-11-25 |
| rules 7 (gate), 17, 18, 19; Appendix A and the gate | 2026-11-25 |
| `sync_check.py` | since 2026-11-24; its doc-path check since 2026-11-25 |
| new theme draft tools | 2026-11-24 |

## Other removed notes
- The rules a script enforces were moved from their own numbers into Appendix A on 2026-11-25; the numbers did not change.
- The old `check_questions.ps1` is frozen as the oracle in `.gitignore/archive/tools/ps_oracles/`.
- Rule 8 called `audio/tools/` "the old-Piper tools" until stage 6; it holds the publishing script.
