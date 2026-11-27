# Question method for every level (A1 to C1)

Written 2026-11-23 with the owner; linked from AGENTS.md, RULES_FULL.md (rule 9), ADDING_QUESTIONS.md (step 7) and the README map. The tools are listed in "The tools" below. A2 rows of `option_settings.txt` exist since 2026-11-23, and `plans/questions/level_share_exceptions.txt` holds the owner's exceptions to the level rule (an answer whose word type has too few words in the theme, for example *fresh*: up to 2 lower-level wrong options).

This is the method for **new** question work at any level: A2 vocabulary first (pilot: Food and Cooking), later B1 to C1, and new A1 work such as the A1 grammar topics. A1 vocabulary is finished and keeps its recipe in `docs/ADDING_QUESTIONS.md`. The rules of AGENTS.md (ask first, draft, check, review, go-ahead, then write) and these sections of the `docs/QUESTION_*.md` files: "Never ambiguous", "Target words and difficulty", "How similar the wrong options are", "Writing the questions", "Review checklist" and "Question repetition" all stay true; this file does not copy them, it only says the order and what changes. Where this file and the README disagree, stop and ask (rule 10).

## The tools (private, in `.gitignore/tools/`; run every command from the project folder)
Since 2026-11-24 these tools run in Python (standard library only, always `python -I`); the `.ps1` originals are frozen as the reference in `.gitignore/archive/tools/ps_oracles/` (read-denied) and give the same results. Never copy the list of checks into a doc: `check_questions.py --checks` prints the numbered checks and is always right.
| Job | Command | Notes |
|---|---|---|
| Check a draft or the whole bank | `python -I .gitignore/tools/check_questions.py [--draft <file> --draft-glossary <file>] [--only 'A2|vocabulary|3|']` | no option = whole bank; `--show-level A2` shows how a word list is read; `--worksheet` for the review |
| Self-tests of the check | `python -I .gitignore/tools/test_check_questions.py` | run after any change to the script |
| Table of a theme, wrong options | `python -I .gitignore/tools/questions/blueprint_solve.py --level A2 --theme "<name>"` | vocabulary themes only |
| Check that table | `python -I .gitignore/tools/questions/blueprint_check.py --file <blueprint file> --level A2` | vocabulary themes only |
| Closeness of wrong options | `python -I .gitignore/tools/questions/option_check.py --theme <N> --level A2 --detail` (or `--file <draft>`) | needs rows in `option_settings.txt` |
| Repetition inside a theme | `python -I .gitignore/tools/questions/repetition_report.py --files a.json b.json` (`--draft <N>`, `--theme <N>`: A1 only) | no option = one line per written theme (A1 only); A2 and higher: `--files` or `draft_check.py` |
| Repetition of every theme / a fix proposal | `repetition_overview.py [--limit 4]`, `repetition_propose.py --theme <N> --limit 4` | the proposal and its applying script `repetition_fix.ps1` are A1 only; the proposal only writes a sheet |
| Words with several meanings | `python -I .gitignore/tools/questions/multi_meaning_report.py --out <file> --level A2` | at plan time |
| ONE command for the whole draft check | `python -I .gitignore/tools/questions/draft_check.py --prefix A2_vocabulary_1 [--sheet-dir <folder>]` | readable file, blueprint, question check, repetition, option check, review sheet; PASS / FAIL per stage |
| Pool math BEFORE the plan is approved | `python -I .gitignore/tools/questions/pool_check.py --level A2 --theme "<name>"` | OK / TIGHT / SHORT per word type; slot arithmetic |
| Where a second answer is likely (read-only) | `python -I .gitignore/tools/questions/risk_table.py --prefix A2_vocabulary_1` | writes `<Prefix>_RISK.md`: each close wrong option with the sentence completed with it |
| The TWO-TIER GATE (owner, 2026-11-25) | `python -I .gitignore/tools/questions/theme_gate.py --tier fast [--prefix A2_vocabulary_1]`; `--tier full` before ANY merge to `main` | fast = whole bank + sync + versions + file map (+ the draft check); full = the whole suite; prints PASS or only the failing lines and a counts line; the reader-only checklist is in AGENTS.md and `docs/RULES_FULL.md` Appendix B |
| Readable file, short check view, bank index, review sheet | `make_readable.py --prefix <P>`, `check_brief.py <check_questions options>`, `bank_index.py [--only K] [--word W]`, `review_sheet.py --draft <ALL.json> --out-dir <folder>` | Python ports of the PowerShell tools of the same names (2026-11-24); same flags, same output |
Still PowerShell: `make_draft_kit.ps1` (makes `draft_kit_<LEVEL>.md`), `repetition_fix.ps1`, `blind_sheet.ps1`, `build_theme_file.ps1`, `merge_glossary.ps1`, `check_filemap.ps1` (`show_section` and `set_versions` are Python since 2026-11-25). The `.ps1` originals of the ported tools are the frozen oracle in `.gitignore/archive/tools/ps_oracles/` (not next to the live tools).

## The level rule (owner, 2026-11-23)
1. **Target words first.** Every new word of the level, in the theme's list, is tested, as at A1.
2. **Lower-level words are allowed around them** (sentences, explanations, wrong options, bank words), never forced, and **never the tested word** (an A1 word already had its quizzes at A1). For B1 the lower levels are A1 and A2, for B2 A1 to B1, for C1 A1 to B2. A1 has no lower level.
3. **Wrong options: the current level is the majority** (vocabulary themes only; for grammar topics see "Grammar topics" below). At least 2 of the 3 wrong options of a question are words of the current level (the bank words of a Fill question: the same share). At A1 this rule does not apply.
4. Every wrong option still passes the second-answer check, whatever its level.
5. **One word type per level (owner, 2026-11-24).** When a word is listed in `ORG_<LEVEL>_WORDS.md` ("word types (full list)") with a word type that is new at this level, only the type(s) listed THERE may be tested, never a type already taught at a lower level. This holds for the whole tested part: the answer, the wrong options, the Fill bank words and the Matching words. Example: *free* is an A1 adjective and an A2 adverb, so at A2 it is tested, and offered as an option, only as the adverb (*Children enter free*). When the level lists several types for one word (*taste*: noun, verb), every question names one of them (the plan line "Tested types"). The rest of a sentence, the explanations and the pop-up meanings keep Rule 2 below (any type of an A1 or A2 word).

## The two word rules (owner, 2026-11-23)
**Rule 1, the tested part.** The tested part (the correct answer, the wrong options, the Fill bank words, the Matching words) of a vocabulary-theme question comes from the theme's own words of the level plus its "Goes well with" words. Lower-level words may be added when the theme has too few close words; most wrong options (at least 2 of 3) still come from the theme. Words of other themes are not used: when a theme runs short, the writer tells the owner and asks. (A grammar topic follows the section "Grammar topics" below.)
**Rule 2, everything else.** The rest of a sentence, the explanations and the pop-up meanings may use words of this level and of the lower levels, never a higher level.
The same text is in `ORG_A2_WORDS.md`, "Rules for A2 questions". Check 38 of `check_questions.py` and check B10 of `blueprint_check.py` (the blueprint file starts with a line `theme: <theme name>`) report a wrong option from another theme as a warning; the writer then changes the option or asks the owner when the theme runs short.

## Grammar topics (owner, 2026-11-24 and 2026-11-26)
A grammar question often tests a form of a lower-level word (*go / went / gone*, *wash / washes*), so the vocabulary rules above are changed for grammar topics. Checks 36 and 37 are for vocabulary quizzes only.
1. **The tested grammar is the level's own grammar.** A2 grammar is tested in A2, B1 grammar in B1, and so on; the topic list in `ORG_<LEVEL>_WORDS.md` and the plan decide what belongs to the level.
2. **The tested part (answer, wrong options, bank words) may use words of this level and of every lower level, never a higher level.** The majority rule (rule 3) and "never the tested word" (rule 2) do not apply, because the point of the question is the grammar, not a hard word. From A2 up, Vocabulary words are fine too, as answer, wrong option or bank word (owner; check 8 allows it).
   Which words to pick, from A2 up (owner; a writing guideline, no script checks it):
   - Easy: words of any lower level, or this level's Grammar and Both words.
   - Medium and above: this level's Vocabulary words are welcome too.
   - Every difficulty: the sentence makes the meaning clear, and the main challenge stays the grammar.
3. **The sentence carries the level's vocabulary.** The sentence (not the options) should have at least one word of the current level. Check 40, a warning, not an error; the number is `GRAMMAR_MIN_LEVEL_WORDS`.
4. **A1 Grammar** has no level rule against lower levels (there is none), so rules 1 to 3 do not apply there; the method below does. Its tested part comes only from Grammar or Both words (`ORG_A1_WORDS.md`, "Tested part"; check 8).

### Method for every grammar topic (owner, 2026-11-26)

**A. Planning (before any question)**
- **Ladder:** Easy = the core pattern with clear clues (the topic's plan says what is core; some irregular forms are core); Medium = negatives, questions, wider subjects; Hard = frequent exceptions, less obvious subjects; Very Hard = trickier cases, contrast with earlier topics, two decisions at once. A topic may not fit every line (the first topic has no earlier topic), so each topic plan says what each of its four levels tests, and its mistake list covers all four levels.
- **Plan checklist:** before the slots are planned, the topic plan covers its rival forms (the other tenses or forms that could also fit; To be: *was, were*), typical mistakes, the later topics solving must not need, its Matching style and that style's risk, and one more question: *When could two answers both be right, or a "wrong" sentence be acceptable, including in everyday speech?* (*You're ready?* is a normal spoken question.)
- **Realistic mistakes only:** every wrong sentence and every wrong option is a mistake a learner at that level really makes. Before writing, the topic plan lists its typical mistakes, each with an example. Every wrong item comes from that list; a new kind of mistake is added to the list first and the owner approves it with the plan. (The writing rules for these mistakes are in B.)
- **Every form the topic plans to test appears;** a topic plan may set a tighter repetition limit than the one in B.

**B. Writing**

*All questions*
- **Write from the situation:** first decide who is speaking, when and why; then write what they would really say.
- **Words and grammar:** words of this level and lower; untested parts may use grammar of the same or a lower level; solving never depends on a later topic, also not for the meaning that decides the answer.
- **A1 words only:** in A1 grammar, every word apart from the tested grammar is in the A1 list, in questions, options, explanations, pop-up and fixed on-screen lines. Check 7 only warns, so read its lines and replace the word.
- **Natural possession:** for people and their things, write *my friend's parents*, not *the parents of my friend*. When a question needs a long subject, build it with a place or detail (*the bags next to that girl*).
- **Target and repetition:** `target` = the tested form; one form is the target of at most 4 of 8 questions (Matching not counted). A form may come back in a new sentence with a different subject and setting (a "recast": good); the same sentence frame with one word swapped is not allowed. No glossary.
- **Explanations (A1):** concrete, about the pattern, no heavy grammar words.

*Right and wrong answers*
- **Only one right answer** in Multiple Choice and Fill: every wrong option, and every form a student could type, is ruled out; every really right form is in `accept`. Check every contraction (*Isn't he* is not *Is not he*). A positive and a negative form are options together only when the sentence settles which is meant (*My dad ___ at work* allows both *is* and *isn't*).
- **The sentence rules out rival forms:** in every Multiple Choice and Fill sentence, try the plan's rival forms in the blank; if one reads naturally in the situation shown, change the sentence. Prefer a situation that settles it (*I ___ eleven today! Come to my party.*) over a time word stuck on the end, then read the sentence aloud.
- **Which wrong options are fair:** every wrong option passes the second-answer check, at every level, A1 too. When the options are forms of the tested grammar, the approved mistake list decides, even where word type or form differs (*be*, *not*, *don't*). When the options are different words, they have the same word type and form (*went / came / ate*, not *went / come / eating*).
- **Using the mistake list:** one mistake per sentence, everything else correct. The wrong sentences of a quiz use different mistakes, with negatives and questions once the difficulty allows them. A topic with too few realistic mistakes for four options uses fewer options, never an unlikely one. A reader checks "Realistic mistakes only"; no script can.

*Question types*
- **All four in every topic.**
- **Multiple Choice:** 2 or 3 options only where no fair fourth exists.
- **Fill:** no half points. Close forms may stand together in the bank (*walk / walks*).
- **Blanks:** one per question until a topic needs two. Then two blanks are added to Multiple Choice first (a change to check 3, asked at that time); Fill gets them only if Multiple Choice is not enough. With two blanks, knowing one must not give away the answer; three blanks are rare.
- **True or False** (named "Correct or Incorrect" on screen): "Is this sentence right?", real learner mistakes, no obviously false facts, and the explanation shows the correct sentence.
- **Matching:** each left item has one partner, the grammar should be needed, no giveaway by names or gender; each question has a line saying what to match; the topic's plan names the style (To be: sentence halves; Easy and Medium may lean partly on meaning, owner accepted). No word-order exercise. If a style fails: try another style, then a shorter Matching (at least 2 questions per difficulty), then no Matching for the topic, only after asking the owner.
- **Matching, try every combination:** put every left item with every right item (16 combinations for four pairs). Only the four intended ones may make a correct, sensible sentence; if another one does, change an item, even when only one full set of matches works.
- **Pop-up:** one per topic (Use, Form, two Examples, Watch out), short and phone-sized, English only; it briefly covers what is tested from Easy to Very Hard and does not try to teach the whole topic; its examples never repeat a quiz sentence. Format: `docs/QUESTION_BANK.md`, "Content (questions)".

*Hard and Very Hard are hard because of the topic's grammar* (Easy and Medium may stay simpler)
- *No free points:* every question and every Matching pair needs the grammar.
- *No shortcut:* a trick must not give the answer. Where questions use a trap, about a third have none (the quick guess is right).
- *No single repeated trap:* one kind of trap in at most 3 of the 8 questions of a quiz.
- *Hard for the right reason:* no difficult reading and no forms of later topics (one simple *'s* is enough; no plural apostrophe).
- *Meaning alone is not enough:* a student who knows the words but not the grammar cannot be sure. In Matching, endings that differ only in the grammar (*is open* / *are open*) do this.
- *Be honest about limits:* where a topic really offers only a two-way choice, the plan says so instead of adding unfair options.

**C. Testing (the audit of finished questions, step 6, with evidence per question)**
First try to break each question: another answer, an unnatural phrase, a shortcut.
- Multiple Choice and Fill: every other option and rival form tried in the blank.
- Matching: every combination tried; each intended pair sounds natural.
- True or False: each wrong sentence tested for any reading that makes it acceptable; each right sentence grammatical and natural.
- Every sentence read aloud with its answer: would someone say this here, and does the clue sound normal?
- The whole quiz: varied, real speech, not one pattern repeated.

**D. Fixing faults**
- **Who does what:** the owner approves the topic plan and reads the finished questions; the writer tests the questions against these rules, fixes small faults and lists them (AGENTS.md rule 17). Scripts count, compare and remember every question of the topic at once; the writer judges meaning, natural English, good wrong options and whether a flagged repeat is a useful recast or a lazy copy.
- **A new kind of fault** (a new cause): record its linguistic cause, look for that cause in the other questions and in the written topics (for that fault only), decide whether it belongs to this topic or to all topics, record it there, and propose the general fix before patching. A small fault with no new cause is just fixed and listed.
- **Script checks:** a mistake that keeps coming back becomes a script check, not a note to be more careful, but only where a script can really see it, and with the owner's approval.

Not decided yet: the Check 29 lists (grammar above the level) for B1 to C1, and new irregular forms for the `IRREGULAR` table; add them when those levels start.

### Steps for a grammar topic (owner, 2026-11-24)
The numbered steps below are written for vocabulary themes. For a grammar topic change them like this; everything else (draft, check, self-audit, review, go-ahead, write) stays.
- **Step 2, plan: add a variety plan.** Besides the topic's forms and words (the Words line, "Goes well with" and Exceptions of `ORG_<LEVEL>_WORDS.md`), the plan lists the sentence types the topic must cover (positive, negative, question, short answer, time words in different places), the subjects (*I, she, the children, my teacher*) and the settings (home, school, travel, shopping). Every planned question gets one type, one subject and one setting **before** any sentence is written. This is how repeated sentence skeletons are prevented; a script only sees them afterwards. The plan also follows the plan checklist (A above); its mistake list gives each mistake an example and the difficulty it starts from, and the owner approves it with the plan, before any question is written.
- **Step 3, blueprint: a table, not the theme tools.** `blueprint_solve.py` and `blueprint_check.py` read a vocabulary theme's words and its level share, so they are not used for grammar. Make the table by hand: the form tested, the wrong options (normally three; the option rules are in B above), each wrong option and wrong sentence naming its mistake from the plan's list, the sentence type, subject and setting. The quick semantic scan still applies.
- **Step 4, files:** the four type files (`<Prefix>_mc.json`, `_fill`, `_tf`, `_match`) are the source, one question per line; a generator in `.gitignore/drafts/gen/` writes them (To be: `a1_grammar_0.py`, which also checks the slot forms and the trap counts). Next to them: `<Prefix>_popup.json` and `<Prefix>_review.txt` (rival forms, mistake list, acceptable forms, for the helper review).
- **Step 4, sentences:** follow B above (recasts allowed, no swapped frames). Run the check after every file and read checks 40, 18, 20, 22 and 29 (check 26 is for vocabulary quizzes only).
- **Step 5, repetition:** `draft_check.py --prefix <Prefix>` runs the question check and `repetition_report.py` (grammar rules: per quiz a name in at most 2 questions and the same first two words in at most 2; repeated forms and explanation openings are info) and skips the option check, so a reader judges every wrong option; look at the sentence openings and frames by hand too, because the script does not yet see a repeated skeleton. Add a sentence-skeleton or per-word limit only when a real topic shows the problem.

## Level settings
| Setting | A1 | A2 | B1 to C1 |
|---|---|---|---|
| Sentence length | about 12 words | about 15 words | owner decides when the level starts |
| Weak wrong options at Hard and Very Hard (vocabulary themes only; grammar topics never use an unlikely option, "Realistic mistakes only") | allowed when a closer word could also be right | not allowed | not allowed |
| Grammar words in explanations | none (grammar topics: none heavy, concrete pattern words) | rare: *noun, verb, adjective*, only when needed | owner decides |
| Grammar in sentences | A1 limits (Review checklist, section 2) | see below | owner decides |
| Option closeness numbers (min family / max group / min group) | A1: Easy 0/1/0, Medium 0/2/0, Hard 2/3/0, Very Hard 3/3/1 | A2 (owner, 2026-11-23): Easy 1/1/0, Medium 2/2/0, Hard 3/3/1, Very Hard 3/3/2 | owner decides when the level starts |

**A2 grammar in sentences.** The 24 topics of `ORG_A2_WORDS.md` (section 2) may be used. *Normal use:* simple tenses, *can / could*, *going to*, *will*, *have to*, *should*, comparatives and superlatives, countable and uncountable nouns, *like + -ing*, *want to*. *Light use* (a few questions per quiz, never in the tested part of a vocabulary question): past continuous, simple present perfect (*have / has + past participle*), first conditional, common phrasal verbs. *Not at A2:* passive, second and third conditionals, past perfect, reported speech, *so ... that*.

## Steps (one theme per fresh window; the owner opens it)
Three working rules (owner):
- **Freeze the method while a theme is written.** A problem with a rule or a tool goes on a list and is applied before the next theme; only an error that blocks the work is fixed at once.
- **Glossary first,** then the questions, so explanations and Matching reuse its words.
- **Dry run:** before a new check or rule is approved, run the whole pipeline once on a real theme.

1. **Read once.** The level's kit `draft_kit_<LEVEL>.md`, the plan of the theme, the README sections above (`show_section.py`).
2. **Plan** (owner approves): the theme's words split into four difficulties (at least 8 each), the multi-meaning report, Matching sizes, the closeness numbers for the level if the owner has not set them.
3. **Blueprint** (new). Before any sentence, one table per difficulty: answer word, three wrong options, question type, the word's meaning. Wrong options come from a close group in the same theme and word type (`word_groups.txt`). Make the first table with `python -I .gitignore/tools/questions/blueprint_solve.py --level A2 --theme "<theme name>"` (private; added 2026-11-23): it proposes the wrong options of every Multiple Choice and Fill row from the approved plan under the same rules as the checker, and marks a row `POOL TIGHT` or `NO CANDIDATE` when the theme runs short (then stop and ask the owner; the theme's words must be in `word_groups.txt` first). Run `blueprint_check.py` on the result (closeness, level share, repeated wrong options; command in "The tools"). The script stops after 15 seconds at the most; a row marked `## FILLER` has an unrelated option (allowed at Easy and Medium) and needs your eye first; rows you fixed by hand can be kept with `--pin <file>` while the rest is solved again. **Quick semantic scan (about 1 minute):** the script does not judge meaning, so read every row and ask whether a natural clue can rule out each close option; swap a doubtful option now, while it is only a table row (free-slot options at Easy and Medium are often unrelated lower-level words, and words with a second meaning, like *present* or *light*, need a look). Fix the table, not the sentences.
4. **Sentences**, one question type at a time, with a new scene for each word in each type. **Distinct contexts across modes (owner, 2026-11-24):** when the same target word is tested in both Multiple Choice and Fill in the Blanks, the two items use different settings, actors and sentence frames: never the same opening clause or the same scenario for one word in two modes (for example "The shop has a large ___ of ..." in both). Before the self-audit, list every word with its items of all types side by side and compare their openings. Run the check script after every file (`check_brief.py`), small Edit calls only.
5. **Repetition and closeness checks** on the finished files (`repetition_report.py`, `option_check.py`; commands in "The tools"). Fix what they report before the audit, because a fix changes options the audit must read.
6. **Self-audit**, one full pass: for every wrong option the best argument that it could also be right (a quoted option, not "looks fine"); every sentence read twice, once for a bad reading. Then a second pass **only** over the questions that changed or that a script flagged. The audit is a table the owner can read. Then `make_readable.py`. **Natural collocations (owner, 2026-11-25):** also check that the answer sits in a natural English pairing (*measure height*, *lose weight*, *take care of*), never an awkward one like *a big height*; read the finished sentence aloud as a native speaker would.
7. **Helper review**, once per theme (docs/ADDING_QUESTIONS.md, "Helper review"); verify every finding; report kept and rejected.
8. **Owner's review.** Write into `game/` only after the owner's go-ahead; then the whole-bank check, `set_versions.py --check`, the browser load.

## Lessons from the first A2 themes (owner and writer, 2026-11-24)
Written after A2 themes 0 and 1. Each lesson names the mistake it prevents.
1. **Do the pool math BEFORE the plan is approved.** Count, for every difficulty, how many words of each word type the theme has (adjectives, nouns, verbs) and how many wrong options each type needs: about 3 per Multiple Choice question and 2 to 3 per Fill question, each option used at most 4 times in the theme (repetition limit), at least 2 of 3 from the level. A theme whose adjective or verb pool is too small (Daily Life and Habits: 11 adjectives, 7 of them near synonyms) must be solved at plan time (exceptions, other test counts), not after the sentences are written. `blueprint_solve.py` shows POOL TIGHT / NO CANDIDATE: stop and tell the owner at the first sign.
2. **Slot arithmetic.** A quiz needs 8 DIFFERENT answers per type (blueprint check B2). Skipping a word in one type only works if the difficulty has spare words; a plan like "test the seven near synonyms in only three types" cannot be built when each difficulty has exactly 8 words.
3. **Collocation first for synonym clusters.** Near synonyms (*daily, everyday, regular, usual, typical, ordinary, normal*) are never made safe by hiding them: only the true pairs are vetoed (*daily / everyday*, *ordinary / normal*), and every sentence uses a collocation that only the answer fits (*daily newspaper*, *regular customer*, *as usual*, *ordinary guy*, *everyday clothes* with options that are not synonyms). Where no such sentence exists, the options are non-synonyms and the closeness warning is accepted and written in the audit.
4. **Second answer beats closeness.** When the closeness check and the second-answer check disagree, the second-answer check wins (a TOO EASY warning is accepted and recorded in the audit; a second right answer never is).
5. **A new word type needs a new scene.** At A2 a known A1 word (*first, start, wait, sleep, wash, later, last*) is tested only in its new type (noun, adjective, "taking time"): write the noun use (*a long wait*, *a quick wash*), never the old one.
6. **Check the options' word types and the lists before sentences.** Options must be the same word type as the answer, A1 or A2 words only (*vet, tidy, monster, knife-type violence* are not), no British spellings (*movie*, *apartment*), and no sentence that needs "so ... that" or the passive.
7. **A generator script keeps files valid.** Write the draft as a small Python data script (`.gitignore/drafts/gen/`) that dumps the JSON files, so one fix is one line and every file is always valid JSON.
8. **Status line after each stage** (owner, 2026-11-24): after the plan, the groups, the blueprint, the files and the checks, say in one line what is done.
13. **When a theme cannot meet all rules together, decide it at plan time.** A2 theme 1 (11 adjectives, 7 near synonyms, 6 verbs) could not keep the repetition cap of 4, the level share of 2 of 3 and no second answer at once; swapping options failed. What worked: `pool_check.py` before the plan, level-share exceptions (up to 2 A1 fillers) for the Easy and Medium adjective and verb answers (owner, 2026-11-25), a depth-first repair search that keeps every other row, a reader's check of every changed sentence, and the helper review. A word in the reader's FORBID list (a near synonym that fits the sentence) is never offered again.
9. **A check that read nothing must not pass (2026-11-24).** `repetition_report` reads ONE question per line. The joined `<Prefix>_ALL.json` is pretty-printed, so the report read zero questions and printed `0 repeated pattern(s)`; `draft_check` and I repeated that PASS for A2 themes 0 and 1, and theme 1 really had 16 wrong options over the limit (*brush* 9 times, *later* 8). Rules: give the repetition report the four TYPE files (`_mc`, `_fill`, `_tf`, `_match`); the report now stops with a message when a file keeps a question on several lines; and every future check must refuse an input it cannot read instead of passing on empty data. A PASS that comes from a check that saw nothing is the worst kind.
10. **Tool output that depends on a hash table has no fixed order.** The PowerShell originals printed word types, tied counts and theme lists in hash-table order; the Python tools print them sorted or in list order. `golden.py` compares them after one shared normalisation (`canon`), so a harmless order difference is never a failure and a real difference always is.
11. **Compare names the way the game does.** The recording of *ice cream* is `ice-cream.mp3` and of *o'clock* `oclock.mp3` (`wordAudioFile` in `js/word-audio.js`); an audit that compares raw words reports false "missing" files. `sync_check.py` uses the game's rule and checks that the game and `publish_audio.ps1` give the same name for every word.
12. **Pool tightness shows in the counts, not only in the solver.** When a theme has few words of a type (Daily Life and Habits: 11 adjectives, 19 nouns), a clean blueprint becomes repeated wrong options once the sentences are written and risky options are replaced. Run `pool_check.py` before the plan, keep the blueprint's option counts in view while writing, and run `draft_check.py` (repetition on the type files) after EVERY file, not only at the end.

14. **Check each type file the moment it is written (owner, 2026-11-25).** Redoing A2 themes 3 and 4 and writing theme 2 needed 3 to 4 fix rounds each for off-list words, long sentences, passives and a / an giveaways, because four type files were generated in one run and checked together. When a generator writes all types at once, it runs `check_brief.py` on each type file right after writing it (a `lint(path)` call at the end of each dump step, in `.gitignore/drafts/gen/a2_2_*.py`, `a2_3.py`, `a2_4.py`) and the writer fixes the errors before the next type. A separate shared helper or a new pre-check tool is NOT built: add one only if the next themes still show the same fix rounds. Also run `pool_check.py` and the solver before the plan is approved, and put any needed level-share exception in the approval question (lesson 1).

15. **Sentence variety and natural voice (owner, 2026-11-25).** A quiz should sound like people talking, not like eight copies of one textbook template. These are writing guidelines for the writer and the reviewer, not checks: no script counts them (the repetition tools of step 5 still count repeated words and frames). Every other rule stays: one right answer, A2 words, about 15 words per sentence.
   (a) **Mix the sentence moods inside each quiz.** Do not write eight plain statements like "The X is very ___" in a row. Mix statements with everyday questions ("Can you ...?", "Why is ...?"), polite imperatives ("Check ...", "Put ...", "Don't forget ...") and varied subjects (*I, we, you*, names, everyday places). In Fill the blank can sit in a question or a command too.
   (b) **Go easy on the colon shortcut.** A "Clause: explanation" sentence is allowed at most once or twice per quiz. Otherwise use *because, so, when, if*, or two short natural sentences.
   (c) **True or False, Easy: situations, not templates.** Avoid bare dictionary or category sentences ("X is a kind of Y", "X is a [color] Y"). At least half of the `tf|easy` items are grounded in a simple everyday action or situation (what someone does, where something is, what happens).
   How to check yourself: after writing a type file, read its 8 prompts in a row; if they all start and end alike, change some before the next type.

## Dual working principle (owner, 2026-11-24; AGENTS.md rules 15 and 16)
Every change to Verba is made by two people at once. **As a software engineer:** scripts, game code, data structures and the file layout are modular, fast, deterministic and regression-free. **As an experienced EFL teacher:** every word split, wrong option, collocation, hint and game mechanic is pedagogical, fair and clear for a learner at that CEFR level. Teaching quality is never sacrificed for a quick code hack, and fragile or bloated code is never written for a narrow teaching edge case; when the two pull apart, the writer says so and the owner decides.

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

Rule 16 adds four habits to the two hats: keep every folder tidy and modular, write each lesson into the right permanent file, keep data and asset wiring synchronized by an automated check, and optimize only with small backward-compatible changes plus the whole regression suite (the list is in `docs/RULES_FULL.md` rule 16).
