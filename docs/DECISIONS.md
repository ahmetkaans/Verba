# Verba confirmed decisions

What the owner has decided. Dates, old wording and the stories behind them: `docs/archive/DECISIONS_HISTORY.md`.

## Confirmed decisions

### The game and its quizzes
- 5 levels, 2 categories, topics per section, 4 question types, 4 difficulties.
  - Topics: the names are in `TOPICS_BY_SECTION` (`js/topics.js`; `docs/DESIGN_STATUS.md`); a section without names has placeholders.
  - 8 questions per quiz (Matching: 2 to 4).
- Each difficulty has its own questions. Multiple Choice answer positions are balanced.
- Timers: 60 / 45 / 30 / 20 seconds; with the same-duration switch ON, 60 seconds for all.
- A Next button after the feedback; no auto-advance; skipping only from the time-out pop-up.
- Quiz Back means quit, with a confirmation.
- Credits are on all screens except the quiz screen.
- **Fill in the Blanks:** 1 blank, a 3 to 4 word bank above the sentence, the student **types** the word, then a Check button. A misspelling gets half points and a spelling warning, with no penalty.
- **Matching:** click left then right, 4 pairs, Check after all pairs.
  - Variable length (2 to 4 questions at A1).
  - Points = 100 ÷ number of questions, with partial points per correct pair and no penalty.
  - Extra time −10; confetti at a final score of 75 or more.

### Grammar quizzes (owner)
- In Grammar the True or False activity is named **"Correct or Incorrect"** (`typeName()`: type buttons, path line, History). Turkish stays "Doğru veya Yanlış". Tips and the welcome tour keep the general name.
- The grammar pop-up (one per topic) replaces "Game words".
- True or False asks "Is this sentence right?" with the buttons Yes / No (A1 words that do not clash with the right / wrong marking).
- Typed Fill gives no half points: only the answer or an `accept` form scores.
- A grammar Fill question may have two or three blanks, one box each, filled with single words or phrases from the bank; all must be right (owner, 2026-12-17).
- Multiple Choice may have fewer than 4 options.
- Matching shows two equal columns.
- All four question types stay in a topic, except that a topic where no Matching style really tests the grammar has no Matching (owner, 2026-12-17; hiding the button is not built).

### The score never goes below 0 (owner, 2026-12-25)
- The running score stops at 0: a wrong answer or extra time at 0 takes nothing. The points line still shows the penalty.

### Question screen: motion and keys (owner, 2026-12-25)
- Wide landscape screens: the card slides left when answered and the explanation comes in from the right; the top line and timer bar stay.
- Other screens: the explanation rises from below; on Next it fades away and the new text fades in. Nothing moves with "reduce motion".
- The quiz never waits for an animation.
- Each new question takes the keyboard focus. A to D or 1 to 4 answer Multiple Choice; True or False takes the button's first letter or 1 / 2.

### Matching fit, True or False, Halloween cards (owner, 2026-12-25)
- Small and sideways phones get tighter Matching rows; every phone a tighter answer list after Check that keeps every meaning. No Check button
  fixed to the bottom edge. Computers are not changed.
- On True or False the tick or cross sits at the button's edge, so the word stays centred.
- With Halloween on, the level cards are pure black over every theme, and the word cards use the dark colours.

### Say each fact once in the feedback box (owner)
- When a note in the feedback box already names the correct answer, the box must not also show a line that only repeats it.
- So a correct Fill answer typed in an accepted form (*blonde* for *blond*) shows "Correct!", `Also correct: "blond".` and the points, and **no "Answer:" line** (`submitAnswer()` in `js/quiz-flow.js` skips it when `note.key` is `alsoCorrect`).
- Incorrect and partly correct answers keep "Correct answer:" and the explanation, because nothing else says them.
- The results screen is not changed: it shows "Correct answer" and the "Note" in separate labeled rows.
- **Same rule for any new note or line:** first check that the feedback box does not already say it. If it does, remove the older line for that case (with the owner's approval) and write the case here.

### Menus, unfinished parts and the Word list
- Menu buttons that lead to a part without real questions are grayed, with a "Not finished" tag, and ask "Go back / Go there" before opening it (owner).
  - Only the first such button on a path is gray.
  - Next exercise asks when it leads from a finished part into an unfinished one.
- Word list level tabs (owner): an unfinished level's tab only switches the view (greyed tab, "There are no words here yet." and the "Not finished" tag) and **does not ask "Go back / Go there"**. The rule above stays for menu buttons and for a gray topic in the Word list.

### Locked levels
Owner; `js/dev-lock.js`, `CONFIG.LOCKED_LEVELS`, `CONFIG.LOCKED_PARTS`, `CONFIG.DEV_PASSWORD_HASH`.
- The owner opened A2 (2026-11-30), B1 and B2 (2026-12-22), and C1 and the AWL section (2026-12-29); no level is locked now. Grammar parts stay locked.
- A single part of an open level can be locked the same way: the Grammar parts of **A1, A2, B1 and B2** are locked.
- A level button, a Word list level tab and a "Next exercise" that leads into one of them open the **"Not ready yet" pop-up**: "Go back" (the main button) or the developer password. Escape, a click outside and the browser's Back mean "Go back".
- The level buttons and tabs show a lock tag ("Locked" / "Kilitli").
- For these levels the pop-up **replaces the "Not finished yet / Go there" question**. A level that is unlocked and has no real questions yet, such as B1, still uses the old question afterwards.
- A right password unlocks every locked level **until the tab is closed** (`sessionStorage` "lg-dev"; a variable in memory when the browser can't save).
- **A curtain against casual players, not security:** the game is plain files, so anyone who opens the developer tools can read the code and the scrambled password (and a short password is easy to guess from its scramble). Real protection would need the levels left out of the public site.
- Not built: a "developer mode is on" note after unlocking (it was in the mock-up).

### Academic Word List
Owner, 2026-12-25.
- A main menu group "Academic English" with a coral AWL button, the real list name and the italic "Coxhead (2000)"; the full APA reference in Credits.
- Friendly names (owner confirmed): a sublist is a **Stage**, a set is a **Round**; the section says these are other names for the sublists of the AWL.
- A Round is one mixed quiz of 10, Easy (60 s) or Hard (45 s); no question type page (owner, 2026-12-29).
- AWL mistakes go into "Words you missed"; the Dictionary shows AWL words once it is unlocked (owner, 2026-12-29).
- Built 2026-12-29, unlocked the same day (owner). The game earns no money; before any earning, ask Victoria University of Wellington for permission.

### Child Mode
Owner, 2026-12-29 (mock-up `.gitignore/drafts/mockups/easy_mode/real_styles.html`); `js/child.js`, `css/child.css`.
- A second face of the game for children. **Standard Mode** is the default and comes first; **Child Mode** second. Chosen on page 1 of the welcome pop-up (Standard goes on to page 2; Child Mode ends there, sets Auto colours and Student) and in Settings.
- Path: Level -> Theme -> play. The game picks the type, in order Multiple Choice, True or False, Matching, Fill in the Blanks, then the next difficulty. **A finished game counts whatever the score.**
- Theme card: dots = games done at this difficulty; the difficulty by name (Easy to Very Hard, owner 2026-12-30, instead of 1 to 4 stars); a finished theme has 5 stars, a "Completed" tag and no dots. A message after each difficulty and after the whole theme.
- One fixed time (60 s) and tapping instead of typing; the player's own settings are not overwritten.
- Hidden: the Dictionary button, the Menu tree, What's new, the playlist unless a teacher's link brought games (play only). Word list becomes "My words" (missed words: word, sound, one meaning).
- History: the cards and "Clear history" only. Levels: two columns with dividers, the game's own card. AWL keeps its own path. Grammar is not in it (none written yet; questions for children later).
- Turkish: "genç" for teenagers, never "ergen".

### Pages and opening
Owner, 2026-12-25.
- Dictionary and My playlist are normal pages, not pop-ups. After a game from the playlist the results stay, with "Back to my playlist".
- The game opens with "Verba" (mock-up 2), then the page. No green dot; no line around the level buttons.

### History decisions
- Every finished real play is recorded with its results-page numbers and the missed questions (owner).
- At most 500 plays, the oldest dropped first. Every play counts.
- A quit quiz is not recorded (for now).
- Only "clear all": no removal of single plays.
- SmartBoard is not stored.
- A topic gets a tick when all its question types were done once, any difficulty (owner).
- The round top bar buttons (Achievements, History, menu tree, Settings) stay in one row on every device; Achievements is a top bar button, not a row in History (owner).
- The History cards are short: theme, score, one line, a thin bar; no time, category, count pills or quit question number (owner).
- Difficulty weights in the overall result: Easy 1, Medium 1.25, Hard 1.5, Very Hard 2 (owner).
- Details: `docs/GAME_RESULTS.md`, "History".

### Question order and the word cards pop-up (owner)
- Every play asks the questions in a new random order. True or False never has three of the same answer in a row.
- The word cards pop-up is alphabetical.
- Retry means the same quiz, not the same order. The stored order does not matter. See Roadmap item 18.

### Meanings in the pop-up and the Word list (owner)
**The pop-up shows the meaning tested in the quiz; the Word list shows every meaning.**
Why: with one meaning per word per level, a word that two themes test in different senses (*chicken*: food, animal; *mouse*: animal, computer) showed one merged text that was wrong or confusing in one of the quizzes.
1. A glossary entry may hold several meanings, including several of the same word type.
   - A meaning may carry `"for": [...]`: quiz-key prefixes after `<LEVEL>|vocabulary|` (`"11"` = the whole theme 11, `"3|tf"` = the True or False quizzes of theme 3, `"0|fill|veryhard"` = one quiz).
   - A meaning without `for` belongs to every quiz. For one quiz, the meaning with the most exact matching prefix is the tested one.
2. **Very important (owner, 2026-12-25): the meaning shown is the one tested in that game.** The "Game words" pop-up shows one card per word with the tested meaning only; the other meanings are behind "+ n more meanings" (2026-12-25; it replaced a list with a `*` on the tested meaning).
3. The Word list on the main menu shows every meaning of a word, in stored order, without labels.
4. A quiz that tests a word with several meanings must match exactly one tagged meaning; otherwise the check script reports an error ("a meaning was forgotten").
   - A meaning left out on purpose is written in `.gitignore/plans/questions/glossary_exceptions.txt` (word, word type, reason). A missing meaning that is not on that list is an error.
- **Not decided:** a word with two meanings that the SAME quiz tests (the script reports it; the owner decides case by case).

### Moving data from the old address (owner, 2026-12-30)
- On `verbagame.org`, a first visit (no play history) goes by itself, once, to fetch the data of the old address (everything saved under `lg-`; it replaces what is there), before anything is shown; a card in Settings tries again.
  The trip goes to `ahmetkaans.github.io/verba-move/` (repository `verba-move`), which returns the `lg-` entries after `#move=`; `js/move.js` takes them only in the tab that asked. With no old data the player sees the welcome pop-up as usual. Once data has come, the card is gone.
- The trip and the card can be removed once nobody is expected from the old address.

### Turkish word meanings (owner)
- With the menus in Turkish, a word's meaning shows in Turkish (word cards, Word list, Dictionary, Words you missed); in English it shows in English. Word types are Turkish too (`wordType` in `js/language.js`). Words, examples and quiz questions (Match too) stay English. Levels without Turkish show English.
- Planned later: a separate choice of the meaning language, following the menu language until the player changes it.

### The answered word is said (owner, 2026-12-30)
- After the answer to a Multiple Choice or Fill in the Blanks question of a vocabulary quiz (right or wrong), the correct word is said once, with a button to hear it again. Not in True or False or Matching.
- Settings "Say the answer": on by default; Sound off silences it too. A word, or a form such as *books*, without its own recording stays silent, with no button and no message.

### Dictionary (owner)
- A button next to Word list (under it on phones) opens a panel from the top with a search box; results show while typing.
- A word shows **all its meanings across the game**. Level tags: when meanings come from different levels, one tag per level beside its meanings; otherwise one tag.
- Only the glossary words. A tested-word meaning that is missing (*book* has no noun) is a separate, later job: each new meaning needs the owner's yes.
- Details: `docs/GAME_SCREENS.md`, "Dictionary".

### Questions
- Questions follow `docs/QUESTION_METHOD.md`, "Question content method": never ambiguous; target words split by difficulty, at least 8 per difficulty; expected progression; wrong options of the same word type, more similar at higher levels and difficulties; variable-length Matching; planned, smooth overlap; an approved target-word plan first.
- From the pilot theme:
  - difficulty split by "Frequency + teaching";
  - Fill banks of 3 (Easy, Medium) and 4 (Hard, Very Hard);
  - synonyms never together;
  - capitalized options when the blank starts a sentence;
  - `target` for answers not in dictionary form;
  - every question is drafted, reviewed with `docs/QUESTION_WORKFLOW.md`, "Review checklist", and written only on the owner's go-ahead (AGENTS.md rule 9).
- Quizzes of a level may use the words of all lower levels (A2 quizzes may use A1 words).
- A1 theme 13 tests **mail** (American English), not the list word *post*, although the lists put "mail" in A2 (owner, 2026-12-16). The word lists are not edited, so the check shows "mail" as not found (warning 7).
- No question, option, explanation or meaning may contain a phrase that can be read rudely or sexually, in any second reading (owner; "Review checklist", section 4).
- Lessons from the first A2 themes, 0 and 1 (owner; `docs/QUESTION_LESSONS.md`, "Lessons from the first A2 themes"):
  - do the word-type pool math before a plan is approved;
  - a quiz needs 8 different answers per type, so test counts cannot skip a word when a difficulty has exactly 8 words;
  - near-synonym clusters use collocation-first sentences, and only the true pairs are vetoed;
  - a second right answer is worse than a closeness warning;
  - a generator script keeps the draft JSON valid.

### How question drafting works (owner)
Why: drafting cost far more than planned when words turned out to be above the level, files were rewritten in full, a text replace corrupted files, whole reports were printed in the chat, and several themes shared one chat. The saving of these decisions is expected, not proven.
1. A private drafting kit per level (`.gitignore/tools/questions/draft_kit_<LEVEL>.md`, made by a script from `ORG_<LEVEL>_WORDS.md`; for A2 and higher it also holds the lower levels' words) holds the word list, a checked list of look-alike words that are not in those lists, and the order of work. It is read once at the start.
2. The check script runs after EVERY draft file, and the last step of a working turn is a check, never an edit.
3. Files are changed with small Edit calls only.
4. One theme per fresh chat, started from the saved plan; the owner opens the chat.
5. The multi-meaning table (`multi_meaning_report.py`) runs at plan time.
6. Weak wrong options (door, hat, soup) are allowed at Hard and Very Hard **in A1 only**, when a closer option could also be right. From A2 on, wrong options must be close and checked.
7. A helper-review run that catches none of its planted questions is run once more; if it fails twice, the writer stops and tells the owner.
8. When the owner gives the word file of a new level, the writer first compares its layout with `ORG_A1_WORDS.md` (headings, the "Words" lines, the full word-type list), tells the owner every difference, and only then runs the tools with `--level`. The number and names of the vocabulary themes come from `js/topics.js`.

**All of these rules and tools are for every level (A1 to C1)**; a rule that is only for A1 says so (weak wrong options; the A1 exceptions *these, those, mine ...*).

### Word audio (owner)
- A small round speaker button after every word in the Word list and the word cards pop-up, in the level colour, filled for exactly the length of the sound.
- It plays even when the Settings sound is off.
- Every word has the button; a word with no recording shows it muted with *Coming soon* / *Yakında* in italics next to it.
- The audio folder is set only in `CONFIG.AUDIO_FOLDER` (it will move later).
- Recordings: never regenerate an approved one; one file for a word, and published copies leave the theme folders for the archive; a word with several pronunciations uses the one of the theme's meaning (a meaning can name its own recording; none does yet).
- Details and the workflow: `docs/GAME_LANGUAGE_AND_LOOK.md`, "Word audio", and `.gitignore/plans/audio/AUDIO_GUIDE.md`.

### Trick or Treat (owner)
- A Settings switch, off by default, that turns the whole game into a black and orange Halloween theme: AMOLED black, one orange, thin orange lines, a ghost in the top bar corner.
- It replaces Auto / Light / Dark while on (they are grayed out with a note).
- One orange for every level; no level colors in this theme.
- A hooded figure with a lantern walks across the bottom **once per visit**, a few seconds after the page opens (or after Settings closes, when the switch was turned on there). It drags a skeleton, stops to look back, and sinks into the ground if a quiz starts. It never repeats and never cuts or lags when menus change.

### How to work (owner)
- **Dual working principle** (AGENTS.md rule 15; full text in `docs/QUESTION_METHOD.md`): every change is made as a software engineer (modular, fast, deterministic, regression-free scripts, code, data and files) and as an experienced EFL teacher (every word split, wrong option, collocation, hint and mechanic is pedagogical, fair and clear at its CEFR level). Teaching quality is never traded for a code hack, and fragile or bloated code is never written for a narrow teaching edge case.
- **Four habits in every folder** (AGENTS.md rule 16; full text in `docs/RULES_FULL.md`):
  - (a) keep every folder tidy and modular (the layout of `game/`, `docs/` and the private `.gitignore/`, no temp files, no `__pycache__`, stale files flagged and moved only with approval, a script retired only after a byte-for-byte or golden-output test);
  - (b) write every lesson into the right permanent file;
  - (c) keep data and asset wiring synchronized by an automated check;
  - (d) optimize with small backward-compatible changes and run the whole regression suite after every change.
- **When to ask** (AGENTS.md rules 1, 10 and 17): small, needed fixes in code or teaching are made and then reported. Important decisions are asked first, in plain words. Why: a "yes" to a question the owner cannot follow protects nothing.

### Reading the docs (owner)
Why: the owner's context window drained fast, mostly from reading docs. See Roadmap item 14, d.
1. AGENTS.md is a short index; the full text of the rules is in `docs/RULES_FULL.md`.
2. For a change to the game, read File map section A only, then the rows and sections it points to (`.gitignore/tools/show_section.py`).
3. The docs (`docs/ADDING_QUESTIONS.md`, `docs/`) are in the repository, not in the private folder, because the rules a helper must follow belong with the project.

### Tools, tests and cleanup (owner)
1. The ported PowerShell tools are retired to `.gitignore/archive/tools/ps_oracles/`, after their outputs were frozen in `.gitignore/tools/golden/` (`golden.py check`).
2. `sync_check.py` fails ONLY for active themes (a question file in `game/data/questions/` and a name in `js/topics.js`). Pending or unpublished content (registered A2 themes with no questions, A2 glossary words, recordings published ahead of their level) is info. All unpublished or candidate drafts stay untouched in `.gitignore/drafts/themes/`.
3. `run_all_tests.py` is the one regression command.
4. The finished A1 drafts (themes 3 to 14) are in `.gitignore/drafts/written/` and stay the regression corpus.
5. The A2 recordings stay in `game/audio/` because A2 is being built.
6. The 67 A2 glossary words of the two themes taken out stay in `a2.js`: they come back with those themes (`sync_check` reports them as info).
7. `playthrough.js` is kept and must be refreshed.
8. `.claude/launch.json` is excluded through `.git/info/exclude`.
9. Where the Python question check reports MORE than its PowerShell original (the A1 drafts of themes 6, 7 and 13: check 26 for *desk* and *key* used 5 times as wrong options of one quiz; info 33 "wrong options that are never an answer"), the numbers are right (counted by hand). The Python behavior is kept and its output is the accepted baseline of those cases (the known-difference list in `golden.py`).

### Website as an app (owner, 2026-12-30)
1. Offline, the website starts no new exercise; a running one can be finished. The double-clicked copy stays offline.
2. "Add to Home Screen" is a button in Settings on phones. App icons are the one kind of image file in `game/`.

### Google sign-in (owner, 2026-12-30)
1. Optional, 18 and older only (one tick); no sign-in in Child Mode. An adult who switches to Child Mode keeps saving (a line under Game style says so) and sees the account details, without Sign out and Delete.
2. Games combine, the newest setting wins, cleared stays cleared. A browser with its own games asks first; "Not now" signs nobody in.
3. Not shown to the public until the owner says so (`GOOGLE_SIGNIN`); on localhost it shows. A quit game cannot be continued elsewhere.
4. Visits are counted with GoatCounter (no cookies, no script of theirs): website only, not in Child Mode. The Privacy Notice says so.
