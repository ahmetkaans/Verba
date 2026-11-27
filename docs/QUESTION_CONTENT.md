# Verba question content

## Question content method

How real questions are planned and written. These are the owner's decisions. They apply to the **vocabulary themes** of every level; the examples are from A1 Vocabulary. For grammar topics at A2 and higher the owner decided the word rules on 2026-11-24 (`docs/QUESTION_METHOD.md`, "Grammar topics"); the method for every grammar topic, A1 too, was decided on 2026-11-26 (same section). Ask the owner about anything this section does not cover, and see "Open questions" at the end.

### Never ambiguous (most important rule)

Every question has **exactly one** correct answer. Wrong options may be similar to the answer, but none of them may also be correct in that sentence. The sentence must give enough context to decide. Before finishing a question, check every wrong option and ask: "Could this also be right?" If yes, change it. This rule has no exceptions, at any level or difficulty.

### Target words

- A question's **target word** is the word it tests: the correct option in Multiple Choice, the word for the blank in Fill in the Blanks, the word a True or False statement is about, and the 4 words in a Matching question.
- **Vocabulary Matching pairs are word ↔ short meaning** (*banana ↔ a yellow fruit*). The meaning is written only with words of that level (and lower levels), and each meaning fits **only one** of the 4 words, so the question is never ambiguous. The meanings are not target words.
- Target words follow the word-list rules: they come only from the quiz's own category (Vocabulary or Grammar) or from Both.

### Target words and difficulty

- Each vocabulary theme's words are **split across the four difficulties** by how frequent and how difficult they are:
  - **Easy**: the most frequent, concrete, easiest words (e.g. *apple, mother, red*).
  - **Very Hard**: the least frequent, more abstract or harder words (e.g. *opinion, situation*).
  - Medium and Hard: in between.
  - The four groups are about the same size, and **each has at least 8 words** (one Multiple Choice quiz needs 8 different answers).
- **How frequency is decided:** look for a trusted, published word frequency list on the internet and follow it. Only if no trusted list can be found, Claude decides from its own knowledge (frequency and how concrete the word is). Either way, the owner checks the split in the target-word plan. Say in the plan which source was used.
- **Expected progression, not cumulative.** Each difficulty tests its own words. Harder difficulties do not re-test the easier difficulties' words. Students are expected to go from Easy to Very Hard, like units in a course. The game does not lock difficulties; the button order (Easy → Very Hard) suggests the path.
- So **each difficulty has its own quiz** for each question type: 8 questions for Multiple Choice, Fill in the Blanks and True or False, and a variable number for Matching (see below). For A1 Vocabulary: 15 vocabulary themes × 4 question types × 4 difficulties = **240 quizzes** (1,440 Multiple Choice, Fill in the Blanks and True or False questions, plus the Matching questions).
- Code: `quizKey()` includes the difficulty (key `level|category|topicIndex|type|difficulty`), see `docs/QUESTION_BANK.md`, "Content (questions)".

### How similar the wrong options are

Wrong options get **more similar to the answer** in two directions at once: from lower to higher levels (A1 → C1) and from easier to harder difficulties (Easy → Very Hard).

| | Easy | Very Hard |
|---|---|---|
| **A1** | very different options, even from other vocabulary themes (*apple / chair / blue / run*) | same vocabulary theme and word type (*breakfast / lunch / dinner / meal*) |
| **C1** | clearly different meanings, all C1-level | near-synonyms that need fine judgment (*reluctant / hesitant / unwilling / averse*) |

- Medium and Hard, and the levels between A1 and C1, sit in between.
- However similar they are, "Never ambiguous" always applies.
- Wrong options always have the **same word type** as the answer (a noun for a noun, a verb for a verb) and the same form (*went / came / ate*, not *went / come / eating*), so the grammar never gives the answer away.
- Wrong options follow the word-list rules: from the quiz's own category or Both (so A1 Easy may use words from other vocabulary themes).

### Matching quizzes have a variable length

A Matching question has 4 words, and **a word appears only once in a Matching quiz**. So a Matching quiz cannot have 8 questions (that would need 32 words at one difficulty). Instead, its length is chosen to keep repetition smooth:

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
- **Roughly equal coverage** (owner's rule, 2026-11-01): once all four quizzes of a difficulty exist, the most tested word is tested at most **1 time more** than the least tested word (check 25). Count how often each word is tested **in the plan first**, then in the written questions.
- **Fair wrong options** (owner's rule, 2026-11-01): in one Multiple Choice or Fill quiz, no word is a wrong option in more than **3 questions**, and no two questions have exactly the same options (check 26). Otherwise a student can learn that a word is never right (in the first Numbers draft, *ten* was a wrong option in 6 of 8 Easy questions and never the answer). Spread the wrong options across the quiz's own words, and use a word as the answer in one quiz before using it often as a wrong option. A word that grammar rules out (for example *one* before a plural noun) cannot be a wrong option there.

### Target-word plans

A **target-word plan** is a planning sheet for one vocabulary theme, written **before** any of its questions: it decides which words each quiz tests, like a teacher's scheme of work for a unit. Questions are written only after the owner approves the theme's plan.

**File.** One file per level and category in the private `.gitignore/` folder (e.g. `.gitignore/plans/questions/PLAN_A1_VOCABULARY.md`), never uploaded. It has one section per vocabulary theme, in the game's order. Plans are added theme by theme; a theme without a section has no plan yet.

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
2. **Rank them by frequency.** Look for a trusted, published word frequency list on the internet; if none is found, use Claude's judgment (frequency, and how concrete the word is). Write the source in the plan. The pilot used the OpenSubtitles 2018 list (FrequencyWords, https://github.com/hermitdave/FrequencyWords, `en_50k`); use it again unless the owner chooses another.
3. **Split them into Easy, Medium, Hard and Very Hard**: the most frequent in Easy, the least frequent in Very Hard, groups of about the same size, **at least 8 words each**. If the theme has fewer than 32 words, stop and ask the owner.
   - **Frequency + teaching** (owner's choice in the pilot): start from the frequency ranks, then move a word when a teacher would teach it earlier or later, because it is concrete and taught early (*hungry, sad*) or abstract (*believe*), and keep related words together (*hello / hi / bye / goodbye* in one difficulty; *-ed* adjectives in Hard and *-ing* adjectives in Very Hard). Strict frequency put *believe* in Easy and *sad, hungry* in Very Hard, which no coursebook does. In the plan, show the strict-frequency split next to yours and say which words you moved and why, so the owner can approve it.
4. **Set the Matching length** for each difficulty from the table in "Matching quizzes have a variable length".
5. **Assign the target words** (for a word with several meanings, follow "A word with several meanings" in "Writing the questions": the number of tests decides how many meanings it can cover) for each difficulty: 8 for Multiple Choice, 8 for Fill in the Blanks, 8 for True or False, and 4 per Matching question. Follow "Planned, smooth overlap": every word at least once, no word twice in one quiz, tests spread as evenly as possible. Choose for each question type the words that suit it (e.g. concrete nouns for "word ↔ short meaning" in Matching).
6. **Check with a script** (not by eye) and report the results:
   - every word of the theme is in exactly one difficulty, and every word comes from the theme's Words line;
   - each difficulty has at least 8 words;
   - each quiz has the right number of target words, with no word twice in the same quiz;
   - every word is tested at least once at its difficulty; the "Times tested" line matches the lists.
7. **Ask the owner to review.** Change what the owner asks, check again, then set the status to "approved by the owner" with the date. Only then write that theme's questions.
8. **Don't change an approved plan** once its questions are written, unless the owner asks; if it changes, the affected questions must be rewritten.

### Writing the questions

- **American English** everywhere: spelling (*color, favorite, center*) and words (*vacation, apartment*), as in the word lists.
- **Order of the questions in a quiz (owner, 2026-11-12).** The game asks the questions in a new random order on every play and lists the words of the pop-up alphabetically (see "Mindful shuffling"), so the order in which the questions are stored never reaches the student and needs no special care (the answers of Numbers and Amounts were stored in counting order, which is how this was found; they were reordered once on 2026-11-12). A check for ordered answers (a check 27) was written and removed the same day for that reason.
- **Each question type is a different task:**
  - **Multiple Choice**: choose the correct word from 4 options (recognize).
  - **Fill in the Blanks**: 3–4 words are shown above the sentence, and the student **types** one of them into the blank (produce and spell). See `docs/QUESTION_TYPES.md`, "Typed Fill in the Blanks".
  - **True or False**: judge a statement about meaning. Each quiz has **4 true and 4 false** statements. A false statement is clearly false, never "a bit false".
  - **Matching**: match each word to its short meaning.
- **Glossary meanings** (for the "Words in this game" pop-up), written once per level when the word's first questions are written:
  - **Every word type the word has at that level gets its own short meaning** (e.g. *drink*: noun and verb), so the pop-up tells all of them. Never higher-level types or meanings.
  - **The pop-up shows the tested meaning first, marked with `*`** (only for a word with more than one meaning; it replaced the underline of the word type on 2026-11-21); when a word has several types, the question must name the one it uses (`targetType`, or `type` on a Matching pair).
  - Use only words of that level (and lower levels), American English, never the word itself. Keep it short, like a learner's dictionary for that level (*banana: noun, a long yellow fruit*). It may differ from the Matching meaning of the same word, so Matching doesn't simply repeat the pop-up.
  - **A word can have several meanings** (owner, 2026-11-21; this replaces the older rule "one meaning per word"). The glossary is still one entry per word per level, but the entry may hold several meanings. Write one short meaning for every word type of the word, and one meaning for every sense that a quiz tests. When two senses have the same word type, or when a theme tests two senses in different quizzes, each sense gets `"for": [...]` (quiz-key prefixes, see README "Confirmed decisions"); the check script then finds the tested sense of every quiz. A sense that is not tested anywhere is left out and written in `.gitignore/plans/questions/glossary_exceptions.txt`. **A shared word is tested with the meaning that belongs to the theme**, and its pop-up shows that meaning first, marked with `*`. Before writing, run `multi_meaning_report.py --level <LEVEL>` and decide for every word that is in two or more themes whether the meanings differ. This rule holds for every level.
  - **A word with several meanings** (owner's decisions, 2026-11-11; first cases: *class* and *hard* in School and Classroom). A word already has 2 or 3 tests in its difficulty, in different question types (the plan's "Times tested"), so:
    1. **One test per meaning, never extra questions.** With **3 tests** the word covers **2 meanings**: each meaning gets its own test, in a different question type, and each question gives enough context to show which meaning it uses (*class*: "The ___ has 20 students." for the group of students; "We have English ___ at nine." for the lesson). With **2 tests** the word covers only its **main meaning in the theme** (a different word type of the same word may take the second test, as *hard* does: the adjective "difficult" in one test, the adverb "with a lot of effort" in the other). The number of questions of a quiz is never raised to fit a meaning.
    2. **The glossary covers the meanings the questions use**, in one short meaning per word type, and one more for each extra sense that a quiz tests when two senses share a word type (tags, see the bullet above; *miss* has two verb meanings), and lists every A1 word type of the word, each with the meaning its questions use. A meaning that no question uses is not in the pop-up, unless it is simply forgotten: a meaning left out on purpose is written in `glossary_exceptions.txt` (owner, 2026-11-21).
    3. **No question may depend on a second reading.** A True or False statement or a Matching meaning is either true for every meaning it can be read with, or its context shows which meaning it uses; if neither is possible, choose another statement.
    4. **When a case is too hard, leave a meaning out.** If a meaning is not the most important one in the theme (*hard* = "not soft", as in a hard chair, is not a school meaning), or there is no test slot for it, it is left out of the questions and of the pop-up. Do not look for a clever way to fit it in: textbooks do not go that deep (owner, 2026-11-11). This also holds for harder cases than these two. Say in the plan's Notes which meaning is left out and why, so the owner can overrule it.
- **Wrong options and banks** (decided in the pilot):
  - Multiple Choice: 4 options. Fill in the Blanks: **3 bank words at Easy and Medium, 4 at Hard and Very Hard**.
  - **Hard and Very Hard distractors** (owner, 2026-11-19; **A1 only**): when all 3 wrong options come from other themes, the audit says which closer option was considered and why it was rejected. A closer option that could be right in any reading is never used (safety first).
  - **Synonyms are never options or bank words together** (*hello / hi / hey*, *bye / goodbye*, *yes / yeah / OK*).
  - **Capital letters:** when the blank starts a sentence or a quote, all options / bank words are capitalized (*Hello · Bye · Please · No*); otherwise all are lower case. Add `"target"` with the lower-case dictionary form.
  - In Fill, no wrong bank word within 1–2 letters of the answer (*hey / bye*, *angry / hungry*), except planned Very Hard pairs (*boring / bored*).
- **True or False:** 4 true and 4 false (the game orders the questions again on every play, see "Mindful shuffling", so the stored order needs no care); no negatives in false statements; statements about what a word means or what is right to say, never about facts the student can't know. **Difficulty ladder (owner, 2026-11-19):** Easy false statements are the opposite or clearly absurd. Hard and Very Hard false statements are wrong by one detail or a near-meaning word, but still clearly false. At most 1 of the 4 true statements is a bare definition.
- **Explanations** are in English and short: **one to three sentences**, only as long as needed to make the answer clear. Use only words of that level (and lower levels): the checklist item "Every word is in the level's list" covers explanations too.
  - **When a clear explanation seems to need a word above the level** (owner agreed, 2026-11-01): first rewrite it with simpler words or give a short example instead of a rule; then, at A2 and above, use words of lower levels; if it is still not possible, do not use the word quietly: ask the owner.
  - **Grammar words in explanations** (owner's direction, 2026-11-01, details to confirm when A2 starts): the main rule stays: explanations use the words of the level. Grammar words are a small exception, used rarely and only when an explanation really needs one, never as a habit or to make writing easier (owner, 2026-11-01). None at A1 (an absolute beginner may not know *noun* or *verb*); from A2 simple ones (*noun, verb, adjective*) can be used; harder ones later (suggested: B1). Quoted word endings such as "-teen" are fine at A1. The "Words in this game" pop-up keeps its small word type labels at every level, including A1 (owner's decision, 2026-11-01), because they show which meaning is used.
- **Names**: a small, international set of first names (e.g. Anna, Tom, Ali, Maria, Ken) and well-known cities (e.g. London, Paris, Tokyo, New York), so names never distract from the tested word.
- **Correct answer positions are balanced** (Multiple Choice): in each quiz, the correct answer is in each of the 4 positions **exactly twice**, and never in the same position more than **twice in a row**. The game does this when it shuffles the options, in the order the questions are asked; a new play has a new order and new positions.
- **Script check of every quiz** when questions are added (not by eye): the target words match the approved target-word plan; no answer word appears twice in the same quiz; no two questions are copies of each other; True or False has 4 true and 4 false; every word is allowed by the word-list rules.
- **One vocabulary theme at a time.** Start with a pilot theme (plan, then its 16 quizzes), let the owner try it in the game, adjust this method if needed, then continue theme by theme. Done: Greetings and Feelings (index 0), Numbers and Amounts (index 1) People and Family (index 2, written 2026-11-11) School and Classroom (index 3, written 2026-11-12) and Time and Dates (index 4, written 2026-11-13), and Home and Daily Routine, Food and Drink and Clothes and Colors (indexes 5 to 7, planned, drafted and written together as one batch of three on 2026-11-15; the owner prefers batches of three themes, with only the most important questions asked). Town and Shopping, Free Time and Sports and Body and Health (indexes 8 to 10, planned, drafted, reviewed and written together as the third batch of three on 2026-11-16). Nature and Animals, Travel and the World and Jobs and Technology (indexes 11 to 13, planned, drafted, helper-reviewed and written together as the fourth batch of three on 2026-11-21). Learning and Ideas (index 14, planned 2026-11-22, drafted, helper-reviewed and written on 2026-11-23, on its own). All 15 A1 vocabulary themes are now written.

### Next theme, step by step

**The steps are in `docs/ADDING_QUESTIONS.md`** (the single copy; the longer copy that stood here was removed on 2026-11-19 because the copies had drifted apart, for example "a readable draft in the chat" against "one readable file, not a long chat message"). Two things that only lived here are now there too: a theme's note in "Theme notes" is copied into its plan as a `Notes:` line, and "Written so far" under `docs/QUESTION_BANK.md`, "Content (questions)" is updated after writing.

### Theme notes

Extra guidance for themes that need it. Everything else in this doc applies to all themes.

**Numbers and Amounts** (and any other theme whose target words are numbers):
- The tested part is always a number word written in letters (*ninety*); digits are only context. Compound numbers such as *twenty-one* are allowed.
- Prefer **real-life counting contexts** built from A1 words (age, family, school, shopping, time and dates).
- Use a **sum only as a last resort**, when a number word in the theme's Words line cannot be covered by any real-life context from `ORG_A1_WORDS.md`. Write it with symbols only ("5 + 3 = ?"), because *plus*, *minus* and *equals* are not A1 words. A sum has exactly one answer. The draft says which questions use sums and why, so the owner can approve each one.
