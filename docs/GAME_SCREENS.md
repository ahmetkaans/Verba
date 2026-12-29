# Verba screens and play rules

## Screen flow

```
Level (A1 A2 B1 B2 C1)
 └─ Category (Vocabulary, Grammar)
     └─ Topic (per section: 15 vocabulary themes for A1 Vocabulary, 15 themes for A2 Vocabulary, 21 grammar topics for A1 Grammar, the theme names of `js/topics.js` for the other vocabulary levels, lorem ipsum topics elsewhere)
         └─ Question type (Multiple Choice, Fill in the Blanks, True or False, Matching)
             └─ Difficulty (Easy, Medium, Hard, Very Hard) + "same duration" switch
                 └─ "Game words" pop-up (Start, or the back arrow to this screen)
                     └─ Quiz (8 questions; Matching 2–4)
                     └─ Results
```

### Screens, Back and the quiz screen
- Every screen is a `<section id="screen-NAME" class="screen">`. `showScreen(name)` shows one and hides the others.
- Back buttons use `data-back="NAME"`: a fixed parent screen, not a history stack. The level screen is the root and has no Back button.
- **Screens with their own Back handlers:**
  - History (`#history-back`, `#history-detail-back`): Back goes to the screen History was opened from, or to the list. See `docs/GAME_RESULTS.md`, "History".
  - Achievements (`#screen-achievements`, `#ach-back`): opened by the trophy button (`#ach-btn`) in the top bar; Back returns to the screen it was opened from (`closeAchievements()`). The trophy looks pressed there and the menu tree says "Achievements".
  - The Word list (`#vocab-back`): see "Vocabulary screen".
  - The Settings page (`#settings-back`): see "Top bar".
- The quiz screen's Back button opens a "Quit quiz?" confirm, with the timer paused. Quit goes to the Difficulty screen and the progress is lost. Cancel resumes the timer.
- Breadcrumb (`.breadcrumb` in each screen): built from `state.nav` up to the screen's depth; from the topic on once there is one; in a quiz only topic · type.
- **Level accent:** `showScreen()` sets `document.body.dataset.level`, and CSS maps it to `--accent`.
  - Neutral (removed) on the level screen, the History screens and the Settings page.
  - The Word list uses the level of its chosen tab (`state.vocab.level`).
  - Every other screen uses the chosen level.

### "Game words" pop-up
`openWordPreview()`, called by `startQuiz()`. It opens every time a quiz starts, Retry included.
- **One flashcard per tested word** (`wordCards()`, `js/word-cards.js`), **in alphabetical order, not in the order of the questions** (owner; `quizTargetWords()`).
- Tested words: Multiple Choice answers, Fill answers, True or False `target`s, Matching left words.
- The rule "which word does this question test" is `questionTargets()`. It also works on a question as stored in the bank, and the Word list uses it too.
- A card shows **the meaning this quiz tests** (`testedSenseIndex()`: among the senses of the word type the questions name, the `for` tag that matches the quiz key most exactly wins). The word's other meanings wait behind "+ n more meanings".
- A word with no glossary entry gets a lorem placeholder.
- Meanings are shown for every question type, Matching too (owner: it is practice, and pre-teaching helps).
- **Moving between cards:** slide a card with the finger or mouse, press an arrow, or use the arrow keys. A short slide springs back; the first and last card resist. Look: `docs/DESIGN_COMPONENTS.md`, "Word cards".

**Buttons and behavior:**
- One button, **Start**, closes the pop-up and shows the first question. The timer starts only then.
- A **back arrow** left of the title (`onBack` in `openModal`; owner) leaves before the quiz begins, to the Difficulty screen, like Quit: `state.quiz` is cleared. The browser's Back button does the same.
- There is no Skip button (it did the same job as Start) and no second Back button in the button row (the owner did not like one).
- The pop-up can't be dismissed by Escape or by a click outside.
- Every pop-up opens scrolled to its top (`openModal` resets the scroll and focuses its main button without scrolling), so a long pop-up starts at its top.
- **Grammar quizzes** show the grammar pop-up instead (`openGrammarPopup()`, `js/grammar-popup.js`). The title is the topic name; Start, the arrow and Back work the same. See `docs/QUESTION_BANK.md`, "Content (questions)".

### Starting a quiz while the Halloween walker is on screen
- Trick or Treat only. `startQuiz()` begins with `if (sinkWalker(startQuiz)) return;`, so the quiz does **not** start at once.
- The walker sinks into the ground first (`CONFIG.HALLOWEEN_WALKER_SINK_SECONDS`, 2.2 s). Then `startQuiz()` runs again by itself, only if the player is still on the same screen.
- A timer is the fallback if the browser pauses animation frames.
- When the walker is not on screen (not yet started, already gone, Halloween off, reduce motion), `sinkWalker` answers false and the quiz starts at once.
- See `docs/GAME_LANGUAGE_AND_LOOK.md`, "Theme, sound and confetti".

### Level screen
- **The title (owner's design F, 2026-12-10):** "Verba" (no dot, owner 2026-12-25) is `.topbar-brand` in the top bar, right of the Main menu button (shown while `#topbar` has `.has-brand`, set by `showScreen()`: home, Word list, Settings, History; owner, 2026-12-22). The old big title and "Choose your level." line stay in the page for screen readers only. Word list, Dictionary and My playlist are one rounded bar of three cells (`#topbar-tools`): one row on computers, a second row on phones.
- `#level-buttons` is built by `renderMenus()`, which `initMenus()` calls and which runs again when the language changes.
- The five levels are shown in three headed groups from `CONFIG.LEVEL_GROUPS` (A: A1, A2; B: B1, B2; C: C1).
- The group headings (`levelGroup.A` …: A - Basic user, B - Independent user, C - Proficient user) and the level names under the codes (`levelName.A1` …: Beginner, Elementary, Intermediate, Upper Intermediate, Advanced) are `I18N` texts, in both languages.
- `CONFIG.LEVELS` stays the ordered list of codes used everywhere else (accent, Next exercise, tree).
- To add a level (for example C2): add it to `LEVELS` and to a group in `LEVEL_GROUPS`, add `levelName.C2` to both languages of `I18N`, and give it a `--lvl-` color.
- Under them, the main menu only: group **Academic English**, one **AWL** button (`appendAwlGroup()`; colour `--lvl-AWL`). Behind it (`js/awl.js`): the Stages, a Stage's Rounds, then Easy or Hard; no Category or Question type page. A Round is one mixed quiz of 10.

### Vocabulary screen
The **Word list** (owner; `docs/ROADMAP.md` item 17; `js/vocab-list.js`, `#screen-vocab`). It shows the words that the game tests, without starting a quiz.

**The button:**
- `#vocab-btn` is in the top bar: a long pill with a book icon, the first cell of the tools bar `#topbar-tools` (with Dictionary and My playlist), left of History on computers, alone on a second row on phones.
- It is shown on every screen with the top bar. On the Word list itself it looks pressed and does nothing.
- Its text is **"Word list" / "Kelime Listesi"** (owner). "Vocabulary" is already the category name, and "Glossary / Sözlük" would be a hard word for beginners and sounds like a dictionary. "Dictionary" is now a feature of its own (see "Dictionary").

**One screen, two steps** (the topics, then the list):
- Its own state, `state.vocab = { step, level, theme, tab }`. It never touches `state.nav`, so the quiz path, the menu tree, Next exercise and History are not disturbed.
- The Category step is skipped: Grammar has no word lists.
- There is no separate Level step (owner: it looked like the main menu); five level tabs do that job.
- There is no switch and no remembered setting. An old `lg-vocab-all` left in the storage is ignored. A topic opened again starts clean, on the first tab.
- Back goes one step back (from the list to the topics) and from the first step to the main menu.

**Topic step:**
- The Word list button opens it on A1.
- **Five level tabs**, A1 to C1, on the right edge of the notebook page (`vocabLevelTabs()`). The chosen tab is solid in its level color; the others are pale with a hint of theirs.
- A level with no real vocabulary quizzes has a **softly grayed** tab.
- A tab only switches the level, with **no "Go back / Go there" question** (owner: nothing is lost by looking). A locked level asks for the developer password first (see "Locked levels and parts").
- An unfinished level shows "There are no words here yet." with the "Not finished" tag instead of its placeholder topics.
- The topics of a finished level are plain rows with the number of the topic's words on the right (`renderVocabTopics()`, `getTopics()`).
- A gray topic has the "Not finished" tag instead of a number, and still asks "Go back / Go there" as in the main menu.
- The tabs are a `role=tablist` with Up, Down, Home and End.

**The list:**
- Every word of the topic (all question types together), under one **folder tab for each difficulty that has words** (`vocabTabs()`: `role=tablist`, arrow keys, Home and End).
- The first tab is open; the open one is `state.vocab.tab`.
- There is no filter by question type (the owner removed it as not necessary). `vocabularyWords()` still accepts `only = { type, difficulty }`, but no screen passes it.
- A part with no real questions shows "There are no words here yet."

**What is in it:**
- Built when it is shown, from `QUESTION_BANK` and the glossary, by `vocabularyWords(level, category, theme, only)`. Nothing is written by hand or stored, so **a new topic shows up by itself**.
- Real questions only (never lorem ipsum), read as stored. The tested word is found with `questionTargets()`, shared with the words pop-up.
- Words are in alphabetical order. A word appears once, in the easiest difficulty that tests it.
- Each row is `vocabRow()`: the word, then one line for each of its **meanings** (a word type may have several), in stored order: the type in italics in the accent color, a dot, the meaning.
- Nothing is underlined, no `*`, no label: the list shows every meaning of the word, not the one a quiz tests.

**The look** (owner's design from mock-ups):
- Every step sits on a notebook page: six spiral rings above a `.vocab-page` card.
- A ribbon with the level code (`#vocab-ribbon`, in the level color) is shown on the list only. On the topic step the level tabs `#vocab-levels` show the level. `#screen-vocab` carries `data-step` for the CSS.
- The title is "Word list" on the topic step, or the topic's name on the list.
- A small muted line under it (`vocabSub()`): the level code and name on the topic step; "Word list · 55 words" on the list.

**Other:**
- The Main menu, History and Settings buttons work as everywhere. The top bar is the full bar; the menu tree shows Main menu + Word list (see "Menu tree").
- `showScreen('vocab')` sets the level accent from `state.vocab.level` (`vocabAccent()`).
- The language switch changes the screen in place (`refreshVocab()`).
- The meanings stay in English, like the questions. The screen's own texts (`vocabButton`, `vocabWords`, `vocabWordsOne`, `vocabEmpty`) are in both languages.
- A reload returns to the main menu, as everywhere.

### Dictionary
Owner; `js/dictionary.js`, `css/dictionary.css`, `#dict-btn`, `#screen-dictionary`. Chosen from mock-ups: the style "tap to open"; a page since 2026-12-25.

**The button:** a pill with a magnifier, "Dictionary" / "Sözlük", after Word list. It looks pressed on its own page.

**The page:** Back, the title, the search box (with a clear button; it stays at the top while scrolling), the results. Empty box: the last words looked up (`CONFIG.DICTIONARY_RECENT`, saved as "lg-dict-recent").
- The button opens it empty, with "Start typing to search {n} words." and the cursor in the box. Back returns to where it was opened from (`pageOrigin()`).

**Search** (`dictionaryFind()`): the results change with every letter.
- First the words that **start with** the letters, then the words that have them **inside**; each group with its count, in alphabetical order. A word typed completely is first.
- Capital letters don't matter, and a Turkish İ or ı counts as i (`dictionaryKey()`).
- A word typed completely, or the only result, **opens by itself**. A tap opens or closes a row; one row is open at a time.
- `CONFIG.DICTIONARY_PAGE_SIZE` words are shown, then "More".
- Enter only closes the phone keyboard.

**A word** (owner):
- Its row: the word (typed letters marked), its word types, its level tags and the pronunciation button.
- Open: **all its meanings of every level**, one line each (type, meaning).
- A meaning may have an **example sentence** (owner, 2026-12-05; optional field `example` of a glossary sense; not in the Word list or the quiz pop-up): a line under the meaning, a small label in the level color (`dictExample`: "e.g." / "örn.", follows the language setting) and the sentence in muted text. The sentence stays English. Style B of the owner's mock-up.
- Meanings from **different levels**: one tag for each level beside its meanings (the row's tags hide). **One level:** one tag next to the word, none beside the lines.

**What is in it:** every word of the loaded glossaries (`dictionaryWords()`), built when first opened; a new level or meaning shows up by itself. Only meanings written in the glossaries, which are those of tested words. Capital letters (April, TV) come from how the questions write the word.

### Unfinished parts
Owner; `hasRealQuizzes()` and `isInUnfinished()` in `questions.js`, the `unfinished` flag of `renderButtons()` in `navigation.js`, `openUnfinishedConfirm()` in `dialogs.js`.
- A menu button whose part has no real questions yet is **grayed** (`.is-unfinished`: softer colors, no shadow, a small tag "Not finished" / "Henüz bitmedi"). A level button keeps its own level color, only paler. It stays a normal, clickable button.
- A click opens the pop-up "Not finished yet" ("The part you want to go to is not finished yet. Do you still want to go there?"). **Go back** (the main button) stays; **Go there** continues as before. It shows every time (no memory).
- **Only the first button that leads to lorem ipsum is gray:**

| Button | Gray when |
|---|---|
| level | the level has no real quiz at all |
| category | its level has some, but the category has none |
| topic | its category has some, but that topic has none (for example the A2 themes with no questions yet) |

- Inside a gray part nothing is gray and nothing asks.
- A locked level or part shows its lock instead (see "Locked levels and parts").
- The gray follows the data by itself: `hasRealQuizzes(level, category, topic)` is true when `QUESTION_BANK` holds a key below that part. The day a theme's questions are added, its button stops being gray; nothing to edit.
- The category and topic grids are built each time the screen is shown (`showScreen()`), because they depend on the chosen level and category.
- The menu tree and the Back buttons never ask: they only return to screens already visited.

### Reload notice
Owner; `wasReloaded()` and `openReloadNotice()` in `dialogs.js`, called from `init.js`.
- The game does not keep where the player was, so a reload always ends on the main menu.
- When the browser says the page was reloaded (`performance.getEntriesByType('navigation')[0].type === 'reload'`; a first visit, a link or a typed address say something else), a small pop-up opens over the main menu, with one button OK / Tamam (texts `reloadedBody`, `ok`):
  - "Oops, you reloaded the page. When you reload the page, you go back to the main menu."
  - "Hay aksi, sayfayı yeniden yükledin. Sayfayı yeniden yüklediğinde ana menüye dönersin."
- Not shown while the welcome pop-up is due: `init.js` opens the welcome pop-up instead.
- It has **no title**: `openModal()` without `title` hides the title row and names the pop-up by its sentence (`aria-labelledby` points to `#modal-body`).
- Escape and a click outside close it.
- It is opened **before** `initTheme()`, so with Trick or Treat on, the Halloween walker sees an open pop-up and waits for it to close (`startWalker`).
- If the browser can't tell (no navigation record), nothing is shown and nothing breaks.
- **The browser's Back and Forward buttons work:** every screen, pop-up and the menu tree is a step in the browser's history ("BROWSER HISTORY" in the file map; `docs/ROADMAP.md` item 15). Back on the main menu leaves the game.

### Results screen and Next exercise
- The result cards show only the questions that were not fully correct, until the student switches the view pill (`docs/GAME_RESULTS.md`, "History").
- Buttons: Back (to the Difficulty screen), **Next exercise** (primary), Retry (same settings), Main menu (to the level screen).

**The "My playlist" button and page** (teacher mode, step 4; `js/games-list-popup.js`):
- `#games-btn` is a third pill in the top bar (after Dictionary; under it on phones). Both modes use the same button and title, "My playlist" / "Alıştırma listem". It opens a page (`#screen-playlist`; its Back returns to where it was opened from) with a count line ("4 of 20 games") and the list in `state.lists.mine`.
- One row per game: bold topic title; under it "level · question type · difficulty" (level in its color); a round "-" (takes it off, then the notification bar offers **Undo**, which puts the row back in its place); a six-dot handle (drag with a finger or the mouse; the other rows slide, no slide with "reduce motion"; Arrow up/down on the handle moves it one place). Every change is saved at once.
- Teacher mode only: a **share** button beside the title opens **Create code** (owner, 2026-12-25); "+ Create your own game" sits under the rows. Create code (`createCode`, `docs/ROADMAP_TEACHER_MODE.md`, mock-up 9). The box shows the six digits, "Create a new code", "Copy the link" (not on a folder copy) and "Copy the code". A list changed after that turns the code gray with a note; putting the list back makes it fresh again. Errors: no internet / no service address, or busy.
- **Playing from the list** (step 5): each row has a play button (none on a game that cannot be played yet). It opens "Game words", then the quiz (`startFromList()`, which sets `state.pendingList`; `startQuiz()` moves it to `state.fromList`, so a Retry or a menu start is never "from the list").
- The top button: "Play all in order" (starts the first game not finished), after a game "Start next game", when every game is finished "Play all again" (starts from the top and changes no ticks; then "Start next game" goes on with the row after the game just played).
- When a game from the list finishes, the results show "Back to my playlist" and the tick is saved at once (`afterListGame()`; owner, 2026-12-25).
- **Student mode only:** when the page is opened from those results, half a second later the play button and handle fade and a green tick takes the play button's place; then the row glides to the end of the list (0.65 s), dimmed. The count reads "3 of 20 games · 1 finished".
- The next row has an "Up next" tag and a soft tint whenever the list has a tick (owner, 2026-12-09: also after the browser was closed, so a returning student sees where they stopped), and right after a played game. When a move changes which row is next, the new row glows in and the old one fades. With "reduce motion" the row only jumps. Leaving early (Quit, the arrow) ticks nothing.
- Ticks are saved with the student's own list (`lg-games`, `mine.finished`). In Teacher mode the own list never gets ticks (a teacher only tries a game); a removed-and-added game is a new entry without a tick.
- **Student mode** adds two tabs at the top, "My games | Teacher's games" (`listSource()` says which list shows). The teacher tab has the same rows (read-only: play and ticks, no "-" or handle), "Play all in order", a code field with "Open", and "Clear the teacher's list" (gone at once, Undo in the note bar).
- A typed code is looked up first and shown on "Open this list?" (games found, how many cannot be played yet).
- With an old teacher list the screen is "Open the new list?": it says the old list and its ticks are replaced, the own list stays, buttons "Replace it" / "Keep the old one". The same code again changes nothing; a failed lookup shows its reason under the field.
- While a code is looked up (typed or from a link) the page shows a spinner and "Looking for the list…"; a link opens the page at once. With "reduce motion" the ring does not turn.
- **A link** (page address + `#482913`, `js/games-teacher.js`) is read once at start-up, the address is cleaned, and the page opens on the Teacher's games tab at "Open this list?".
  - On a first visit the link waits for the welcome pop-up, and a two-language note comes first (`openWelcomeNotice()`, owner's request 2026-12-10): "You opened a game list link. Please see the welcome page first. The list will open right after it." with the Turkish line under it and one "OK · Tamam" button, because the language is not chosen yet.
  - In Teacher mode (owner's request, 2026-12-10) the link opens a read-only **check view** instead (`gamesCheckView()`): the title "Check this list", the sentence "You are in Teacher mode and you opened a game list link. Here are the games in this list, so you can check them.", the code, the games as rows without play buttons or ticks, and Close.
  - Nothing is opened, saved or replaced. A wrong code shows the error and Close.

**The "+" on a Difficulty card** (teacher mode, step 3):
- Every card that can be played has a round "+" in its top right. It puts exactly that game on **My playlist** (at most `CONFIG.GAMES_LIST_MAX`, 20) and then shows "-" to take it off. The card itself still starts the quiz.
- Each change is saved (`lg-games`) and shown in the notification bar ("Added to your list", "Removed from your list", "Your list is full (20 games)"). The list pop-up and the menu button follow in step 4.

**The add line on the results screen** (teacher mode, step 6; `refreshResultsAdd()` in `js/games-list-ui.js`):
- **Teacher mode only** (a student never sees it): a plain link-style line `#results-add` under the buttons, above "See your history": "+ Add to My playlist", which becomes "− Remove from My playlist" once the game is on the list.
- It adds or removes the game just played, with the same notification as the "+" on the cards ("Your list is full (20 games)" at 20). A game that cannot be played has no line.

**Next exercise** (`getNextExercise()`, `openNextExercise()`, `goToNextExercise()`; button `#results-next`, on every results page, hidden after the very last quiz):
- It opens the **Difficulty screen of the next quiz, with that quiz marked "Next"** (accent outline and a small tag; `state.nextHint`). The student presses it to start.
- Order: the next difficulty (Easy → Very Hard). After Very Hard, the next question type (Multiple Choice, Fill in the Blanks, True or False, Matching) at Easy. After the last type, the next topic (Multiple Choice, Easy).
- After the last topic of a category, a pop-up "End of {level} {category}" tells the situation. The student chooses the next category of the same level (Vocabulary → Grammar), the first category of the next level, or Main menu.
- Placeholder (lorem) quizzes are included, so it can lead to one. **From a finished part into an unfinished one**, the "Not finished yet" pop-up asks first (`goToNextExerciseAsking()` with `isInUnfinished()`).
  - Go back stays on the results screen. This holds for the options of the end-of-category pop-up too.
  - From one unfinished part to another it does not ask again.
- Into a locked level or part it asks for the developer password instead.
- `state.nav` is set to the next quiz, so Back and Quit work from there. `sameDuration` is untouched.
- The mark disappears when another screen is shown; the History screens keep it for the way back.
- The last quiz is C1 Grammar, last topic, Matching, Very Hard.

### Credits
- A footer link on every screen except the quiz screen (results included). Next to it is the **What's new?** button (`docs/ROADMAP.md` item 29, `js/versions.js`), which opens the version list.
- Opens a pop-up listing `CREDITS` in this order (names are not translated), each name with a **tagline** under it (owner's wording; Turkish in `I18N` under `credits.ahmet`, `credits.claude`, `credits.enes`):

| Name | Tagline |
|---|---|
| Ahmet Kaan Sarılarlı | "The creator of Verba" |
| Claude | "Coding and design" |
| Enes Miraç Ateş | "A friend of mine who shared many ideas for the game" |

Below, after a line: **Academic Word List** and its APA reference (`openCredits()`).

- A second button, **About voice** (owner; `aboutVoice` in `I18N`), opens the voice credit pop-up (`openVoiceCredit()` in `js/dialogs.js`): title `voice.title`, paragraphs `voice.p1` to `voice.p3`, and the links of `VOICE_LINKS` in `js/topics.js`. Its left arrow goes back to Credits.
- See "Word audio" in `docs/GAME_LANGUAGE_AND_LOOK.md`, "Theme, sound and confetti".

### Top bar
`#topbar`. Its buttons, hidden on the quiz screen:

| Button | Where, and what it looks like |
|---|---|
| **Main menu** (house) | first, alone at the left (see "Main menu button") |
| **Word list** (pill) | first of the buttons on the right (see "Vocabulary screen") |
| **Dictionary** (pill) | right after Word list; on phones under it (see "Dictionary") |
| **My playlist** (pill) | after Dictionary |
| **Achievements** (trophy) | before History; opens the Achievements page |
| **History** | |
| **Menu tree** (pine-tree icon) | see "Menu tree" |
| **Settings** (gear) | |

- **Every button stays on every screen that has the top bar** (owner: buttons that vanished on their own page made the menu style confusing).
- `markTopbarButton()` in `showScreenRaw()` gives the button of the page you are on `disabled`, `aria-current="page"` and the class `is-current`: a pressed look in `layout.css` (accent outline and tint, full strength, no hover, lift or ripple).
- **The bar looks the same on every screen** (owner). The menu tree is **never** current and always opens.
- **The round buttons stay in one row on every width** (owner; "ONE row" rules in `layout.css`, the ghost in `halloween.css`). Things give way in this order: under 440px the Halloween ghost leaves; under 390px the gaps get smaller; under 360px "Verba" and the pill icons leave; under 600px the round buttons shrink a little if still needed. From 600 to 759px the long bar has its own row. Checked from 280 to 1280px.

**Settings page** (`openSettings()` shows `#screen-settings`):
- A page of its own, not a pop-up (owner: the pop-up was too long and boxed on a phone).
- Three cards under small headings **Language / Look / Play** (texts `settingsGroupLanguage`, `settingsGroupLook`, `settingsGroupPlay`), each setting with a short explanation.
- Language: the English / Türkçe toggle (`docs/GAME_LANGUAGE_AND_LOOK.md`, "Language (English / Turkish)").
- Theme (Auto / Light / Dark; grayed out while Halloween is on).
- **Trick or Treat**, the Halloween theme switch.
- Sound, the same-duration switch, and a **SmartBoard mode** switch (`docs/QUESTION_TYPES.md`, "SmartBoard Fill in the Blanks").
- Its Back button (`closeSettings()`) returns to the screen it was opened from, like History. Its top bar button is pressed, the menu tree shows Main menu and Settings, and the accent is neutral.
- Credits stays in the footer.

### Main menu button
`#home-btn`, `goHome()`.
- A house icon in the upper left corner of the top bar. In the Halloween theme the ghost sits right next to it.
- Shown on the level screen too, as the "current" button that does nothing.
- A tap goes there at once, with no pop-up (owner, 2026-12-25): `goHome()` clears `state.quiz` and shows the level screen.
- `state.nav` is kept, as with the other ways home.

### Pop-ups and keyboard focus
`openModal()`, `closeModal()`, `updateInert()`.
- While a pop-up or the menu tree is open, `#topbar`, `#app` and `#credits-footer` are `inert`, so Tab, Shift+Tab and screen readers cannot reach the page behind it. Otherwise a keyboard user could answer a question behind the "Time out" pop-up and then pay for extra time on an answered question.
- `closeModal()` returns focus to the control that opened the pop-up (`modalState.opener`). `closeTree()` returns it to the tree button.
- **Phone keyboard** (owner): a pop-up with a text field (the locked-level password) moves into the part of the screen the keyboard leaves free (`fitModalToKeyboard()`).
- **Rule (owner): every pop-up, now and in the future, must behave like this.** Build new pop-ups with `openModal()`, which does all of the above by itself. An overlay that cannot use it must call `updateInert()` when it opens and closes, and return focus to its opener.

### Menu tree
`#tree-btn`, `openTree()`, `renderTree()`, `closeTree()`; panel `#tree-overlay` > `.tree-panel`.
- It shows the student's path through the five menu steps (Level, Category, Topic, Question type, Difficulty) as a vertical tree.
- Steps already chosen on the current screen show their value and are clickable: a click opens that step's menu screen so the student can change it. It does not clear `state.nav`, like the Back buttons.
- Steps not chosen yet are dimmed and disabled. The step being chosen is highlighted with "You are here" (on the results screen, the Difficulty step).
- The depth comes from `SCREEN_DEPTH[state.screen]` (`state.screen` is set by `showScreen()`), the values from `breadcrumbParts()`.
- On screens 600px and wider it is a drawer that slides in from the right; on phones a bottom sheet (max 75% of the screen height).
- Closes with Close, Escape, a click on the dim backdrop or a step. Focus returns to the tree button.
- Closing uses a timer (`CONFIG.TREE_CLOSE_MS`), so it also hides with "reduce motion".
- The button and the tree use the level accent, not green (green is only for answers).

**Short trees** (owner; `treeSteps()` in `js/menu-tree.js`):
- The tree opens on every screen with the top bar.
- **The Word list, the Settings page and the History screens all show the same two steps** (owner: "nobody can memorize every different page style"): "Main menu", then the page's own name (Word list / Settings / History, "You are here").
- "Main menu" calls `showScreen('level')`. The page's own name only closes the tree.
- The Back buttons stay as they are. The owner did not want different steps on each page.

### Welcome pop-up on the first visit
`js/welcome.js`; CSS in `css/dialogs.css`, "Welcome pop-up". `init.js` opens it before the reload notice.

Six pages in one pop-up:

| Page | Content |
|---|---|
| 1 | Welcome and Language |
| 2 | Theme as three preview tiles (Auto / Light / Dark; grayed out with the Halloween note while Trick or Treat is on) |
| 3 | SmartBoard mode (the switch and a small working demo) |
| 4 | What you can do: levels, four question types, difficulties and a Word list row with its sound button, each with a small sample |
| 5 | Before you start: what is finished, and where History is kept |
| 6 | Who is playing? A Student / Teacher switch (the same as the Mode row in Settings) and a card that says what the chosen side does (teacher mode: `docs/ROADMAP_TEACHER_MODE.md`) |

- A step counter, a progress bar, a round Back arrow and a wide Next button that says "Let's go" on the last page.
- The Language, Theme, SmartBoard and Mode controls are the real settings, saved at once as in Settings (`setLanguage`, `setTheme`, `setSmartBoard`, `setMode`). The Settings page's texts are set again after every language change.
- **No Skip button, and it cannot be closed** with Escape, a click outside or the browser's Back button (like the Time out pop-up). The only way out is "Let's go".
- **Saved in localStorage:**
  - `lg-welcome-seen` = `1` once "Let's go" is pressed. Then it never shows again.
  - `lg-welcome-page` = the page reached, 0 to 5. The pop-up continues there after a reload or a new visit. Set to 0 at the end.
- A player of an earlier version has neither, so sees it once. (Page 6 was added later: a player who already pressed "Let's go" never sees it, starts in Student mode and finds the switch in Settings.)
- A browser that cannot save (private mode) never shows it (`welcomeStorageWorks()`), because it could not remember.
- While it is open, the reload notice is not shown and the Halloween walker waits, as for any pop-up.
- **No contact line** (the owner will not create an e-mail address for now) and **no button to open it again** (owner).
- Texts: the `welcome*` keys in `I18N` (the Turkish is for the owner's review). The Language, Theme and SmartBoard names and helps are the Settings texts, except the shorter SmartBoard sentence `welcomeSmartBoardHelp`.
- The "A1 and A2 are finished" note is the text `welcomeNoteFinished`, and the solid level codes come from `CONFIG.WELCOME_FINISHED_LEVELS`. Change both when another level is finished.
- Color tokens for firm controls: `--ctrl-fill`, `--ctrl-line`, `--shadow-ctrl` (`css/colors.css`, `css/halloween.css`).

### Locked levels and parts
`js/dev-lock.js`, `CONFIG.LOCKED_LEVELS`, `CONFIG.LOCKED_PARTS`, `CONFIG.DEV_PASSWORD_HASH`.
- A locked level (none now) or part (A1 to B2 Grammar) opens the "Not ready yet" pop-up instead, with "Go back" (the main button) or the developer password.
- The full decision is in `docs/DECISIONS.md`, "Locked levels".

## State

```js
state.nav  = { level, category, topic /* index */, type, difficulty, sameDuration }   // sameDuration is remembered: localStorage "lg-same-duration"
state.lang = 'en'          // language of menus, buttons and pop-ups: 'en' or 'tr'; remembered ("lg-lang")
state.smartBoard = false   // SmartBoard mode (Settings); remembered ("lg-smartboard")
state.lists = { mine: { keys: [] }, teacher: null }   // My playlist and the teacher's list (js/game-lists.js); loaded by initMenus(); saved at every change ("lg-games")
state.mode = 'student'     // who is playing: 'student' or 'teacher' (Settings, welcome page 6); remembered ("lg-mode"); setMode() in js/settings.js; a browser that cannot save stays 'student'
state.screen = 'level'     // the screen being shown (set by showScreen); the menu tree reads it with SCREEN_DEPTH
state.nextHint = null      // { difficulty }: the quiz "Next exercise" marks on the Difficulty screen; cleared on any other screen except History
state.vocab = { step, level, theme, tab }   // the Word list (see "Vocabulary screen"): its own path, never state.nav; step = theme or list; tab = the open difficulty tab (nothing is remembered)
state.quiz = {
  seed,           // this play's question order
  playId,         // the game's identity in the history
  questions, index,
  score,          // running score, never below 0
  graded,         // false for UNGRADED_TYPES
  records[],      // one per question, see below
  timer: { totalMs, remainingMs, intervalId, lastTs, extension, lastTickSecond },
  answered,       // current question is locked (answered / skipped / game over)
  over,           // game over happened
  recorded,       // true once recordPlay() has saved this play in the history
  playAt,         // the time of that saved play
  ui,             // renderer-specific state for the current question
}
record = { status: 'correct'|'partial'|'incorrect'|'skipped'|'unanswered', userAnswer, note, points, penalty, extensionUsed, timedOut }
```

- `partial` = a misspelled Fill answer, or a Matching question with 1–3 correct pairs.
- `note` = `{ key, params }` of a text, turned into a sentence by `noteText()` in the chosen language: `spellingWarning` ("Check your spelling…"), `pairsCorrect` ("2 of 4 pairs are correct.") or `alsoCorrect` ("Also correct: …", given with a correct answer typed in an accepted form).

## Scoring algorithm

- **Multiple Choice, True or False, Fill in the Blanks:** correct `+12.5`, incorrect `−6`, skipped `0`.
- **Fill in the Blanks misspelled** (`docs/QUESTION_TYPES.md`, "Typed Fill in the Blanks"): half points (`+6.25`), **no penalty**, status `partial`.
- **Matching:**
  - A Matching question is worth **100 ÷ the number of questions** in that Matching quiz, so the maximum is still 100. Matching quizzes have a variable length (`docs/QUESTION_METHOD.md`, "Question content method").
  - **Partial points:** each correct pair earns a quarter of the question's points. Example: 2 questions → 50 points each → 12.5 per pair; 2 of 4 pairs right = 25 points (status `partial`).
  - **No penalty:** wrong pairs take no points away (not −6). One mistake usually breaks two pairs at once, and with only 2–4 questions a penalty would swing the score too much.
- **A teacher-made test:** every question is worth 100 ÷ its number of questions (`docs/GAME_RESULTS.md`, "A teacher-made test"). Normal quizzes are unchanged.
- **Time extension:** `−10` in every question type.
- Renderers compute the points and call `submitAnswer(outcome, userAnswer, points, note)`. `choicePoints()` gives +12.5 / −6.
- The score is kept exact (3 × 33.33… = 100). `fmt()` removes float noise and shows at most 2 decimals (6.25, 33.33; in Turkish with a comma, 6,25 and 33,33, display only).
- The running score **never drops below 0** (owner); a penalty at 0 takes nothing.
- Final score = `clamp(score, 0, 100)`: `clampScore()` (the results screen and the saved history).
- `UNGRADED_TYPES` is empty now. A type listed there would give and take no points and show "not graded".

## Timer and time-out algorithm

- The timer is time-based (`performance.now()` deltas every `TIMER_TICK_MS`), so pausing keeps the exact remaining milliseconds.
- Functions: `startTimer(seconds, extension)`, `pauseTimer()`, `resumeTimer()`, `stopTimer()`, `tick()`, `renderTimer()`.
- Duration per question = `getQuestionSeconds()`: `SAME_DURATION_SECONDS` if the switch is ON, else the difficulty's `seconds`.
- The timer stops when the question is answered and is paused while the quit pop-up is open. The time-out and game-over pop-ups open with the timer already stopped.
- When the time reaches 0 (`onTimeUp()`; `tick()` calls it each time):
  1. First time on this question: the **Time out** pop-up, `+10 seconds (−10 points)` or `Skip question`.
     - **Extension** (`useExtension()`): the penalty applies (if graded), and the timer restarts at 10 s in "extension" mode (striped orange bar, "Extra time" label). Only once per question.
     - **Skip** (`skipQuestion()`): the record is `skipped`; go straight to the next question, or to the results if it was the last.
  2. The extension also reaches 0: `gameOver()`, the quiz ends. **Game over** pop-up: `Retry` (same level, category, topic, type, difficulty and switch) or `See results`. The current question is marked `timedOut`; it and all later questions are "Not answered".
- The numbers come from `CONFIG` (`EXTENSION_SECONDS`, `EXTENSION_PENALTY`).
- The texts are in `I18N`, both languages:

| Pop-up | Text keys |
|---|---|
| Time out | `timeOutTitle`; body `timeOutBodyPts` (graded) or `timeOutBody` (not graded); buttons `plusSecondsPts` / `plusSeconds` and `skipQuestion` |
| Game over | `gameOverTitle`, `gameOverBody`, `retry`, `seeResults` |

- Ticks: in `tick()`, `secondsLeft = ceil(remainingMs / 1000)`. When `secondsLeft ≤ TICK_LAST_SECONDS` and it differs from `timer.lastTickSecond`, play `'tick'` once (so 5, 4, 3, 2, 1). `startTimer()` resets `lastTickSecond`, so the extra time ticks too.

## Answer feedback

`submitAnswer(outcome, userAnswer, points, note)` locks the question, stops the timer, updates the score, plays a sound and shows the feedback with the points earned.

| Outcome | Feedback |
|---|---|
| Correct (`.feedback.ok`, green) | "Correct!" + the answer |
| Partial (`.feedback.partial`, level-color tint, soft one-note sound) | Fill: "Almost!" + "Check your spelling: "coffee", not "cofee"." Matching: "Partly correct." + "2 of 4 pairs are correct." Then the correct answer and the explanation |
| Incorrect (`.feedback.bad`, red) | "Incorrect." + the correct answer and the explanation |

- A **correct** Fill answer typed in an accepted form (`accept`; `docs/QUESTION_TYPES.md`, "Typed Fill in the Blanks") shows "Correct!" + `Also correct: "blond".` (the other form) and **no "Answer:" line**, because the note already names the answer (`docs/DECISIONS.md`: say each fact once).
- Results: the summary shows "Misspelled" / "Partly correct" counts when there are any. Partial result cards have a level-color left border (`st-partial`) and a "Note" line.
- The points are in the top right corner of the box. Fill also shows the answer inside its blank (`docs/DESIGN.md`).
- Then a **Next** button (labelled **See results** on the last question). No auto-advance. No voluntary skip: skip exists only in the time-out pop-up.
- **Motion and keys:** `js/quiz-motion.js`, `quizKeyDown()`; see `DECISIONS.md`.
