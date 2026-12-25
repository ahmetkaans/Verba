# Verba question types

## Question types

Renderers are in `RENDERERS = { mc, tf, fill, match }`, each `render*(q, area)`.

**Stored shapes** (in the question bank). The correct answer is always **first**; the game shuffles.
These are the vocabulary shapes. A grammar topic differs (number of options, bank, Matching instruction): `docs/QUESTION_GRAMMAR.md`, "Grammar topics".

| Type | Stored data shape | Interaction |
|---|---|---|
| `mc` | `{ type, prompt, options: [correct, wrong1, wrong2, wrong3], explanation }` | click an option = submit |
| `tf` | `{ type, prompt, answer: true\|false, target, explanation }` | click True/False = submit |
| `fill` | `{ type, before, after, answer, bank: [answer, wrong1, wrong2(, wrong3)], explanation }` | type one bank word into the blank, then **Check** (or Enter) |
| `match` | `{ type, prompt, pairs: [{left, right(, type)}] ×4, explanation }` (correct pairing is `left i ↔ right i`) | click a left item, then a right item to pair; click a paired item to undo; **Check** when all pairs are made |

Extra fields:

| Field | Types | When it is there |
|---|---|---|
| `target` | `tf` | always: the word the statement is about, in its dictionary form |
| `target` | `mc`, `fill` | the answer is not written in its dictionary form: `"laughs"` → `"laugh"`, `"Hello"` → `"hello"`, `"happened"` → `"happen"`, `"Hi"` → `"hi"` |
| `targetType` | every type | the answer (in `tf`, the word) has several word types |
| `type` (in a pair) | `match` | the pair's word has several word types |
| `accept` | `fill` | optional: other spellings that count as fully correct, `["blonde"]` ("Typed Fill in the Blanks") |

With `target`, the pop-up, the glossary and the check script use the dictionary word.

Real example (Fill, Very Hard): `{ "type": "fill", "before": "\"What", "after": "to your arm?\"\n\"I fell off my bike.\"", "answer": "happened", "bank": ["happened", "hoped", "missed", "believed"], "target": "happen", "explanation": "…" }`.

All real questions are in the theme files of `game/data/questions/`; copy their style.

### Mindful shuffling

`prepareQuiz(questions, key, seed)` runs in `startQuiz()`; the stored questions are never changed.

- **Every play asks the questions in a new random order** (owner). `startQuiz()` passes a fresh random seed, kept in `state.quiz.seed`.
- Without a seed, `prepareQuiz()` uses the quiz key, so `js/demo-data.js` and the tests are repeatable.
- Retry means the same quiz, not the same order.

The order of the work:

1. `orderQuestions()` puts the questions in a random order.
   - With 3 or more questions it is never the stored order or its reverse.
   - True or False never has three of the same answer in a row. If 200 random tries fail, the true and false statements alternate.
2. The Multiple Choice positions are assigned in that order.
3. The rest, by type:
   - `mc`: `balancedPositions()` puts the correct answer in each of the 4 positions equally often (8 questions → each position exactly twice), never more than `MC_MAX_SAME_POSITION_IN_A_ROW` (2) times in a row. Wrong options are shuffled into the other positions. It sets `q.answer` (index) for the renderer.
   - `mc` with another number of options (a grammar question may have 2 or 3): `mcPositions()` calls `balancedPositions()` once for each number, so the answer position always has a button. With 4 options everywhere, that is one call.
   - `fill`: the bank order is shuffled.
   - `match`: the pairs (the left column) are shuffled, then the right-side order (`q.rightOrder`), never the same order as the left side.
   - `tf`: the order comes from `orderQuestions()` (4 true and 4 false are stored).

### Dialogues

A question text where two or more people talk is a **dialogue**; each person's line is on its own line (owner).

**In the data:** a **line break `\n` before each speaker after the first** (JSON `\n` inside the string; the words do not change). This applies to Multiple Choice `prompt`, Fill `before` / `after` (the blank stays inside its speaker's line) and True or False `prompt`.

- `"prompt": "Anna: \"What's your ___, Tom?\"\nTom: \"It's 130 Green Street.\""`
- Fill: `"before": "Teacher: \"Is the answer 12?\"\nKen: \"Yes, I'm", "after": ". I checked it twice.\""`
- The forms: `Name: "..."`, `Name says, "..."` (also *asks*, *answers*), or two quotes in a row (`"Are you ___ in art?"\n"Yes, I love painting."`).
- At most **3 lines**. A single speaker (`Ben says, "I am ___ now."`) has no line break.

**Narration, then speech** (owner). The speech is shown on a line of its own when a sentence ends in `.` `!` or `?` and the next words are a speaker, a speech verb and a quote.

- The speech verbs: *says, asks, answers, replies, shouts* and their past forms.
- `questionNodes()` does this; the data does not change.
- `Emma gives Ben a pen. Ben says, "___ for the pen, Emma!"` and `Ken sees Anna at school in the morning. He says "___, Anna! How are you?"` each show two lines.
- A name before "says," is bold; a pronoun (He, She, They, I, We, It, You) stays normal.
- Speech that comes first (`"Thanks!" Ben says.`) and a single speaker with no narration stay one line.

**Display:** `questionNodes(text)` in `js/core.js` splits at `\n`, puts a `<br>` between the lines and makes the speaker's label bold.

- The label (`<strong class="speaker">`) is `Anna:` at the start of a line, or the name before *says,* / *asks,* / *answers,*. Only a text that has a line break gets one.
- Used by Multiple Choice and True or False (`js/choice.js`) and by typed and SmartBoard Fill (`js/fill.js`; the blank is in the last line of `before`).
- The Results list (`js/results.js`) and the History detail (`js/history-screen.js`) use it through `questionSpan()`.
- Inter is loaded in 400 / 500 / 600 only, so in a dialogue the spoken words are 500 and the name 600 (`css/quiz.css`, `.prompt:has(.speaker)`).
- Older history records keep their one-line text.

**Check:** check 35 of `check_questions.py`.

- An **ERROR** when one text has two speaker parts and no `\n`.
- A warning for more than 3 lines, or a `\n` without two speakers.
- Drafts go through the same check (`--draft`). `make_readable.py` shows the line breaks, so the reader sees the dialogue as it will look.

### Typed Fill in the Blanks

**The screen**

- The bank of 3–4 words is shown **above the sentence** (display only). The student **types** one of them into the blank (`.blank-input`), then presses **Check** or Enter.
- Check is disabled while the input is empty. The input is focused when the question opens. After the answer the blank shows the right word, and a wrong one crossed out above it (`docs/DESIGN.md`).
- The input has a fixed width (it never hints at the word's length). Autocorrect, auto-capitalization and spell check are off, so phones don't fix the spelling for the student.
- **Sentence** = `before` + blank + `after`. `fillBefore()` / `fillAfter()` add a space around the blank like normal print: none after an opening quote (`before` ending in `"`) and none before punctuation or a closing quote (`after` starting with `. , ! ? ; : " '`). So `before` can be just `"` when the blank starts a quote.

**Two or three blanks** (grammar only; owner, 2026-12-17). Built, no quiz uses it yet.
- Shape: `before`, `between` (the texts between the blanks, one fewer than the blanks), `after`, `answer` (a list, one word or phrase per blank), `bank` (single items, never pairs, with a rival for each blank; lower case), and optionally `accept` (one list per blank).
- Typed: one box per blank; Enter goes to the next empty box. SmartBoard: a tapped word fills the marked blank, a tap on a filled blank empties it, and a bank word can fill two blanks.
- All blanks right scores the question; there are no half points. Each box is marked right or wrong. Code: `renderFillMany()`, `renderFillTapMany()`, `judgeManyBlanks()`.

**Comparing the answer** (`judgeFill(input, q)`, `fillAnswers()`, `editDistance()`, `normalizeAnswer()`)

- Capital letters, extra spaces and curly apostrophes are ignored.
- **The word *o'clock* is also accepted without its apostrophe (*oclock*)** as fully correct (owner). Only this word, so *dont* is still not *don't*; *o clock* in two words is not accepted. `normalizeAnswer()` turns *oclock* and *o’clock* into *o'clock*.
- `editDistance()` counts the letters that differ: insert, delete, replace, or a swap of two neighboring letters (*fisrt* = 1).
- **Grammar quizzes** (`q.grammar`, set by `prepareQuiz()`) have no "misspelled" case (owner): only the answer or an `accept` form is correct.

The result:

| The student typed | Result |
|---|---|
| exactly the answer, or exactly an accepted form | correct, full points |
| exactly a wrong bank word | incorrect |
| close to the answer (or to one accepted form), and **strictly closer to that form than to every wrong bank word** | **misspelled** |
| anything else | incorrect (`−6`) |

- **Misspelled:** half points (`+6.25`), **no penalty**, and a spelling warning, e.g. *Check your spelling: "coffee", not "cofee".*
- "Close" applies only to answers longer than `SPELL_EXACT_MAX_LENGTH` (3) letters. **Answers of 1 to 3 letters (*hi, oh, hey, one, six, ten*) must be exact:** one wrong letter often makes another real word, like *he* for *hey* or *fine* for *five*.
- "Close" is at most `SPELL_MAX_EDITS_SHORT` (1) different letter for answers of up to `SPELL_SHORT_MAX_LENGTH` (5) letters, and at most `SPELL_MAX_EDITS_LONG` (2) for longer answers.
- Results show what the student typed, the correct word, and the spelling warning ("Note").

**Accepted spellings: `accept`** (owner)

A Fill question may list other forms that count as **fully correct**: `"answer": "blond", "accept": ["blonde"]`. Use it when a word has a spelling that is just as right (*blond / blonde*), not for a different word. Synonyms still never go in the bank together and are not accepted as answers.

- The bank still shows only the answer.
- `fillAnswers(q)` returns the answer and the accepted forms (normalized). `judgeFill()` uses that list for the exact match and for the "misspelled" test (so *blondee* is still "Almost!").
- A student who typed an accepted form, not the main answer, gets a note: *Also correct: "blond".* / *Şu da doğru: "blond".* `alsoCorrectForms(typed, q)` gives the other forms and `renderFill()` passes the note `alsoCorrect` to `submitAnswer()`.
- The note is in the feedback box (it replaces the "Answer:" line, which would only repeat it) and in the results card ("Note"), like the spelling warning. The typed word is stored as the student's answer.
- Typing the main answer gives no note.
- **SmartBoard mode is not affected:** the student taps a bank word, and the bank holds only the answer.

The check script reads the list too (checks 4, 14 and 15; `--worksheet` prints "also accepted when typed"). Its shape rules:

- a list of words, none empty, all different;
- none equal to the answer or to a bank word;
- none close to a wrong bank word.

### How to add an optional part to a question (recipe)

An "optional part" is a new named field of a question in the data files that most questions do not have. The `accept` field is the model.
Do these in order, and change **everything in the same commit**.

1. **Decide the data shape first** and write it in "Stored shapes" and "Extra fields" above: the field name, its type (a list, a word, a number), whether it is optional, and which question types may have it. Ask the owner (AGENTS.md rules 1 and 4) when the rules are not already decided.
2. **One small reader function** in the code file that owns the rule (for `accept`: `fillAnswers()` and `alsoCorrectForms()` in `js/questions.js`).
   - It reads the field with a default (`q.accept || []`), so every question without the field works exactly as before.
   - Do not read the field directly in many places.
3. **Use the reader in the code that decides** (for `accept`: `judgeFill()`), and in the renderer that shows something (`renderFill()` passes a note). Keep the old behavior for questions without the field: the real bank report must not change (compare before and after).
4. **Texts** the student sees:
   - add the key to `I18N` in **both** languages (`js/texts.js`) with the owner's approved wording;
   - use the existing note mechanism (`submitAnswer(..., note)` with `{ key, params }`, shown by `noteText()`);
   - add the approved sentence to `docs/DESIGN_STATUS.md`, "Status";
   - check that the feedback box does not already say the same thing in another line (`docs/DECISIONS.md`: say each fact once).
5. **Headers and the file map** (AGENTS.md rule 12): update `Provides` / `Needs` in the headers of the code files, add new function names to the Banner table row, and run `check_filemap.ps1`.
6. **The check script** (rule 13):
   - check the shape (check 4) and compare the new values with the existing rules (for `accept`: checks 14 and 15);
   - print it in `--worksheet`;
   - update the header of the script, the CHECK_NAMES list and "The checks" in `docs/CHECK_SCRIPT.md`;
   - add self-tests (a good copy passes; each rule broken on purpose is caught) and run them.
7. **Test in the browser** (README "Testing"): the new behavior, the old behavior, both languages, light and dark. If no real question uses the field yet, test with a question changed in memory in the browser console.
8. **Write it down** in this doc (the shape, the rule, the example) and tell the owner every place that changed (rule 11).

### SmartBoard Fill in the Blanks

When `state.smartBoard` is on, `renderQuestion()` uses `renderFillTap()` instead of `renderFill()` for `fill` questions: same stored questions, same bank, same timer.

- The bank words are buttons (`.chip`) and the blank is a button (`.blank-slot`).
- **One tap on a bank word puts it straight into the blank** (owner). Tapping another bank word replaces it. Tapping the word in the blank (or the faded word in the bank) takes it back out.
- Check is enabled once a word is placed.
- The word is judged by exact match with `answer`: correct = +`POINTS_CORRECT`, wrong = -`POINTS_INCORRECT`. No misspelled case, so no "Almost!".
- Instruction text: "Tap a word to put it in the blank."
- The typed version is unchanged when the mode is off.
- The switch is locked while a quiz is open (owner), and remembered in `lg-smartboard`.
- Note for teachers: typed Fill at Very Hard is the spelling test; SmartBoard mode skips it.

### Matching

- Matching quizzes have a **variable length** (all questions of the bank entry, at least `MATCH_MIN_QUESTIONS`).
- `rightOrder` is the shuffled display order of the right items; the correct pairing is `left i ↔ right i`.
- **Grammar quizzes** have text on both sides (sentence halves), so the columns are equal (`.match-columns.halves`), also on a phone.
- Paired items show the same number badge (`data-pair`, rendered via CSS `::after`).
- **Tapping** (owner, 2026-12-09): either side can come first, the word then its meaning or the meaning then its word. The selected item is solid accent with light bold text (`.is-selected`), and a hint line says what to tap next ("Now choose its meaning." / "Now choose its word."; grammar halves: "Now choose its match."). A tap on the other side makes the pair; a tap on the same side moves the selection (the same item again clears it); a tap on a paired item undoes that pair.
- On phones the badge sits on the box's top-right corner and the word column is only as wide as its longest word, so long meanings stay readable (`docs/DESIGN_COMPONENTS.md`, "Matching").
