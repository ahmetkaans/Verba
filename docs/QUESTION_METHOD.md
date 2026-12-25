# Question method for every level (A1 to C1)

The method for **new** question work at any level (A2 to C1, and new A1 work such as grammar).
Finished A1 vocabulary keeps its recipe: `docs/ADDING_QUESTIONS.md`.

These still apply (this file gives only the order and what changes):
- the rules of AGENTS.md (ask first, draft, check, review, go-ahead, then write);
- in this file: "Never ambiguous", "Target words and difficulty", "How similar the wrong options are", "Writing the questions";
- `docs/QUESTION_WORKFLOW.md`, "Review checklist", and `docs/QUESTION_BANK.md`, "Question repetition".

If this file and those sections disagree, ask (rule 10).

Grammar: `docs/QUESTION_GRAMMAR.md`. Lessons learned: `docs/QUESTION_LESSONS.md`.
Tools: "The tools" below.

## Question content method

How real questions are planned and written. These are the owner's decisions.
They apply to the **vocabulary themes** of every level; the examples are from A1 Vocabulary.
Grammar topics follow `docs/QUESTION_GRAMMAR.md`, "Grammar topics".
Ask the owner about anything this section does not cover, and see `docs/QUESTION_WORKFLOW.md`, "Open questions".

### Never ambiguous (most important rule)

Every question has **exactly one** correct answer. Wrong options may be similar to the answer, but none of them may also be correct in that sentence.
The sentence must give enough context to decide.
Before finishing a question, check every wrong option and ask: "Could this also be right?" If yes, change it.
This rule has no exceptions, at any level or difficulty.

### Target words

- A question's **target word** is the word it tests: the correct option in Multiple Choice, the word for the blank in Fill in the Blanks, the word a True or False statement is about, and the 4 words in a Matching question.
- **Vocabulary Matching pairs are word ↔ short meaning** (*banana ↔ a yellow fruit*). The meaning is written only with words of that level (and lower levels). Each meaning fits **only one** of the 4 words, so the question is never ambiguous. The meanings are not target words.
- Target words of a vocabulary quiz follow the word-list rules: they come only from Vocabulary or from Both.

### Target words and difficulty

- Each vocabulary theme's words are **split across the four difficulties** by how frequent and how difficult they are:
  - **Easy**: the most frequent, concrete, easiest words (e.g. *apple, mother, red*).
  - **Very Hard**: the least frequent, more abstract or harder words (e.g. *opinion, situation*).
  - Medium and Hard: in between.
  - The four groups are about the same size, and **each has at least 8 words** (one Multiple Choice quiz needs 8 different answers).
- **How frequency is decided:** look for a trusted, published word frequency list on the internet and follow it. Only if no trusted list can be found, Claude decides from its own knowledge (frequency and how concrete the word is). Either way, the owner checks the split in the target-word plan. Say in the plan which source was used.
- **Expected progression, not cumulative.** Each difficulty tests its own words. Harder difficulties do not re-test the easier difficulties' words. Students are expected to go from Easy to Very Hard, like units in a course. The game does not lock difficulties; the button order (Easy → Very Hard) suggests the path.
- So **each difficulty has its own quiz** for each question type: 8 questions for Multiple Choice, Fill in the Blanks and True or False, and a variable number for Matching (see below).
  For A1 Vocabulary: 15 vocabulary themes × 4 question types × 4 difficulties = **240 quizzes** (1,440 Multiple Choice, Fill in the Blanks and True or False questions, plus the Matching questions).
- Code: `quizKey()` includes the difficulty (key `level|category|topicIndex|type|difficulty`), see `docs/QUESTION_BANK.md`, "Content (questions)".

### How similar the wrong options are

Wrong options get **more similar to the answer** in two directions at once: from lower to higher levels (A1 → C1) and from easier to harder difficulties (Easy → Very Hard).

| | Easy | Very Hard |
|---|---|---|
| **A1** | very different options, even from other vocabulary themes (*apple / chair / blue / run*) | same vocabulary theme and word type (*breakfast / lunch / dinner / meal*) |
| **C1** | clearly different meanings, all C1-level | near-synonyms that need fine judgment (*reluctant / hesitant / unwilling / averse*) |

- Medium and Hard, and the levels between A1 and C1, sit in between.
- **At Easy, clearly unrelated wrong options are fine at every level** (same word type); from Medium up, above A1, each wrong option must be one a student could consider (owner, 2026-11-29).
- However similar they are, "Never ambiguous" always applies.
- Wrong options of a vocabulary question always have the **same word type** as the answer (a noun for a noun, a verb for a verb) and the same form (*went / came / ate*, not *went / come / eating*), so the grammar never gives the answer away.
- Wrong options follow the word-list rules: from the quiz's own category or Both (so A1 Easy may use words from other vocabulary themes). A2 and higher: see "The two word rules".

### Matching quizzes have a variable length

A Matching question has 4 words, and **a word appears only once in a Matching quiz**.
So a Matching quiz cannot have 8 questions (that would need 32 words at one difficulty). Instead, its length is chosen to keep repetition smooth:

- **Goal:** across its difficulty's four quizzes, each word is tested about **2–3 times** on average.
- **Rule:** number of Matching questions = round((2.5 × words − 24) ÷ 4), but **at least 2** and **at most words ÷ 4 (rounded down)**. ("24" is the 8 + 8 + 8 answers of the other three quizzes.)
- In practice:

| Words at that difficulty | Matching questions | Matching words |
|---|---|---|
| 8–13 | 2 | 8 |
| 14–15 | 3 | 12 |
| 16–19 | 4 | 16 |

- The number for every Matching quiz is written in the target-word plan.

### Planned, smooth overlap across question types

- A word is tested only at its own difficulty, which has one quiz per question type (4 quizzes).
- Because a difficulty has only about 8–17 words, most words are tested in **2–4 of the 4 question types** at their difficulty. Each time it is a different task: recognize the word (Multiple Choice), produce it (Fill in the Blanks), judge its meaning (True or False), match it to a meaning (Matching).
- A word is **never tested twice in the same quiz**.
- Each time a word appears, the **sentence and context are new**, never the same question in another form.
- Every word is tested **at least once** at its difficulty, so no word is forgotten. Spread the tests as evenly as possible: no word should be tested in all four types while another is tested only once, unless the numbers force it.
- **Roughly equal coverage** (owner): once all four quizzes of a difficulty exist, the most tested word is tested at most **1 time more** than the least tested word (check 25). Count how often each word is tested **in the plan first**, then in the written questions.
- **Fair wrong options** (owner): in one Multiple Choice or Fill quiz, no word is a wrong option in more than **3 questions**, and no two questions have exactly the same options (check 26).
  - Otherwise a student can learn that a word is never right.
  - Spread the wrong options across the quiz's own words, and use a word as the answer in one quiz before using it often as a wrong option.
  - A word that grammar rules out (for example *one* before a plural noun) cannot be a wrong option there.

### Target-word plans

A **target-word plan** is a planning sheet for one vocabulary theme, written **before** any of its questions: it decides which words each quiz tests, like a teacher's scheme of work for a unit.
Questions are written only after the owner approves the theme's plan.

**File.** One file per level and category in the private `.gitignore/` folder (e.g. `.gitignore/plans/questions/PLAN_A1_VOCABULARY.md`), never uploaded.
It has one section per vocabulary theme, in the game's order. Plans are added theme by theme; a theme without a section has no plan yet.

**Format of one theme's section:**

```
## Food and Drink
Status: draft | approved by the owner (date)
Frequency source: <name and link of the trusted list, or "Claude's judgment">

### Easy (14 words)
- Words: apple · banana · bread · …
- Multiple Choice (8): apple · bread · …
- Fill in the Blanks (8): …
- True or False (8): …
- Matching (3 questions, 12 words): …
- Times tested: apple 3 · banana 2 · bread 2 · …

### Medium (…)
…
```

**How to make a plan (follow in order):**

1. **Take the theme's words** from the **Words** line of that vocabulary theme in the level's organized word file (e.g. `ORG_A1_WORDS.md`).
2. **Rank them by frequency.** Look for a trusted, published word frequency list on the internet; if none is found, use Claude's judgment (frequency, and how concrete the word is). Write the source in the plan.
   Use the OpenSubtitles 2018 list (FrequencyWords, https://github.com/hermitdave/FrequencyWords, `en_50k`) unless the owner chooses another.
3. **Split them into Easy, Medium, Hard and Very Hard**: the most frequent in Easy, the least frequent in Very Hard, groups of about the same size, **at least 8 words each**. If the theme has fewer than 32 words, stop and ask the owner.
   - **Frequency + teaching** (owner): start from the frequency ranks, then move a word when a teacher would teach it earlier or later, because it is concrete and taught early (*hungry, sad*) or abstract (*believe*).
   - Keep related words together (*hello / hi / bye / goodbye* in one difficulty; *-ed* adjectives in Hard and *-ing* adjectives in Very Hard). Strict frequency alone gives splits no coursebook has.
   - In the plan, show the strict-frequency split next to yours and say which words you moved and why, so the owner can approve it.
4. **Set the Matching length** for each difficulty from the table in "Matching quizzes have a variable length".
5. **Assign the target words** for each difficulty: 8 for Multiple Choice, 8 for Fill in the Blanks, 8 for True or False, and 4 per Matching question.
   - Follow "Planned, smooth overlap": every word at least once, no word twice in one quiz, tests spread as evenly as possible.
   - Choose for each question type the words that suit it (e.g. concrete nouns for "word ↔ short meaning" in Matching).
   - For a word with several meanings, follow "A word with several meanings": the number of tests decides how many meanings it can cover.
6. **Check with a script** (not by eye) and report the results:
   - every word of the theme is in exactly one difficulty, and every word comes from the theme's Words line;
   - each difficulty has at least 8 words;
   - each quiz has the right number of target words, with no word twice in the same quiz;
   - every word is tested at least once at its difficulty; the "Times tested" line matches the lists.
7. **Ask the owner to review.** Change what the owner asks, check again, then set the status to "approved by the owner" with the date. Only then write that theme's questions.
8. **Don't change an approved plan** once its questions are written, unless the owner asks; then rewrite the affected ones.

### Writing the questions

Write **one vocabulary theme at a time**: the plan, then its 16 quizzes. The steps are in "Steps".

#### Language and order

- **American English** everywhere: spelling (*color, favorite, center*) and words (*vacation, apartment*), as in the word lists.
- **Order of the questions in a quiz (owner).** The stored order needs no special care. The game asks the questions in a new random order on every play and lists the words of the pop-up alphabetically (see `docs/QUESTION_TYPES.md`, "Question types"). So no script checks for ordered answers.

#### The four tasks

Each question type is a different task:
- **Multiple Choice**: choose the correct word from 4 options (recognize).
- **Fill in the Blanks**: 3–4 words are shown above the sentence, and the student **types** one of them into the blank (produce and spell). See `docs/QUESTION_TYPES.md`, "Typed Fill in the Blanks".
- **True or False**: judge a statement about meaning.
  - Each quiz has **4 true and 4 false** statements. A false statement is clearly false, never "a bit false".
  - No negatives in false statements. Statements are about what a word means or what is right to say, never about facts the student can't know.
  - **Difficulty ladder (owner):** Easy false statements are the opposite or clearly absurd. Hard and Very Hard false statements are wrong by one detail or a near-meaning word, but still clearly false.
  - At most 1 of the 4 true statements is a bare definition.
- **Matching**: match each word to its short meaning.

#### Glossary meanings

**Most important (owner):** a word card must show the meaning its game tests. Read every tested word against its card. A one-meaning word used in a new sense passes every script: add the sense, tag both `"for"`.

"Game words" meanings are written once per level, with the word's first questions.

- **Every word type the word has at that level gets its own short meaning** (e.g. *drink*: noun and verb), so the pop-up tells all of them. Never higher-level types or meanings.
- When a word has several types, the question must name the one it uses (`targetType`, or `type` on a Matching pair).
- Use only words of that level (and lower levels), American English, never the word itself. Keep it short, like a learner's dictionary for that level (*banana: noun, a long yellow fruit*). At Hard and Very Hard the Matching meaning of the same word must differ from it; at Easy and Medium it may be the same (`docs/QUESTION_WORKFLOW.md`, "Review checklist"; owner).
- **A word can have several meanings** (owner). The glossary is still one entry per word per level, but the entry may hold several meanings.
  - Write one short meaning for every word type of the word, and one meaning for every sense that a quiz tests.
  - When two senses have the same word type, or when a theme tests two senses in different quizzes, each sense gets `"for": [...]` (quiz-key prefixes, see `docs/DECISIONS.md`); the check script then finds the tested sense of every quiz.
  - A sense that is not tested anywhere is left out and written in `.gitignore/plans/questions/glossary_exceptions.txt`.
  - **A shared word is tested with the meaning that belongs to the theme**,.
  - Before writing, run `multi_meaning_report.py --level <LEVEL>` and decide for every word that is in two or more themes whether the meanings differ.
  - This holds for every level.

#### A word with several meanings

Owner decisions. A word already has 2 or 3 tests in its difficulty, in different question types (the plan's "Times tested"), so:

1. **One test per meaning, never extra questions.** The number of questions of a quiz is never raised to fit a meaning.
   - With **3 tests** the word covers **2 meanings**: each meaning gets its own test, in a different question type, and each question gives enough context to show which meaning it uses (*class*: "The ___ has 20 students." for the group of students; "We have English ___ at nine." for the lesson).
   - With **2 tests** the word covers only its **main meaning in the theme**. A different word type of the same word may take the second test, as *hard* does: the adjective "difficult" in one test, the adverb "with a lot of effort" in the other.
2. **The glossary covers the meanings the questions use**: one short meaning per word type, and one more for each extra sense that a quiz tests when two senses share a word type (tags, see "Glossary meanings"; *miss* has two verb meanings).
   - It lists every word type the word has at that level, each with the meaning its questions use.
   - A meaning that no question uses is not in the pop-up, unless it is simply forgotten: a meaning left out on purpose is written in `glossary_exceptions.txt` (owner).
3. **No question may depend on a second reading.** A True or False statement or a Matching meaning is either true for every meaning it can be read with, or its context shows which meaning it uses; if neither is possible, choose another statement.
   At Hard and Very Hard a FALSE statement tests a likely confusion (a near meaning), never the plain opposite of the word (owner, 2026-12-17).
4. **When a case is too hard, leave a meaning out** (owner).
   - Leave it out of the questions and of the pop-up when it is not the most important one in the theme (*hard* = "not soft", as in a hard chair, is not a school meaning), or there is no test slot for it.
   - Do not look for a clever way to fit it in: textbooks do not go that deep. This also holds for harder cases than these two.
   - Say in the plan's Notes which meaning is left out and why, so the owner can overrule it.

#### Options and banks

- Multiple Choice: 4 options. Fill in the Blanks: **3 bank words at Easy and Medium, 4 at Hard and Very Hard**.
- **Hard and Very Hard distractors** (owner; **A1 only**): when all 3 wrong options come from other themes, the audit says which closer option was considered and why it was rejected. A closer option that could be right in any reading is never used (safety first).
- **Synonyms are never options or bank words together** (*hello / hi / hey*, *bye / goodbye*, *yes / yeah / OK*).
- **Capital letters:** when the blank starts a sentence or a quote, all options / bank words are capitalized (*Hello · Bye · Please · No*); otherwise all are lower case. Add `"target"` with the lower-case dictionary form.
- In Fill, no wrong bank word within 1–2 letters of the answer (*hey / bye*, *angry / hungry*), except planned Very Hard pairs (*boring / bored*).

#### Explanations and names

- **Explanations** are in English and short: **one to three sentences**, only as long as needed to make the answer clear. Use only words of that level (and lower levels): the checklist item "Every word is in the level's list" covers explanations too.
- **When a clear explanation seems to need a word above the level** (owner): first rewrite it with simpler words or give a short example instead of a rule; then, at A2 and above, use words of lower levels; if it is still not possible, do not use the word quietly: ask the owner.
- **Grammar words in explanations** (owner): the main rule stays: explanations use the words of the level.
  - Grammar words are a small exception, used rarely and only when an explanation really needs one, never as a habit or to make writing easier.
  - Which ones each level allows is in "Level settings". None at A1: an absolute beginner may not know *noun* or *verb*. Quoted word endings such as "-teen" are fine at A1.
  - The "Game words" pop-up keeps its small word type labels at every level, including A1, because they show which meaning is used.
- **Names**: a small, international set of first names (e.g. Anna, Tom, Ali, Maria, Ken) and well-known cities (e.g. London, Paris, Tokyo, New York), so names never distract from the tested word.
- **Say it like a person** (owner; every sentence, explanation and meaning, any level). No script can check this.
  - One believable scene or a clear contrast: each part follows from the part before it. Never a sentence made only to hold words.
  - If the words do not fit one scene, choose another scene or a list of things that belong together (Sunday jobs), not unrelated halves.
    A Matching explanation has one more way out (next point but one).
  - Read every new or changed text again on its own, as spoken words, before reporting it done. A passing check is not a reading.
  - Never write many texts in one go and run only the checks: write a few, read them back, then go on.
- **Matching explanations use all four words** (owner; check 43, an ERROR), each in its tested meaning.
- **Matching explanations are synthesized** (owner): never copy the four meanings as "X means ...; Y means ...".
  Tie the 4 words together in 2 or 3 natural sentences (a shared scene or a contrast), in fresh wording, not the text of the `right` column.
  - **When the four words share no natural scene** (owner, 2026-11-30): write two short, unrelated sentences, one for each pair of words.
    Each sentence is still a believable thought of its own. Never force the four words into one strange story.

#### Checking a quiz

- **Correct answer positions are balanced** (Multiple Choice): in each quiz, the correct answer is in each of the 4 positions **exactly twice**, and never in the same position more than **twice in a row**. The game does this when it shuffles, so every play has new positions.
- **Script check of every quiz** when questions are added (not by eye):
  - the target words match the approved target-word plan;
  - no answer word appears twice in the same quiz, and no two questions are copies of each other;
  - True or False has 4 true and 4 false;
  - every word is allowed by the word-list rules.

#### Reading new and rewritten questions (owner)

First read the writer card and lessons. Read the whole question, all options: AGENTS.md "Reader-only checklist", step 6; is the word or its family in the clue? Work one theme at a time; show before and after.

### Theme notes

Extra guidance for some themes.

**Numbers and Amounts** (and any other theme whose target words are numbers):
- The tested part is always a number word written in letters (*ninety*); digits are only context. Compound numbers such as *twenty-one* are allowed.
- Prefer **real-life counting contexts** built from A1 words (age, family, school, shopping, time and dates).
- Use a **sum only as a last resort**, when a number word in the theme's Words line cannot be covered by any real-life context from `ORG_A1_WORDS.md`.
  Write it with symbols only ("5 + 3 = ?"), because *plus*, *minus* and *equals* are not A1 words. A sum has exactly one answer.
  The draft says which questions use sums and why, so the owner can approve each one.

## The tools (private, in `.gitignore/tools/`; run every command from the project folder)

The tools run in Python (standard library only, always `py -I`). Never copy the list of checks into a doc: `check_questions.py --checks` prints the numbered checks and is always right.

| Job | Command | Notes |
|---|---|---|
| Check a draft or the whole bank | `py -I .gitignore/tools/check_questions.py [--draft <file> --draft-glossary <file>] [--only 'A2|vocabulary|3|']` | no option = whole bank; `--show-level A2` shows how a word list is read; `--worksheet` for the review |
| Self-tests of the check | `py -I .gitignore/tools/test_check_questions.py` | run after any change to the script |
| Table of a theme, wrong options | `py -I .gitignore/tools/questions/blueprint_solve.py --level A2 --theme "<name>"` | vocabulary themes only |
| Check that table | `py -I .gitignore/tools/questions/blueprint_check.py --file <blueprint file> --level A2` | vocabulary themes only |
| Choose wrong options from vetted candidates | `py -I .gitignore/tools/questions/pick_options.py <N> --level A2 [--write]` (`--view` prints the questions) | repeat limits and closeness at once; lists what it cannot fill |
| Closeness of wrong options | `py -I .gitignore/tools/questions/option_check.py --theme <N> --level A2 --detail` (or `--file <draft>`) | needs rows in `option_settings.txt` |
| Repetition inside a theme | `py -I .gitignore/tools/questions/repetition_report.py --files a.json b.json` (`--draft <N>`, `--theme <N>`: A1 only) | no option = one line per written theme (A1 only); A2 and higher: `--files` or `draft_check.py` |
| Repetition of every theme / a fix proposal | `repetition_overview.py [--limit 6]`, `repetition_propose.py --theme <N> --limit 6` | the proposal and its applying script `repetition_fix.ps1` are A1 only; the proposal only writes a sheet |
| Words with several meanings | `py -I .gitignore/tools/questions/multi_meaning_report.py --out <file> --level A2` | at plan time |
| ONE command for the whole draft check | `py -I .gitignore/tools/questions/draft_check.py --prefix A2_vocabulary_1 [--sheet-dir <folder>]` | readable file, blueprint, question check, a / an clashes (check 28, fails here), repetition, option check, review sheet; PASS / FAIL per stage |
| Pool math BEFORE the plan is approved | `py -I .gitignore/tools/questions/pool_check.py --level A2 --theme "<name>"` | OK / TIGHT / SHORT per word type; slot arithmetic |
| Where a second answer is likely (read-only) | `py -I .gitignore/tools/questions/risk_table.py --prefix A2_vocabulary_1` | writes `<Prefix>_RISK.md`: each close wrong option with the sentence completed with it |
| The TWO-TIER GATE (owner) | `py -I .gitignore/tools/questions/theme_gate.py --tier fast [--prefix A2_vocabulary_1]`; `--tier full` before ANY merge to `main` | see below |
| Readable file, short check view, bank index, review sheet | `make_readable.py --prefix <P>`, `check_brief.py <check_questions options>`, `bank_index.py [--only K] [--word W]`, `review_sheet.py --draft <ALL.json> --out-dir <folder>` | |

- **The gate:** fast = whole bank + sync + versions + file map + repetition (+ the draft check); full = the whole suite + repetition. It prints PASS, or only the failing lines and a counts line.
  The reader-only checklist is in AGENTS.md and `docs/RULES_FULL.md` Appendix B.
- **Still PowerShell:** `make_draft_kit.ps1` (makes `draft_kit_<LEVEL>.md`), `repetition_fix.ps1`, `blind_sheet.ps1`, `build_theme_file.ps1`, `merge_glossary.ps1`, `check_filemap.ps1`.
- The `.ps1` originals of the Python tools are the frozen reference in `.gitignore/archive/tools/ps_oracles/` (read-denied) and give the same results.

## The level rule (owner)

1. **Target words first.** Every new word of the level, in the theme's list, is tested, as at A1.
2. **Lower-level words are allowed around them** (sentences, explanations, wrong options, bank words), never forced, and **never the tested word** (an A1 word already had its quizzes at A1). For B1 the lower levels are A1 and A2, for B2 A1 to B1, for C1 A1 to B2. A1 has no lower level.
3. **Wrong options: the current level is the majority** (vocabulary themes only; for grammar topics see `docs/QUESTION_GRAMMAR.md`, "Grammar topics"). At least 2 of the 3 wrong options of a question are words of the current level (the bank words of a Fill question: the same share). At A1 this rule does not apply.
   - It is a flexible aim, not a hard limit (owner): see "The two word rules".
   - Check 37 (level share) is still an ERROR. An exception line is added to `.gitignore/plans/questions/level_share_exceptions.txt` only with the owner's yes.
   - An example of an exception: an answer whose word type has too few words in the theme (*fresh*: up to 2 lower-level wrong options).
4. Every wrong option still passes the second-answer check, whatever its level.
5. **One word type per level (owner).** When a word is listed in `ORG_<LEVEL>_WORDS.md` ("word types (full list)") with a word type that is new at this level, only the type(s) listed THERE may be tested, never a type already taught at a lower level.
   - This holds for the whole tested part: the answer, the wrong options, the Fill bank words and the Matching words.
   - Example: *free* is an A1 adjective and an A2 adverb, so at A2 it is tested, and offered as an option, only as the adverb (*Children enter free*).
   - When the level lists several types for one word (*taste*: noun, verb), every question names one of them (the plan line "Tested types").
   - The rest of a sentence, the explanations and the pop-up meanings keep Rule 2 of "The two word rules" (any type of an A1 or A2 word).

## The two word rules (owner)

**Rule 1, the tested part** (A2 and higher; A1 keeps allowing words of other themes). The tested part is the correct answer, the wrong options, the Fill bank words and the Matching words.
In a vocabulary theme the correct answer and the Matching words always come from the tested theme: its own words of the level plus its "Goes well with" words.

**Wrong options and bank words, in this order of preference:**
1. the theme's own words and its "Goes well with" words;
2. words of lower levels;
3. words of this level's other themes.

Steps 2 and 3 are for a theme with too few close words; the writer picks the pedagogically best choice and says why in the audit.
"At least 2 of the 3 wrong options from the current level and the theme" is a flexible aim: when another way teaches better, it is recommended and used, with the reason in the audit. Check 37 is unchanged ("The level rule", 3).
A grammar topic follows `docs/QUESTION_GRAMMAR.md`, "Grammar topics".

**Rule 2, everything else.** The rest of a sentence, the explanations and the pop-up meanings may use words of this level and of the lower levels, never a higher level.

The same text is in `ORG_A2_WORDS.md`, "Rules for A2 questions".
Check 38 of `check_questions.py` and check B10 of `blueprint_check.py` report a wrong option from another theme as a warning (the blueprint file starts with a line `theme: <theme name>`). The writer then changes the option, or keeps it by the order above with the reason in the audit.

## Level settings

| Setting | A1 | A2 | B1 to C1 |
|---|---|---|---|
| Sentence length | about 12 words | about 15 words | B1: about 18 words (owner); B2: about 20 words (owner, 2026-12-05); C1: about 22 (owner) |
| Weak wrong options at Hard and Very Hard (vocabulary themes only; grammar topics never use an unlikely option, "Realistic mistakes only") | allowed when a closer word could also be right | not allowed | not allowed |
| Grammar words in explanations | none (grammar topics: none heavy, concrete pattern words) | rare: *noun, verb, adjective*, only when needed | B1: more allowed, never forced (owner); B2: owner decides; C1: when helpful, plain (owner) |
| Grammar in sentences | A1 limits (`docs/QUESTION_WORKFLOW.md`, "Review checklist", section 2) | see below | B1: see below; B2: any up to B2; C1: any up to C1, never needed for the answer (owner) |
| Option closeness numbers (min family / max group / min group) | A1: Easy 0/1/0, Medium 0/2/0, Hard 2/3/0, Very Hard 3/3/1 | A2 (owner): Easy 1/1/0, Medium 2/2/0, Hard 3/3/1, Very Hard 3/3/2 | B1 (owner): Easy 2/1/0, Medium 3/2/1, Hard 3/3/2, Very Hard 3/3/2. B2 (owner, 2026-12-05; Very Hard changed on 2026-12-09, see the note under the table): Easy 2/1/0, Medium 3/2/1, Hard 3/3/2, Very Hard 3/3/2. C1 (owner): as B2 |
| Lower-level words (outside the answer and Matching words) | no preference | no preference | B1: no preference. C1 (owner): prefer B2 and B1, never forced. **B2 (owner, 2026-12-06): prefer B1 words over A2 and A1 words where they fit naturally** (sentences, explanations, pop-ups, lower-level wrong options and bank words). Never forced or at the cost of clarity or a good wrong option; no script checks it |

Note on the B2 closeness numbers: Very Hard was changed to 3/3/2 on 2026-12-09 (owner), so that options are never so close that students are confused. A closeness number is never reached with an option that could also be right: the question is reported to the owner.

**A2 grammar in sentences.** The 24 topics of `ORG_A2_WORDS.md` (section 2) may be used.
- *Normal use:* simple tenses, *can / could*, *going to*, *will*, *have to*, *should*, comparatives and superlatives, countable and uncountable nouns, *like + -ing*, *want to*.
- *Light use* (a few questions per quiz, never in the tested part of a vocabulary question): past continuous, simple present perfect (*have / has + past participle*), first conditional, common phrasal verbs.
- *Not at A2:* passive, second and third conditionals, past perfect, reported speech, *so ... that*.

**B1 grammar in sentences** (owner).
- *Normal use:* all A2 grammar, the light-use A2 forms included.
- *Light use* (a few questions per quiz, never in the tested part of a vocabulary question): simple passive, second conditional, *used to*, reported speech.
- *Not at B1:* past perfect, third conditional.

**Grammar balance, B1 to C1** (owner, 2026-12-16). Sentences read like real English:
- Natural first: never force a structure; keep the old sentence if the new one is worse.
- No pile-ups: one structure in about 2 sentences of a quiz at most.
- Any grammar of the level may be used; frequency counts are a hint, never a target.
- The answer never depends on it; after a change, check again for a second answer.

## Steps (one theme per fresh window; the owner opens it)

Three working rules (owner):
- **Freeze the method while a theme is written.** A problem with a rule or a tool goes on a list and is applied before the next theme; only an error that blocks the work is fixed at once.
- **Glossary first,** then the questions, so explanations and Matching reuse its words.
- **Dry run:** before a new check or rule is approved, run the whole pipeline once on a real theme.

1. **Read once.** The level's kit `draft_kit_<LEVEL>.md`, the plan of the theme, and the sections named at the top of this file (`show_section.py`).
2. **Plan** (owner approves): the theme's words split into four difficulties (at least 8 each), the multi-meaning report, Matching sizes, the closeness numbers for the level if the owner has not set them.
3. **Blueprint.** Before any sentence, one table per difficulty: answer word, three wrong options, question type, the word's meaning.
   - Wrong options come first from a close group in the same theme and word type (`word_groups.txt`); the order after that is in "The two word rules".
   - Make the first table with `py -I .gitignore/tools/questions/blueprint_solve.py --level A2 --theme "<theme name>"`. It proposes the wrong options of every Multiple Choice and Fill row from the approved plan under the same rules as the checker. The theme's words must be in `word_groups.txt` first.
   - A row marked `POOL TIGHT` or `NO CANDIDATE` means the theme runs short: stop and ask the owner. The script stops after 15 seconds at the most.
   - A row marked `## FILLER` has an unrelated option (allowed at Easy and Medium) and needs your eye first. Rows you fixed by hand can be kept with `--pin <file>` while the rest is solved again.
   - Run `blueprint_check.py` on the result (closeness, level share, repeated wrong options; command in "The tools").
   - **Quick semantic scan (about 1 minute):** the script does not judge meaning, so read every row and ask whether a natural clue can rule out each close option; swap a doubtful option now, while it is only a table row. Free-slot options at Easy and Medium are often unrelated lower-level words, and words with a second meaning, like *present* or *light*, need a look.
   - **Varied openers (owner):** for each `mc`, `fill` and `tf` quiz, assign a sentence opener or mood to each of the 8 rows before drafting: a question, an imperative, *I / we / you*, a time or place phrase, a named person, a short dialogue. Write it as a note at the end of the row (`## opener: question`; `blueprint_check.py` ignores the note).
   - `tf` rows use statement-style openers only (owner): a bare question or command cannot be judged true or false.
   - Never start 3 or more questions of the same 8-question quiz with the same word or the same [Article + Noun] pattern.
   - Fix the table, not the sentences.
4. **Sentences**, one question type at a time, with a new scene for each word in each type.
   - **Distinct contexts across modes (owner):** when the same target word is tested in both Multiple Choice and Fill in the Blanks, the two items use different settings, actors and sentence frames. Never the same opening clause or the same scenario for one word in two modes (for example "The shop has a large ___ of ..." in both).
   - Before the self-audit, list every word with its items of all types side by side and compare their openings.
   - **Read down the openers (owner):** after drafting each `mc`, `fill` or `tf` file, read the first two words of all 8 prompts of each quiz from top to bottom. Rewrite any repeated pattern before moving on.
   - Run the check script after every file (`check_brief.py`), small Edit calls only.
5. **Repetition and closeness checks** on the finished files (`repetition_report.py`, `option_check.py`; commands in "The tools"). Fix what they report before the audit, because a fix changes options the audit must read.
6. **Self-audit**, one full pass: for every wrong option the best argument that it could also be right (a quoted option, not "looks fine"); every sentence read twice, once for a bad reading.
   - Then a second pass **only** over the questions that changed or that a script flagged.
   - The audit is a table the owner can read. Then `make_readable.py`.
   - **Natural collocations (owner):** also check that the answer sits in a natural English pairing (*measure height*, *lose weight*, *take care of*), never an awkward one like *a big height*; read the sentence aloud.
7. **Helper review**, once per theme (`docs/ADDING_QUESTIONS.md`, "Helper review"); verify every finding; report kept and rejected.
8. **Owner's review.** Write into `game/` only after the owner's go-ahead; then the whole-bank check, `set_versions.py --check`, the browser load.

## Unattended bulk runs (owner)

Bulk drafting of several vocabulary themes runs without stops. The owner acts only at the end: gets ALL the packets together for another AI, and answers the collected questions.
Tool: `py -I .gitignore/tools/questions/bulk.py <command> --level <LEVEL> <N> ...` (commands and source format: the top of the file).

1. Plans approved (or approved in advance) before the run. `capacity` runs first: a short word type borrows words of other themes by itself.
   List the borrowed words for the owner, and read each one for a second right answer.
2. Batches of 3 or 4 themes. `run` rechecks every waiting draft first and last, so a new rule or veto shows on older drafts.
3. Each Matching line of the source carries its own four words and its explanation.
4. Read all four question types (`view`), then write one note per quiz in `<Prefix>_audit.md`: `read mc easy: ...` (16 lines).
   `packet` builds nothing without all 16. A note proves only that it was written: read before writing it.
5. Self-check after the first theme of a run: a fault in 3 or more questions is traced to the tool or the instructions and fixed before the next theme.
6. Never wait for the owner: after 3 failed fix rounds on one question, log it for the owner and go on (rule 18).
7. After `pick` or any edit the JSON files are the source. Review fixes go through `fix --edits`; no new one-off scripts.
8. End: give the owner every packet together, plus the borrowed words and open questions. Then stop.

Keeping a long run fast and safe (owner, 2026-12-15):
Sources (2026-12-17): `[near]` first, then `precheck`; see `bulk.py`.

9. **Writer card:** read `.gitignore/drafts/gen/WRITER_CARD.md` before writing a source (part 1: owner rules; part 2: assistant's lessons, not agreed).
10. **Save in parts** of about 25 questions; run `bulk.py check` after each, so words outside the lists show at once.
11. **Pool first.** Own words as the pool, `must:` sets before the sentences. If a word type is too small (`pool_check.py` TIGHT or SHORT, or `bulk.py feasible` after build says SHORT), add near words of other themes (same group or family) before any far or lower-level word, and list every borrowed word. Never add a far word only to make `pick` succeed: a missed closeness number is reported, not forced.
12. **State file** `.gitignore/drafts/<LEVEL>_RUN_STATE.md`: overwrite after every part and theme (done, next, open), then go on to the next theme; when a run gets long, leave it complete so a fresh session can continue.
13. **Small context:** short views only; never print a whole report or packet.
14. **Times:** `bulk.py` logs every command in `.gitignore/drafts/<LEVEL>_RUN_LOG.txt`; for the other steps run `Get-Date` at start and end and write it in the state file.
15. **End of every theme:** `test_check_questions.py` and the recheck of the waiting drafts of the earlier levels (B1 for B2), then the packet.

## Dual working principle (owner; AGENTS.md rules 15 and 16)

Every change to Verba is made by two people at once.
- **As a software engineer:** scripts, game code, data structures and the file layout are modular, fast, deterministic and regression-free.
- **As an experienced EFL teacher:** every word split, wrong option, collocation, hint and game mechanic is pedagogical, fair and clear for a learner at that CEFR level.

Teaching quality is never sacrificed for a quick code hack, and fragile or bloated code is never written for a narrow teaching edge case; when the two pull apart, the writer says so and the owner decides.
The four habits that go with the two hats are in `docs/RULES_FULL.md`, rule 16.
