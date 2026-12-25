# Verba question workflow and review

## Workflow: draft → review → write (AGENTS.md rule 9)

**For question tasks, start with `docs/ADDING_QUESTIONS.md`** (the read list, the shapes and the commands). This section holds the full workflow rules that it points to.

Questions, explanations, glossary meanings and target-word plans are **never written into the files right after they are drafted**.
The order is: draft, self-audit, show a readable draft, review, write.

### 1. Draft

- Write the quizzes, with explanations, as draft files in the private folder `.gitignore/drafts/`, never in the game files.
- **Varied openers (owner):** plan them in the blueprint before drafting (`docs/QUESTION_METHOD.md`, "Steps", 3 and 4).
- New glossary meanings go in a glossary draft.
- Run the check script on the drafts (`--draft` and `--draft-glossary`; `docs/CHECK_SCRIPT.md`, "Check script").
- Fix every error and read every warning, so the owner is not shown mechanical mistakes.
- Do not change any project file.

### 2. Self-audit (owner)

The script cannot see ambiguity. So before showing anything, read your own draft again as a student of that level would, **option by option**.
`--worksheet --draft <file>` prints it that way.

- Check it against the eight points below and fix what you find.
- Then read it **a second time**: one pass is not enough, and the second pass still finds second answers.
- Show the owner a short **audit table** with the draft: one row per question, a tick or a few words for each point.

Seven rules for the audit (owner). They change the goal from "follow the rules" to "prove the question wrong":

- a. **Stop being the writer.** Become a student who wants to prove each question wrong. For every wrong option, write the best argument for why it could also be right, even if it seems weak.
- b. **"It looks fine" is not a result.** A result is a quoted option and the reason it fails.
- c. **The script is not the end.** A clean report only means the words and shapes are right. Only you can find a second right answer, so keep checking after it.
- d. **Imagine a student who knows less.** For every name, pronoun, number and clue word, ask: what if the student does not know this name, this harder word or this fact about the world?
- e. **Check again after every fix.** Audit the changed question again from the start. A new sentence brings new problems.
- f. **Report your own problems first.** List what you found and fixed before the owner sees the draft. A draft with no problems found needs a second look.
- g. **Say when you are unsure.** Ask the owner. Never hide a doubt.

The eight points (all come from real mistakes):

1. **Pronouns:** who is every "he / she / they / it"? Could it mean someone else, so that another option becomes right too?
2. **Real life:** can a wrong option also be true? (An uncle can also be a teacher; cousins can live next door.) In True or False, watch *many, all, always, never, only*: "A course has **many** lessons" is not true for every course.
3. **Names:** does the sentence or the explanation need the student to know a name's gender? Use a pronoun instead.
4. **Harder words:** does the clue use a word the student may not know yet at this level or difficulty (a clue word harder than the tested word)?
5. **Numbers:** could a digit look like another answer? (A house number 25 next to the word *age*.)
6. **Grammar giveaway:** does an article (*a / an*), a singular or plural, or *is / are* leave only one option that fits? And is the **correct** sentence grammatical (*a piece of paper*, not *a paper*; *some bread*, not *a bread*)?
7. **Explanations and glossary meanings:** would a person say it (`docs/QUESTION_METHOD.md`, "Say it like a person")? no grammar above the level (passive, *so … that*, *must be* for guessing, conditionals; a defining *who* clause is fine). No meaning that is too narrow (*family* is not only "a mother, a father and their children").
8. **Repeated frames:** the same ending ("He is very ___") or opening in many questions of a quiz.

The audit comes before the owner sees the draft. It does not replace the review (step 4).

**Helper review (owner):** once per theme, after all four question types are drafted.

- One helper agent reads a sheet of the whole theme and returns only findings. `review_sheet.py` makes the sheet, with the answers shown and three planted bad questions inside.
- The writer verifies each one, fixes the real ones and gives the owner a short kept / rejected table before the owner sees the readable file.
- It never replaces the owner's review.
- The steps are in `docs/ADDING_QUESTIONS.md`, "Helper review".
- The sheet's rubric is a short copy of the "Review checklist" below: change both together.

### 3. Show the owner a readable draft

The standard form is **one readable file**, not a long chat message (owner).

Draft files in `.gitignore/drafts/`:

| File | Holds |
|---|---|
| `<Level>_<category>_<topic index>_<type>.json` | one question type: `A1_vocabulary_3_mc.json`, `_fill`, `_tf`, `_match` |
| `..._glossary.json` | the new glossary meanings |
| `..._audit.md` | the self-audit report with the writer's doubts |

- Run `py -I .gitignore/tools/questions/make_readable.py --prefix A1_vocabulary_3 --title "School and Classroom"`.
- It writes `A1_vocabulary_3_READABLE.md`: every question with options, answer and explanation, a **by-word table** that puts all the tests of a word side by side, the glossary meanings and the audit report.
- It also writes `A1_vocabulary_3_ALL.json`: the four question files joined, to give to the check script with `--draft`.
- **The readable file is generated: never edit it by hand.** Fix the question files and run the tool again, so it can never disagree with the data.
- Send the file to the owner and add a short summary in the chat (the decisions needed and the doubts).
- **Remind the owner** to ask for a review before anything is written, for example: *"Before I add these, please ask me to review them against the review checklist."*

### 4. Review

A separate step, when the owner asks.

- Run `--worksheet --draft <file>` and go through the "Review checklist" below, question by question, then the quiz as a whole.
- **Quote the sentence or option you checked for every hard item.** A script result is evidence, never approval.
- A cold review means the owner opens a new chat and pastes the readable file. The writer never starts a helper agent for it (the one exception is the helper review in step 2).
- Report every change and why (a table of "problem → new version" works well), and list what was kept and why.

### 5. Write

- Only when the owner says so.
- Make small exact edits to the theme file in `game/data/questions/` and, for the glossary, the level file in `game/data/glossary/`.
- Then run the check script with no options, fix what it finds (report each fix), and play the quizzes in the browser.

## Review checklist

Use this the way an experienced English teacher checks coursebook material, and the way an editor checks an AI writer.
**Go through every item for every question; don't trust a first impression.** A question that seems fine at a glance is exactly where mistakes hide.
It also covers the mistakes language models typically make (section 10).

### How to review

- The writer has already run the **self-audit** (Workflow, step 2). The reviewer does not trust it: review every item again independently, and treat the audit table as a claim to check.
- Review in a **separate step** from writing. Read every question **as a student of that level would**: someone who knows only the level's words, reads literally, and looks for another possible answer.
- Check **each question alone** first, then **the quiz as a whole**, then **the theme as a whole** (all question types and difficulties).
- **Look words up; never check from memory.** Every doubtful word goes against `ORG_<LEVEL>_WORDS.md` (word *and* word type). Models often "feel sure" a word is A1 when it isn't.
- **Fix by rewriting the context**, not by adding more words. A question that needs a long explanation to be fair is a bad question.
- **Use the worksheet, and show your evidence.** `--worksheet` (`docs/CHECK_SCRIPT.md`, "Check script") prints each sentence with every option in the blank, each Matching meaning against all four words, and the word-list facts.
- For every hard item write down the sentence or option you checked (for example: "Q3, option C in the blank: 'Anna feels tired' also fits"). A tick without a quote is not a review.
- **A script result (even "0 errors") is evidence, never approval:** the script cannot judge whether only one option is right, whether the English is natural, or the difficulty.

### 1. Exactly one correct answer (the most important rule)

- [ ] Put **every wrong option** (or bank word) into the sentence and read it aloud. Could a good student argue it is also right, in any reading? If yes, change the option or the context.
  - **From A2 up, change the context first** (owner, 2026-11-29): keep the strong wrong option and give the sentence a short clue that rules it out (*"a ___ insect, no bigger than a grain of salt"* keeps *giant* clearly wrong). Never swap in a word so odd that nobody would choose it.
- [ ] **Synonyms and near-synonyms** are never options or bank words together: *hello / hi / hey*, *bye / goodbye*, *yes / yeah / OK*, *big / large*, *sad / unhappy*. Watch register pairs too: an informal word can still be "correct".
- [ ] **Feelings and opinions are slippery.** "Kate waits an hour; she is ___" fits *angry, bored, tired, sad*. Give a cause that points to one feeling only (a friend breaks her phone → *angry*), and make sure the other options don't fit that cause.
- [ ] **"Everyday knowledge" traps.** Lots of things to do can be boring (homework!). A good friend moving away could make someone angry, not only sad. Imagine a real student who disagrees.
- [ ] **True or False:** a false statement is **clearly** false, never "a bit false" or "false for some people". A true statement is true **for everyone**, not just usually. Add *often*, *can* or *usually* when needed ("People **often** miss their friends…").
- [ ] **Quantifier words** (*many, all, always, never, only*) make a statement or a Matching meaning false for some cases: "A course has **many** lessons" is not true for every course, so write "A course **can** have twenty lessons" (owner).
- [ ] **No statements about facts a student can't know** ("Anna says hello to her teacher", "Ali is hungry at ten"). Write about what is right to say or what a word means ("Anna **can** say 'hello'…", "If you have no breakfast, you are **often** hungry…").
- [ ] **Matching:** every meaning fits **only one** of the 4 words in that question. Check each meaning against all 4 words, not just its own (*oh* "when you hear news" also fits *yeah*).
  - No meaning shares a clue word with another word or meaning of its question (*box / box*, *worth / worth*): the shared word gives the pair away (owner).
- [ ] **No grammar giveaway by accident.** *a / an* before the blank, a preposition after it (*afraid of*, *interested in*), or a verb form (*-s, -ed*) must not leave only one grammatical option, unless the collocation is what you want to teach (then the other options must still be real words of the same type).
- [ ] **The correct answer is not the only different option** (the only one of its kind, length, form or topic), so it cannot be picked without knowing the word (owner).

### 2. Level and word list

- [ ] **Every word** is in the level's list (or a lower level's): the sentence, every option, the explanation, the Matching meanings and the glossary meanings. **Explanations and meanings are where above-level words slip in** (*rest, truth, happiness, polite, loud, surprised, shout*).
- [ ] **Every word is used in an allowed word type.** The word can be in the list but not in that type: *fun* (noun only; "fun things" is A2), *ride* (verb only; "a ride" is A2), *all right* (*all* as an adverb is A2), *close* (verb only), *kind* (noun "type" only), *book* (noun only), *like* (verb / preposition, not noun), *past* (only "half past"). Check the "Watch out" list and the full word-type list.
- [ ] **Digits.** Each digit is there because the situation needs it (an age, a time, a price), not as decoration. Digits appear only in the sentence, the explanation or a Matching meaning, never in the tested part. Ordinals have the right ending (1st, 2nd, 3rd, 4th, 11th, 12th, 13th, 21st).
- [ ] **A sum** appears only when no real-life context works (`docs/QUESTION_METHOD.md`, "Theme notes").
- [ ] **Grammar in the sentence is at the level.** At A1: no present perfect (*have* is not an auxiliary), no past continuous (*was looking*), no *after / before* + clause, no conditionals beyond very simple *if + present*, no passive (*is known by*, *is made of*), no *so … that* (*so well known that…*), no *must be* for guessing.
  - Normal forms (*-s, -ed, -ing*, past simple, comparatives, contractions) are fine, and so is a defining *who* clause (*a man who has a child*; owner).
  - Language names (*English, Spanish, French*) are allowed where they are natural, never forced.
- [ ] **Tested part** (answer, wrong options, bank, Matching words), vocabulary quizzes: only from the quiz's own category or Both. Grammar topics follow `docs/QUESTION_GRAMMAR.md`, "Grammar topics".

### 3. Natural, correct English

- [ ] Would a native speaker **really say** this sentence in this situation? ("Thanks for the pen, Emma!" yes. "I want to like you for the flowers" is a fine *wrong* option, but the correct sentence must be natural.) Two rules go with this item (owner):
  - **A clue only where it is needed.** Put every wrong option into the blank: if none of them fits, the sentence already has enough context and gets no extra clue. Add a clue only when a wrong option still fits, and never to make a sentence look careful.
  - **Build the clue into what the person says**, not onto the end as a separate sentence ("My mom's sister is my ___." or "Tom always makes us laugh. He's so ___.", not "She tells jokes. She is ___.").
  - **"Exactly one correct answer" (section 1) always wins:** if a more natural sentence could leave a second option correct, keep the plainer, safer sentence. Ask for a change only when a sentence is clearly stiff and a safe fix is easy; a plain sentence is fine. Nothing is forced when writing.
- [ ] **American English**: spelling (*color, favorite, center, theater, practice* as a verb), words (*vacation, movie, apartment, Mom, soccer* for the round-ball game), prepositions (**on** *the street*, **on** *the weekend*, *on a team*), and no *have got*.
- [ ] **Collocations** are right: *afraid **of***, *interested **in***, *excited **about***, *angry **with***, *miss **the bus***, *say **hello to***.
- [ ] **Articles and countable nouns:** the correct sentence (and every option put into it) is grammatical English: *a piece of paper* or *some paper*, never *a paper* for the thing you write on; *some bread*, not *a bread*; plurals agree. Read the answer in the sentence aloud: the script cannot see this.
- [ ] **Punctuation and quotes** are clean: one pair of quotes per speech, comma or full stop inside the quote, a question mark on questions, capital letters at the start of sentences.
- [ ] **Capital letters on options:** when the blank starts a sentence (or a quote), **all** options / bank words are capitalized; otherwise all are lower case. A single capitalized option gives the answer away.

### 4. Content, context and the learner

- [ ] **Suitable for kids, teens and adults.** Avoid death (also of pets), serious illness or injury of people, violence, drunkenness, religion, politics, dating, money worries.
  - **A theme's own tested words are the exception** (owner; a theme such as crime or politics needs them): use them only in neutral, factual or everyday sentences that cannot offend people or ideas, never take a side, and never as a joke option next to a person. No named person as a criminal or a victim; no real country, party, politician or religion in a political or religious sentence.
  - *beer* and *wine* are A1 words and are used like any other word, in sentences about adults, meals and restaurants, never about children or drinking problems (owner).
- [ ] **No second, bad reading (a must; owner).** Read every sentence, every option put into the blank, every explanation and every Matching meaning **twice**: once for the meaning you intend, and once as a person who looks for a rude, sexual or unkind reading.
  - A phrase can be innocent in one story and wrong in another: *sleep with her friends* can be read as sexual, while *sleep at her friend's house* cannot.
  - Watch verbs and phrases with two meanings (*sleep with*, *go out with*, *make love*, *get it*), words about the body, bed, clothes or kissing, and wrong options that become strange once they are put into the sentence.
  - If a sentence, option or meaning can be read that way, change it; do not keep it because the intended meaning is clear. Quote the phrases you checked in the review.
- [ ] **No stereotypes**: mix who cooks, works, plays football, is afraid, is good at science.
- [ ] **Facts about the world are true and stable** (capitals, animals, sizes). Models sometimes invent facts; when not sure, choose a context that needs no world fact.
- [ ] **Names and places** come from the approved set (the check script's name list); a name in at most 2 questions per quiz.
- [ ] **The context fits the level**: short, concrete, everyday situations at A1; longer or more abstract ones only at higher levels.

### 5. Question type rules

**Dialogues (all types)**

- [ ] Two or more speakers in one text: a line break `\n` before each speaker after the first, at most 3 lines, the words unchanged (`docs/QUESTION_TYPES.md`, "Dialogues"). Check 35 catches the missing break; the reader checks that each line is one speaker.

**Multiple Choice**

- [ ] 4 options, all the **same word type and form** as the answer (*went / came / ate*, not *went / come / eating*).
- [ ] Easy: options very different in meaning (at A1 even from other themes). Very Hard: from the same theme and close in meaning, but still only one fits.
  - A2 and higher: wrong options follow the order of preference in `docs/QUESTION_METHOD.md`, "The two word rules".
- [ ] Options are not silly at Hard / Very Hard when a safe closer option exists: a joke option makes the question easier than its difficulty.
- [ ] **But safety comes first (owner):** never keep an option that could be a second right answer.
  - A1: a weak option (*desk*, *pencil*, *shoe*) is better than that. Use the closest option that is still clearly wrong, and say in the report where you chose a weak one.
  - A2 and higher: weak options at Hard and Very Hard are not allowed (`docs/QUESTION_METHOD.md`, "Level settings"). Change the option or rewrite the sentence.
- [ ] **Audit line (owner; A1 only):** at Hard and Very Hard, when all 3 wrong options come from other themes, write which closer option you considered and why you rejected it.
- [ ] **Fair wrong options:** no word is a wrong option in more than 3 questions of the quiz, and no two questions have the same options. Count them; do not trust a first impression (check 26).
- [ ] When the answer is not in its dictionary form (*laughs*, *Hello*), the question has `"target"` with the dictionary form, and `targetType` when the word has several types.

**Fill in the Blanks (typed)**

- [ ] The answer is **exactly a bank word** in the form the sentence needs (*happened* in the bank, not *happen*).
- [ ] Bank: Easy / Medium 3 words, Hard / Very Hard 4 words; all the same word type and form; none fits the blank.
- [ ] **No wrong bank word within 1–2 letters of the answer** (*hey / bye*, *angry / hungry*): a typo could land between them. Planned pairs at Very Hard (*boring / bored*) are fine.
- [ ] Very short answers (1–3 letters: *hi, oh, one, six*) must be typed exactly, with no misspelling credit (`SPELL_EXACT_MAX_LENGTH`). It is fine to use them, but a typo scores as wrong. Prefer a longer answer when you can choose.
- [ ] `before` / `after` give normal spacing: `before` ends with `"` when the blank starts a quote; `after` starts with punctuation when the blank ends a sentence.
- [ ] Typing takes time: at Very Hard (20 s), keep sentences short enough to read and type.

**True or False**

- [ ] Exactly **4 true and 4 false** per quiz. (The stored order does not matter: the game reorders on every play, owner.)
- [ ] **Difficulty ladder:** Easy false statements are the opposite or clearly absurd; Hard and Very Hard false statements are wrong by one detail or a near-meaning word but still clearly false; at most 1 of the 4 true statements is a bare definition.
- [ ] **No negatives in false statements** ("You **don't** feel…" + False = a double negative that A1 students get lost in). A simple *don't* in a true statement is fine when needed.
- [ ] The statement is about the **target word's meaning or use**, and the target word is in the statement (`"target"`, and `targetType` when needed).

**Matching**

- [ ] 4 pairs per question; the number of questions is the plan's; **close words go in different questions** (*hello* and *hi*; *bored* and *interested*).
- [ ] **Words whose roles overlap in real life also go in different questions** (*baby* with *brother* or *sister*, because a baby can be a brother; *adult* with *parent*, because a parent is an adult).
  - The meanings say how the word relates to *you* or to a named person ("the woman who has you as her child", "the man that Anna is married to"), so that no meaning can fit two words.
  - When two words must share a question (*title* and *phrase*), make the meanings as exclusive as possible and tell the owner (owner).
- [ ] The meaning never contains any of the question's 4 words (or an obvious form of them), except on purpose at Very Hard (*boring ↔ "it makes people feel bored"*).
- [ ] **At Hard and Very Hard, the Matching meaning is not the same as the pop-up meaning** (also not nearly the same, and not a piece cut from it; check 44 warns). Otherwise Matching only tests memory of the pop-up. Use a situation, an example or a related word (*hi ↔ a short, friendly "hello"*).
  - At Easy and Medium the same wording as the pop-up is fine, because seeing it again helps students remember (owner, 2026-11-29).

### 6. Difficulty

- [ ] The question really is at its difficulty: Easy = simple, direct situation and clearly different options; Very Hard = closer options, finer meaning differences, set phrases (*-ed / -ing*, *a bad feeling about*, *miss the bus*).
- [ ] Wrong options get **more similar** from Easy to Very Hard (`docs/QUESTION_METHOD.md`, "How similar the wrong options are").
- [ ] **Roughly equal coverage of the theme's words:** in each difficulty, every word is tested about equally often across the four question types (at most 1 time more than the least tested word).
- [ ] Every word appears in the pop-up list of at least one quiz. Compare with the plan's "Times tested" line (check 25).

### 7. Explanations

- [ ] 1–3 short sentences, at the level, in American English.
- [ ] **Matching (owner):** the explanation is synthesized, not a list of the meanings (`docs/QUESTION_METHOD.md`, "Explanations and names").
- [ ] They **teach**: say why the answer is right and, when useful, why a tempting wrong option is wrong ("We say 'bye' when we leave; 'hello' is for when we arrive").
- [ ] For a false statement: give the right fact, not just "No."
- [ ] They match the question: same word, same meaning, same type; no contradiction with the answer.
- [ ] They name no person who is not in the question (owner).

### 8. Glossary (pop-up) meanings

- [ ] One meaning for **every word type the word has at that level**, and one meaning for **every sense that a quiz of the level tests** (never higher-level meanings).
- [ ] Several senses of one word type carry `"for"` tags that cover every quiz that tests the word.
- [ ] Short, at the level, never containing the word itself, and **correct for that type** (*welcome* as an adjective describes the guest: "people are happy to see you", not the host).
- [ ] **The word card of each quiz shows the meaning that quiz tests**, read word by word, also for a word with one stored meaning; a sense that is left out on purpose is in `glossary_exceptions.txt`.

### 9. The quiz and the theme as a whole

- [ ] The quiz's targets are **exactly the approved plan's**, no word twice in one quiz.
- [ ] **Variety**: not the same frame again and again ("X says, '___'", "We say ___ when…", "If you…"); at most 2 questions start with the same two words; openers vary as in `docs/QUESTION_METHOD.md`, "Steps", 3 (owner);
  no sentence reused from another quiz of the theme (also not with only the tested word changed).
- [ ] Sentences are short: at A1 about 12 words per sentence at most (A2: about 15; `docs/QUESTION_METHOD.md`, "Level settings").
- [ ] Each time a word appears in another question type, the **context is new**. The by-word table of the readable draft puts all the tests of a word side by side, so you can see it.
- [ ] **A word with several meanings** follows `docs/QUESTION_METHOD.md`, "A word with several meanings":
  - one test per meaning when the word has 3 tests, only the main meaning of the theme when it has 2;
  - each question's context shows which meaning it uses, and the pop-up covers the meanings the questions use;
  - a meaning with no test slot is left out and named in the plan's Notes.

### 10. Typical language-model mistakes (check these on purpose)

- [ ] **Two right answers** hidden in a "plausible distractor" (the most common and most serious one).
- [ ] **Above-level or wrong-type words** in explanations, meanings and the untested part of sentences.
- [ ] **British English** slipping in (*in the street, at the weekend, holiday, film, Mum, colour, have got*).
- [ ] **Saying "checked" without checking.** Every claim ("all words are A1", "4 true / 4 false") must come from a lookup or the check script, not memory.
- [ ] **Counting mistakes**: 8 questions, 4 options, 3–4 bank words, 4 true / 4 false, the plan's Matching count, the "Times tested" line.
- [ ] **Repeated frames, names and topics** across a quiz (the same pattern 5 times feels machine-made).
- [ ] **Unnatural "textbook-ese"** or over-formal sentences that no one says.
- [ ] **The explanation answers a different question** or contradicts the stored answer.
- [ ] **Missing or wrong fields**: `target`, `targetType`, Matching pair `type`, `answer` true/false, the correct answer stored first.
- [ ] **JSON mistakes** when writing to the file: unescaped quotes inside strings (`\"`), a missing comma.
- [ ] **Number mistakes**: a wrong ordinal ending (*2th*, *13rd*), a digit that doesn't fit the number word, a sum with two possible answers, or a sum where a real-life context would work. The script checks the endings; the arithmetic and the context are checked by hand.
- [ ] **Silent changes**: every change to an approved draft is reported to the owner.

### After the review

- Report: the changes (problem → new version, and why), anything kept on purpose and why, and anything you are unsure about (ask the owner instead of guessing).
- A review report lists, for each hard item, the checklist section, the **quoted** sentence or option, and what you found (fine, changed, or asked the owner).
- Then wait for the owner's go-ahead (see "Workflow" above).
- **After any later change to options, bank words, Matching meanings or sentences** (owner): argue every wrong option again, one by one, and show the reasons (AGENTS.md, "Reader-only checklist", item 1).
  `review_tool.py try` lists the finished sentences to argue.
- After writing: run the check script (no options), read **every warning** as a teacher, and play the quizzes in the browser.

## Open questions (ask the owner; do not decide)

1. **Grammar topics:** the method is decided (`docs/QUESTION_GRAMMAR.md`, "Grammar topics") and the game supports it.
   - No grammar questions or pop-up texts are in the game yet. The first trial is A1 "To be", still a draft.
   - Open: Turkish for the grammar pop-up and the True or False line.

## What each step prevents (A1 mistakes)

| Mistake | Step |
|---|---|
| Second possible answer, "0 warnings" | 3 (closeness), 6 (argument per wrong option) |
| Repeated wrong options, names, scenes | 3, 4 (new scene), 5 |
| Weak unrelated wrong options at A2+ | 3, level settings |
| Words above the level, wrong word type | 1 (kit), check script |
| Bad second reading | 6 |
| Many-meaning words (chicken, light) | 2 (multi-meaning report) |
| Token cost: whole reports, whole rewrites, three themes in one chat | one theme per window, `check_brief`, Edit calls, step 6 second pass only on changes |
