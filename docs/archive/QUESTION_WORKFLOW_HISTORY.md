# History of docs/QUESTION_WORKFLOW.md

Dates and old wording taken out of the workflow and review doc. Not a rule source.

## Owner decisions, with dates
| Date | Decision |
|---|---|
| 2026-11-01 | Spelling tolerance for very short answers (was open question 2): answers of 1 to 3 letters are typed exactly (`SPELL_EXACT_MAX_LENGTH` = 3); longer answers keep the old rule (1 wrong letter up to 5 letters, 2 above). The check script follows the same number. |
| 2026-11-01 | Matching meaning vs pop-up meaning: the owner noted that the same wording can help students memorize, and kept the rule |
| 2026-11-11 | Self-audit and its seven rules; the clue rules in checklist section 3 |
| 2026-11-12 | One readable file for a draft; safety first for weak options; quantifier words; True or False order does not matter; a defining *who* clause is fine at A1; Matching words that must share a question |
| 2026-11-15 | *beer* and *wine* in sentences |
| 2026-11-16 | No second, bad reading |
| 2026-11-19 | Helper review once per theme; the audit line for wrong options from other themes |
| 2026-11-26 | The grammar topic method |

## Where rules came from
- The Review checklist was built from the problems found while reviewing the pilot theme (Greetings and Feelings).
- Self-audit, second pass: in the People and Family Multiple Choice draft the first review found many problems, five of them a second possible answer, and the second pass two more.
- Pilot, above-level words in explanations: *rest, truth, happiness, polite, loud, surprised, shout*. The approved pilot uses a *who* clause.
- The *a paper* mistake was found in School and Classroom: "writes a note on a paper".
- Pilot, typing *he* for *hey* got half points; it is now incorrect.

## Removed section: "Code changes for real questions: done"
All built and tested with lorem questions. Where each is described now:
1. Difficulty in the quiz key (`docs/QUESTION_BANK.md`, "Content (questions)").
2. Variable-length Matching quizzes (`docs/QUESTION_TYPES.md`, "Question types", "Matching").
3. Matching confetti at a final score of 75 or more (`CONFETTI_MIN_MATCH_SCORE`).
4. Matching points with partial points and no penalty (`docs/GAME_SCREENS.md`, "Scoring algorithm").
5. Typed Fill in the Blanks (`docs/QUESTION_TYPES.md`, "Typed Fill in the Blanks").
6. Balanced shuffling of Multiple Choice options (`docs/QUESTION_TYPES.md`, "Question types", "Mindful shuffling").
7. Check script (`docs/CHECK_SCRIPT.md`, "Check script").

Owner's test (2026-11-01): typed Fill in the Blanks at Very Hard (20 s per question) was okay; nothing to change then.
