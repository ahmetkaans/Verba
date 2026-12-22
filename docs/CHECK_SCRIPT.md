# docs/CHECK_SCRIPT.md

The guide of the question check script. A heading named here that is not in this file is in README.md or `docs/`: print it with `py -I .gitignore/tools/show_section.py "<heading>"`.

## Check script

`.gitignore/tools/check_questions.py` is a **private helper** (Python, standard library only; it reads the private word lists and plans). It does three things:

- it **checks** questions for mistakes by fixed rules;
- it **prepares a reader** (`--worksheet`, `--checks`);
- it **joins a draft to the real bank**, so a draft can be checked before anything goes into the data files.

It never changes a file and never writes questions.
**Its report is evidence, never approval:** every report ends by saying that a reader must still review (AGENTS.md rule 9; `docs/QUESTION_WORKFLOW.md`, "Review checklist").
Its self-tests are `.gitignore/tools/test_check_questions.py`. Both are private and are never uploaded.
The old PowerShell scripts are frozen as the oracle in `.gitignore/archive/tools/ps_oracles/`: change the Python files only.

### Commands

Run them from the project folder. Every command starts with `py -I .gitignore/tools/check_questions.py`; only the options are shown here.
Example: `py -I .gitignore/tools/check_questions.py --only 'A1|vocabulary|2|'`.
`.gitignore/tools/questions/check_brief.py` (the short view) takes the same arguments and exit code.

| Option | What it does |
|---|---|
| *(no option)* | checks the whole bank. The report is **quiet**: only quizzes with a finding, then a summary and the reminder that a reader is still needed |
| `--all` | lists every checked quiz, also the clean ones (the long report) |
| `--only 'A1\|vocabulary\|2\|'` | checks only the quiz keys that start with this text; much faster |
| `--draft draft.json` (and `--draft-glossary glossary.json`) | a draft **joined** to the real bank and glossary (the same keys are replaced) |
| `--worksheet` with `--only '<key start>'` or `--draft draft.json` | pages for a reader; no verdict |
| `--checks` | the numbered checks, and per Review checklist section what the script helps with and what only a reader can do. The script is the single source of this list |
| `--show-level A1` | how `ORG_A1_WORDS.md` is read (`docs/QUESTION_BANK.md`, "Building an organized word file for a level") |
| `--bank-file sample.json`, `--glossary-file glossary.json` | **replace** the real data. Only to test the script (or a sample bank for a new level); for drafts use `--draft` |
| `--plan-dir`, `--words-dir` | where the plan files and word files are (default: `.gitignore/plans/questions/` and `.gitignore/words/`) |
| `--glossary-exceptions-file file.txt` | another list of **meanings left out on purpose** |
| `--level-share-exceptions-file file.txt` | another list of level-share exceptions (check 37), for tests |
| `--topics-file topics.js` | where the theme names are read from |
| `--html` | the page to check (default: `game/index.html`, or `index.html` in the old layout) |

**`--only`**

- Use a **whole theme** (the first three parts of a key) when you need checks 12, 22 and 25, because they compare the quizzes of one theme.
- **Three parts mean one whole theme** (owner, built 2026-12-10): `'A1|vocabulary|1'` and `'A1|vocabulary|1|'` both check the 16 quizzes of theme 1, never theme 10. With more or fewer parts the text is a plain start of a key (`'A1|vocabulary|1|mc'`, `'A1|vocabulary'`).

**`--draft`**

- Without `--only`, the whole themes the draft touches are checked.
- A draft quiz with no finding is named at the end, so you know it was checked.

**`--worksheet`** prints each Multiple Choice sentence with every option in the blank, each Fill sentence with every bank word, each Matching meaning with the words to rule out, the word types from the word list, and the glossary meanings (the word type the question uses is marked with `*`).

**Glossary exceptions:** the default list is `.gitignore/plans/questions/glossary_exceptions.txt`, lines `<level> | <word> | <word type> | <reason>`. A word type of a tested word that is missing from the glossary is an error, unless it is on this list.

**`--html`**

- The real questions and the glossary are read from the `data/questions/` and `data/glossary/` files next to that page (joined in file name order).
- In the old layout they were two JSON blocks inside the page; the script still reads them when there are no data files.
- The `CONFIG` numbers and topic names are read from the page and the `js/` files next to it, wherever they are written.
- A data file that is not valid JSON, or has no `Object.assign(GAME_DATA...)` call, is reported as an error.

**Exit code:** 0 = no errors, 1 = errors found. Warnings never change it.

### Reading the report

- **ERROR** must be fixed. **warning** must be read as a teacher: fix it, or explain to the owner why it stays. Nothing is hidden: the summary line counts both.
- The first line is the summary: `Question check: 224 quizzes, 0 errors, 89 warnings`.
- After the report come the **Info lines** (checks 33 and 34); they are not counted in that number.
- When only some quizzes were checked it says so, for example `16 quizzes (of 224 in the bank; only keys that start with 'A1|vocabulary|1|')`.
- Each finding is written `[check number] where - message`, under its quiz key. A quiz from a draft is marked `[draft]` (also in the headers of the checks that compare quizzes, such as 26).
- A draft run checks the **whole theme**, so it also shows the theme's old known warnings ("Known warnings"). Look first at the lines under a `[draft]` header, and at the line "Draft quizzes checked, no finding".
- The last lines are the **reminder**. They are always there. "0 errors" means only that the mechanical checks passed.

### The checks

`--checks` prints the live list; this is the same list with the reasons.
Checks 16 and 19 are done by a reader, and 27 was removed.

- **Moved to the review:** check 16 (a Matching meaning contains one of its 4 words, except on purpose at Very Hard) and check 19 (the same sentence frame again and again) are judged better by a reader. They are in the Review checklist (sections 5 and 9). The worksheet shows a Matching meaning that contains one of its words, as a help.
- **What no script can check:** that only one option is right, that the English is natural and at the level, that the content suits learners, the difficulty, whether an explanation teaches. `--checks` lists this per section.
- **The script is a checker, not an authority:** when it flags correct English, fix the script and tell the owner. **Never weaken a check just to make a question pass**; if a check finds a real mistake, fix the question.

#### Checks 1 to 26

| Group | No. | What it checks |
|---|---|---|
| A. Structure | 1 | valid quiz key |
| | 2 | question count, and the plan's Matching count |
| | 3 | required fields (a `target` must be a form of the answer; a list note in brackets, as in "bank (river)", is not part of the word, also in checks 11, 12 and 25) |
| | 4 | shapes, and the optional `accept` list of a Fill question |
| | 5 | True or False 4 / 4 |
| | 6 | explanation 1–3 sentences |
| B. Word rules | 7 | every word in the lists, or a normal form, a known past form of a listed word, a name or a known place; unknown forms are listed for a hand check |
| | 8 | tested words only from the quiz's category or Both (a grammar quiz of A2 and higher may also test Vocabulary words), never written in digits |
| | 9 | exception words only in their own grammar topic |
| | 10 | no British spellings (*autumn* is allowed in a question that tests it), and not the phrases *at weekends* or *the staff are / have / treat* (*flat* is allowed in a question that tests it as the adjective: `targetType`, or the pair's `type` in Matching) |
| | 24 | an ordinal in digits has the right ending: 1st, 2nd, 3rd, 4th, 11th–13th, 21st |
| C. Plan match | 11 | targets = the approved plan |
| | 12 | no target twice in a quiz, and every planned word tested |
| D. Never ambiguous | 13 | Multiple Choice options share a word type with the answer (grammar quizzes do not compare the option *not*; owner) |
| | 14 | no wrong Fill bank word within the spelling tolerance of the answer or of an `accept`ed form (error), or `$WARN_FILL_DISTANCE` (2) letters or fewer away from it (warning) |
| | 15 | the answer (or an accepted form) is not already in the sentence (grammar quizzes: only the exact answer counts, so *is* in the sentence does not flag *isn't*) |
| | 17 | no duplicate or near-duplicate questions |
| E. Variety | 18 | at most 2 questions start with the same two words |
| | 20 | a name or city in at most 2 questions per quiz (*Anna's* counts as *Anna*) |
| | 21 | each sentence at most about 12 words at A1, 15 at A2, 18 at B1, 20 at B2 and 22 at C1 (`$MAX_WORDS`; a prompt may have several sentences) |
| | 22 | no sentence reused in another quiz of the theme. It compares the words only: a Multiple Choice prompt and a Fill sentence that differ only in blank, spacing or punctuation are the same |
| E2. Balance (owner) | 25 | coverage: once all 4 quizzes of a difficulty exist, the most tested word is tested at most `$COVERAGE_MAX_GAP` (1) time more than the least tested (warning) |
| | 26 | in one Multiple Choice or Fill quiz no word is a wrong option in more than `$MAX_WRONG_PER_QUIZ` (3) questions, and no two questions have exactly the same options (warning) |
| F. Glossary | 23 | the glossary; see below |

**Check 23, glossary**

- Every tested word has an entry with a sense for every word type of its level, and no other types, except a type on the exceptions list.
- A word with several word types has `targetType` / pair `type` naming the one used.
- When a word type has more than one sense, each carries `"for"` tags and every quiz that tests the word must match **exactly one** of them. None = "a meaning was forgotten"; two equal matches = error.
- A tag must match at least one quiz key.
- In a whole-bank run, a sense that is one of several of its type and is the tested sense of no quiz gets a warning.
- Meanings use words of the level and American spelling, and don't contain the word itself.

#### Checks 28 to 34

They **point a reader at lines**. They never prove a mistake and never change the exit code (owner). 28 to 32 are warnings.

| No. | What it flags | What it can wrongly flag |
|---|---|---|
| 28 | `a` / `an` right before the blank (Multiple Choice prompt, or end of Fill `before`) and the options do not all start with the same kind of sound (*hour*, *honest* count as vowel sounds; *university*, *one*, *use* as consonant sounds) | a collocation that is the point of the question |
| 29 | grammar above the level in sentences, explanations and Matching meanings (A1, A2 and B1; B2 has no list: past perfect and third conditional are B2 grammar) | a normal sentence with a participle used as an adjective |
| 30 | *all / always / never* in a **true** True or False statement or a Matching meaning; a negative word in a false statement | a statement true for every case although it has *all* or *only* |
| 31 | a short list of phrases and words that can be read rudely or unkindly (`$RUDE_RE`): the reader quotes what was checked. ERROR: *sex* or *sexual* as a wrong option or bank word (a fixed list in the script, owner 2026-12-17) | an innocent sentence (*go out with friends*) |
| 32 | capital letters on options: all capitalized when the blank starts a sentence or a quote, none otherwise | an unusual proper word |

- **29, A1:** *so ... that*, past continuous (*was / were + -ing*; adjectives such as *boring* and nouns such as *morning* are skipped), present or past perfect, passive (*is made of / in / from*, *is known by*), *if ... would*.
- **29, A2** (the list in `docs/QUESTION_METHOD.md`): *so ... that*, passive, past perfect (*had + past participle*), *if ... would* (but not *would like / love / prefer*). The light-use grammar of A2 (past continuous, simple present perfect, first conditional) is not flagged; a reader keeps it to a few questions.
- **29, B1** (the list in `docs/QUESTION_METHOD.md`): only past perfect (*had + past participle*) and third conditional (*if ... would / could / might have*).
- **29** does not flag *must be*: "Everyone must be quiet" is fine; only *must be* for guessing is not allowed, and a script cannot tell them apart.
- **30:** *than all* is skipped. *many* is itself a hedge, and *only* or *all* in a clearly false statement is fine, so they are not flagged (owner). The negative half is for vocabulary only: grammar quizzes need wrong negative sentences (owner).
- **31:** the list holds *sleep with, go out with, make love, sexy, naked, kiss, fat, hate* and a few more.
- **32:** names, days, months, languages and *T-shirt* are exempt; a Multiple Choice prompt with no blank is skipped.

**Info lines** (printed after the report under "Info", **not counted as warnings**):

- **33:** a word that is a wrong option `$STOCK_WRONG_MIN` (6) or more times in a theme and never an answer there (the "stock distractors": *shoe, door, tree*).
- **34:** a Hard or Very Hard Multiple Choice or Fill quiz where `$NO_THEME_MIN` (4) or more questions have no wrong option from the answer's own vocabulary theme (see "Hard and Very Hard distractors" in `docs/QUESTION_METHOD.md`, "Options and banks").
- Weak options are allowed at A1 when safety needs them, so 33 and 34 only show the size of the problem. They can wrongly flag words that belong to two themes or to Both.

#### Check 35: dialogue layout

An **ERROR**, unlike 28 to 34 (owner).

- Error: a Multiple Choice / True or False `prompt`, or a Fill `before` + `after`, that holds two speaker parts and no `\n`: "dialogue on one line ... put each speaker on a line of their own".
- A speaker part is `Name: "`, `says, "` / `asks, "` / `answers, "`, a quote right after a quote, or a quote followed by *says* / *asks* / *answers* and a word.
- Warnings: a dialogue of more than 3 lines; a `\n` in a text with fewer than two speaker parts.
- See `docs/QUESTION_TYPES.md`, "Dialogues".

#### Checks 36 and 37: the level rule

A2 and higher, **vocabulary quizzes only** (owner; `docs/QUESTION_METHOD.md`). A1 has no lower level, so neither runs there.
A grammar quiz follows check 40 and "Grammar topics" in `docs/QUESTION_GRAMMAR.md`.
A word is "of the level" when it, or a form of it, is in `ORG_<LEVEL>_WORDS.md` (for a phrase: any of its words).

- **36 (warning):** the tested word (the answer, the `target`, a Matching word) is not in the level's list, so it is a lower-level word (or a form the script does not know). A lower-level word is never the tested word.
- **37 (ERROR):** most wrong options (Multiple Choice) or wrong bank words (Fill) must be words of the level: with 3 wrong options at most 1 may be lower-level, with 2 none. The first message names the words.
- **Exceptions to 37** (owner): `.gitignore/plans/questions/level_share_exceptions.txt` lists answer words that may have up to N lower-level wrong options (for a 2-word Fill bank at least one level word stays).

#### Check 38: the theme rule

A2 and higher; warning (owner). Wrong options follow an order of preference: the theme's own words, then lower-level words, then words of other themes (`ORG_<LEVEL>_WORDS.md`, "Tested part").

- A wrong option (or bank word) that is a word of **another vocabulary theme** of the level, and of none of the answer's own themes, is named with its themes. Both words and lower-level words are never reported.
- It is a warning because a small theme may run short: the writer may then keep the word and says why in the audit (never decided silently).
- The correct answer and the Matching words always come from the tested theme.
- The theme is found from the answer's word (a word in two themes counts for both), so it needs no theme list in `topics.js`.
- The blueprint tool has the same rule as B10 (it reads the line `theme: <name>` of the blueprint file).

#### Check 39: one word type per level

A2 and higher; warning (owner; level rule 5 of `docs/QUESTION_METHOD.md`).
A word of the level is tested only in the word types `ORG_<LEVEL>_WORDS.md` ("word types (full list)") gives it, never in a type taught at a lower level (A2 *cook* is a noun, so *cook* as a verb is an A1 use; A2 *free* is an adverb, not the A1 adjective).

It reports:

- (a) a `targetType` that is not one of the level's types of the answer word;
- (b) a wrong option (or bank word) that is a word of the answer's theme or a Both word and has no level type in common with the answer's type (the `targetType`, else the answer's level types).

Words of a lower level only are not checked; the rest of a sentence follows rule 2. A warning, because the script cannot see which sense a sentence uses: the writer decides.
The blueprint tools prevent it earlier (`blueprint_solve.py` uses a theme word only in its level types; the plan lines `Tested types:` and `Only as:`).

#### Check 40: words of the level in a grammar sentence

A grammar Matching question is read on both sides of its pairs. A Fill question with several blanks (grammar only) has its own shape check under 4 and 32: `between`, a rival for each blank, lower case bank, one `accept` list per blank.

A2 and higher, grammar quizzes only; warning (owner; "Grammar topics" in `docs/QUESTION_GRAMMAR.md`).
The sentence (`prompt`, `before`, `after`; not the options or the explanation) has at least `GRAMMAR_MIN_LEVEL_WORDS` (1) word(s) of the level's own list (any category), so a grammar quiz built on A1 verb forms still carries the level's vocabulary.
A warning, because a question that needs a very plain sentence may still be right.

#### Checks 41 and 42: varied openers and Matching explanations

Warnings (owner; `docs/QUESTION_METHOD.md`, "Steps", 3, and "Explanations and names"). Every level; quizzes written before 2026-11-28 may show them.

- **41:** in one Multiple Choice, Fill or True or False quiz, `$SAME_OPENER_MIN` (3) or more questions start with the same word, or start with an article (*a / an / the* + a word, whatever the word). A sentence that starts with the blank is not counted. It does not judge the mood (question, imperative and so on): a reader does.
- **42:** vocabulary Matching quizzes only. The explanation holds the whole `right` text of a pair, or says *means* `$COPIED_MEANS_MIN` (2) or more times. It cannot see a meaning copied with a word changed: a reader does.

#### Check 43: all the words in a Matching explanation

ERROR (owner); vocabulary Matching quizzes only, every level. The explanation uses all four words of its own question. A missing word means the explanation does not teach it, or belongs to another question.

- A simple form counts: plural, *-s*, *-ed*, *-ing*, *-er*, *-est*, the listed irregular forms, and *leaf / leaves*.
- Another word does not count (*read* for the noun *reading*; *retired* for *retire* when the question tests both).
- A phrase needs all its parts in order, with up to 2 words between them (*put her coat on*). A list note in brackets is not part of the word.
- It cannot see the sense: a reader checks that the word is used in its tested meaning.
- If a real form is not recognized, use the base form in the sentence. Do not weaken the check.

#### Check 45: a Matching meaning that holds a question word

Warning (owner); vocabulary Matching only, every level. A meaning holds one of the four words or a relative (*exist* / *existence*, *unexpected* / *expecting*): a shared start of 5 letters covering three quarters of the shorter word, after *un-, in-, im-, dis-*. It misses short roots (*nurse* / *nursing*) and can flag unrelated look-alikes: a reader decides.

#### Check 44: a Matching meaning copied from the pop-up

Warning (owner, 2026-11-30); vocabulary Matching quizzes at Hard and Very Hard, every level. A pair's meaning is compared with every pop-up meaning of its word at that level.

- It warns when the meaning is identical, has the same content words, is nearly the same, or is a piece cut from the pop-up meaning (the rules: `.gitignore/tools/lib/copied_clue.py`).
- A meaning that is the pop-up meaning plus a situation or an example is not warned: `bulk.py` lists it for a reader.
- It cannot see a copy made with other words (synonyms): a reader does.

#### Grammar quizzes: checks 4, 12, 14, 23 and 26

Every level (owner). Vocabulary quizzes are unchanged. A grammar question's `target` is the tested form (*am*, *is*, *are*).

| No. | In a grammar quiz |
|---|---|
| 4 | a Multiple Choice question may have `MC_MIN_OPTIONS` to `MC_OPTIONS` options |
| 12 | a form may come back, but it is the target of at most `$GRAMMAR_MAX_SAME_FORM` (4) questions of one quiz; Matching pairs are not counted |
| 14 | no spelling-distance rule for the Fill bank or `accept` (*walk / walks* may stand together; grammar Fill gives no half points) |
| 23 | no glossary entries are asked for |
| 26 | skipped, because the options of a grammar quiz repeat |

#### How words are read

- **Inflected words:** a word is read both as written and as a form of another word (*thanks* = the noun / exclamation, or *thank* + s). Check 13 passes an option if any reading has the answer's word type.
- **IT** (information technology, B1) is not the pronoun *it*: only *IT* written in capitals counts as that word (`$_CAPITAL_RE`; findings show it as `it-abbr`). Capitals do not matter for any other word.
- Curly and straight apostrophes are the same (*o’clock* = *o'clock*). A typed answer *oclock* also counts for *o'clock* (Fill; `docs/QUESTION_TYPES.md`, "Typed Fill in the Blanks").
- A word written the same in two categories (*like*: "like (similar)" is Grammar, "like (find sb/sth pleasant)" is Both) counts as both, so check 8 accepts it in either.
- **Digits** (the rules: `docs/QUESTION_BANK.md`, "A1 word lists"): a number in digits is one word for the script (`12`, `3rd`, `10:30`, `1,000`, `555-0123`).
  - It is never an "unknown word". It counts in the sentence length (check 21) and in the duplicate and pattern checks (so "Tom is 12" and "Tom is 13" are different questions).
  - A hyphenated number (*twenty-one*) is split into its parts, and a times sign `x` between numbers is ignored.
  - Digits in the tested part are an error (check 8), and a wrong ordinal ending (*2th*, *13rd*) is an error (check 24).
  - The script cannot check arithmetic or whether a number fits the situation: that is for the review.
- **Language names** (*English, Spanish, French*; owner) are known words for checks 7 and 23 (`$LANGUAGE_WORDS`), and check 20 does not count them as names. Use them only where natural ("an English lesson", "Spanish is a language"), never to fill a sentence. The names list stays for people and cities.
- **Holiday names** (*Halloween, Valentine's Day, April Fools' Day*; owner, for the date clues in Time and Dates) are allowed the same way (`$HOLIDAY_WORDS`: *halloween, valentine, valentines, valentine's, fools*). Checks 7 and 23 do not list them, and check 20 does not count them as names.
  - Never forced. No religious holidays (Christmas, Easter) and no national days. *New Year's Day* needs no exception because all its words are A1.
- The name list, irregular forms and British spellings are lists at the top of the script; extend them when needed (e.g. add a missing irregular past form such as *broke = break*).

### Writing questions with it

The steps are in `docs/ADDING_QUESTIONS.md` only (read list, shapes, commands, steps).
The rules behind them are in `docs/QUESTION_WORKFLOW.md`, "Workflow: draft → review → write" and "Review checklist".

### What the script depends on

- **The bank:** the files of `game/data/questions/` (joined in file name order), each key `level|category|topicIndex|type|difficulty`, and the glossary files of `game/data/glossary/`. With `--html`, the data folder next to that page is read.
- **Topic names:** the `TOPICS_BY_SECTION` lists in `game/js/topics.js`, found by searching for text like `'A1|vocabulary': [` with one quoted name per line ending in a comma. Do not write that text anywhere else in the game files.
- **`CONFIG` numbers it reads** (in `game/js/config.js`, so script and game cannot silently disagree): `SPELL_EXACT_MAX_LENGTH`, `SPELL_SHORT_MAX_LENGTH`, `SPELL_MAX_EDITS_SHORT`, `SPELL_MAX_EDITS_LONG`, `QUESTIONS_PER_QUIZ`, `MC_OPTIONS`, `MC_MIN_OPTIONS`, `MATCH_PAIRS`, `MATCH_MIN_QUESTIONS`, `FILL_BANK_MIN`, `FILL_BANK_MAX`.
  - If one is renamed or removed, the script falls back to its own default, so **change the script in the same change**.
- **Word files and plans:** the organized word files `ORG_<LEVEL>_WORDS.md` (the quiz's level and all lower levels) and the target-word plans `PLAN_<LEVEL>_<CATEGORY>.md`. The headings and line formats are in `docs/QUESTION_BANK.md`, "Building an organized word file for a level" and `docs/QUESTION_METHOD.md`, "Target-word plans".
- **How a word file is read:** `--show-level A1` prints the word counts per category, the themes and topics with their word counts and the exception words, and stops with `Result: OK.` or a list of problems.
  - A1 shows 899 rows for the 901 entries because the script counts unique words (*second* and *like* have two entries each). Use it for every new organized word file.

### Known warnings

- **Expected result:** 0 errors.
- **Warnings:** `check_brief.py` lists what is new since the last run, and that is what to read.
- **Judged or explained families:**
  - checks 30 and 31, judged false alarms; they stay as they are (see "Checks 28 to 34"): quoted negatives such as "OK" means "no", *all* in "all the children who learn together", *goes out with* in the *boyfriend* meaning, *fat* in "a fat cat", *hate* in a false statement;
  - check 26 in the finished Greetings and Feelings quizzes (for example *hello* and *please* are wrong options in 5 of 8 Easy Multiple Choice questions, and several Fill questions have identical banks). The owner has not decided yet whether to change those questions;
  - check 14 in the Numbers and Amounts Fill quizzes (*forty / fifty / sixty* are 2 letters apart on purpose). Check 14 warns only at 2 letters or fewer, because a one-letter typo can reach such a word; farther pairs like *boring / bored* do not warn.
- **Not judged here:** the bank also has older warnings, for example from checks 7, 13, 21, 23, 28 and 32. No judgement is recorded for them, so do not call them accepted.
- Any other warning or error after a change must be read and fixed or explained to the owner. When the owner decides, update this section and README "Testing".

### Changing the script (AGENTS.md rule 13)

1. **Save the current report first:** `py -I .gitignore/tools/check_questions.py --all > before.txt`, with the file in a scratch folder (not in the project).
2. **Make the change.**
   - A new check takes the next free number (never 16 or 19, which stay with the reader, and never 27, which was added and removed once).
   - Add it to the CHECK_NAMES list and to the right line of the REVIEW_MAP list in the script, so `--checks` stays true.
   - Decide error or warning: an error is a rule that has no exceptions.
3. **Add a test** in `test_check_questions.py`: a copy of a real quiz, broken in one way, that must give the new check number. Change the Python script only: the PowerShell originals are frozen.
4. **Compare the reports** with `--all > after.txt`. They must be the same except for what you meant to change. If the real bank's report changes, say exactly what and why.
5. **Run the self-tests:** `py -I .gitignore/tools/test_check_questions.py`. Every test must say PASS and the last line `0 failed`.
6. **Update this guide** (commands, the checks, the expected result), the script's header, README "Testing" and the file map (rule 12), and tell the owner.

Keep the script pure ASCII (non-ASCII characters are written with chr(0x...) codes) and run it as `py -I`.

### Troubleshooting

- **"not valid JSON":** a missing comma or an unescaped quote in the bank or in a draft; the message names the Python error and where it stopped.
- **"no ORG_<LEVEL>_WORDS.md found: word checks skipped":** the word file for that level is missing or misnamed.
