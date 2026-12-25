# Verba history and results

## History

Owner. `recordPlay()` (`js/history.js`, called by `showResults()`) saves one record in the browser every time a real quiz finishes. The History screens show the records.

### Where it is saved
- `localStorage` key `lg-history`: the text `{ "v": 1, "plays": [ ... ] }`, newest first.
- At most `CONFIG.HISTORY_MAX` (500) plays; the oldest are dropped first.

### What is recorded

| Play | Recorded? |
|---|---|
| A finished, real quiz (`quizIsReal(nav)` in `questions.js`: the bank holds enough questions for this exact quiz) | yes |
| A game over | yes, it is a finished play |
| Retry | yes, as a new play |
| A quiz cut short by a reload, a closed tab or a closed browser | yes, as a **quit play** (see "Quit plays") |
| A quiz quit with the Quit button or the back arrow of the word cards pop-up | no |
| A lorem ipsum quiz, even inside a part that has real quizzes | no |

- A language switch on the results screen never records again (`quiz.recorded`).

### The record
Built by `buildPlayRecord()`.

| Field | Meaning |
|---|---|
| `id` | unique |
| `at` | milliseconds since 1970 |
| `end` | `'finished'`, or `'quit'` for a quit play |
| `level`, `category`, `topic`, `topicName` | the place; `topic` is its position |
| `type`, `difficulty` | the quiz |
| `seconds`, `sameDuration` | seconds per question, and the switch |
| `graded`, `score`, `max` | `score` is clamped, as on the results screen |
| `counts` | `correct`, `partial`, `incorrect`, `skipped`, `unanswered` |
| `total` | number of questions |
| `extensions` | questions that used extra time |
| `over` | game over |
| `missed`, `correct` | two lists of questions, below |

- `missed`: one item for every question that was **not fully correct** (partly correct, incorrect, skipped, not answered, timed out).
- `correct` (owner; optional, older records do not have it): the fully correct questions. So `missed` and `correct` together are the whole play. The History screens can show both; the tips read only `missed`.
- Both lists are in the order the questions were asked, and every item has: `n` (its place in that order), `type`, `status`, `timedOut`, `question`, `userAnswer`, `correctAnswer`, `note` (`{ key, params }`, not a sentence, so it can be shown in either language), `points`, `penalty`, `extensionUsed`, `explanation`.
- The question, answers and explanation are English.
- 500 plays of 8 questions are well inside the browser's storage.
- The SmartBoard setting is **not** stored (owner).

### Saving rules
`loadHistory()`, `saveHistory()`.
- Every save reads the saved list first, so two open tabs do not overwrite each other.
- Storage full: the oldest plays are dropped one by one until the new list fits.
- Storage blocked (a private window): nothing is saved and the game goes on.
- A damaged list is copied to `lg-history-backup` (one slot) and a fresh list starts.
- A list with a **newer** version number is left alone.
- `recordPlay()` never throws: the results screen always shows.

### Limits
- The history belongs to one browser on one device and one web address (the folder and a website have separate histories).
- Clearing the browser's data empties it.
- A quiz cut short is saved as Quit (see "Quit plays").
- The player is told some of this in the "How your history works" panel (below). The rest is only in these notes.

### The History screens
`js/history-screen.js`, `css/history.css`.

**Ways in:** the **History button** in the top bar (between the Word list and the tree) and the quiet link "See your history" on the results screen.

**The "Teacher" tag:** a play started from the student's Teacher's games tab has the optional record field `teacher: true`; its row shows a small accent tag "Teacher" (Turkish "Öğretmen") right after the date. Older records have no field and no tag.

**The filter:** when at least one play has the Teacher tag, a two-button switch "All plays | Teacher" sits above the list (`#history-filter`). "Teacher" shows only those plays and the count follows ("Showing 2 of 2"); the overall result is not affected. The History starts on "All plays" each time it opens.

**The list** (`openHistory()`, `#screen-history`):
- It reads the saved plays (`readHistoryPlays()`; records of the wrong shape are skipped).
- A blocked storage or a list of a newer version shows "The history can't be shown in this browser."
- The first `CONFIG.HISTORY_PAGE_SIZE` (10) rows, newest first. Each is a short card: the theme (with the "Teacher" tag), the score, one line "level · type · difficulty · day", and a thin bar of the results (the one of the results screen, with its words read aloud only). The year, the time and the category are on the play's own page, not on the card.
- "Showing x of y" is a polite live region.
- **More** adds the next 10 below the rows already there (`showMoreHistory()`: nothing is redrawn, the page does not move). It disappears when all are shown, and the keyboard focus then goes to the count line.

**One play** (`openHistoryPlay()`, `#screen-history-detail`):
- A play with saved questions is a button (`.history-row`). That includes a perfect play (a full green bar). An old perfect play with no saved questions is a plain box.
- The detail shows the summary, then cards in the style of the results page, each with a tag (`historyTag()`: Correct, Incorrect, Partly correct / Misspelled, Skipped, Not answered, Time ran out).
- Points are saved but not shown.
- Which cards: see "The view pill".

**Back:**
- From the detail (`backToHistoryList()`): the list is built again with the same number of rows and scrolls to where it was (`historyView.shown`, `historyView.scrollY`).
- From the list (`closeHistory()`): to the screen History was opened from (`historyView.from`). The results screen is built again, because the language may have changed.

**While on these screens:**
- The History button is pressed, the tree shows Main menu and History (`treeSteps()`), and the accent is neutral.
- `showScreen()` keeps `state.nextHint`, so the "Next" mark on the Difficulty screen is still there on the way back.
- A language switch builds the screen again in place (`refreshHistoryScreen()`, called by `setLanguage()`).
- They are not part of the quiz: not in `SCREEN_DEPTH`, and their Back buttons have no `data-back`.
- A reload does not come back here: it goes to the main menu, with the reload notice.

**Decided** (owner):
- Only "clear all": no removal of single plays.
- Every play counts, repeats too.
- Not built: an import, which would merge and skip plays already there.
- Not decided or built: a comment on each play (an idea only). See `docs/ROADMAP.md`.

### The view pill
Owner. `SHOW_ALL_KEY`, `showAllQuestions()`, `updateViewPill()`, `allCorrectCard()`, `toggleViewPill()`, `initViewPills()`, `renderResultsList()` in `js/results.js`; `.view-bar`, `.view-pill` in `css/results.css`.

A pill button above the cards of the results page (`results-view`, `#results-view-pill`) and of one History play (`history-view`, `#history-view-pill`).
- **One remembered choice for both pages:** `localStorage` `lg-show-all`. `'1'` = every question; anything else, or a blocked storage, = only the questions that were not fully correct. Read with `loadPref` every time a page is built.
- The **first view is only the missed questions**, in the order they were asked, each with its play number, so the gaps show where the correct ones were.
- The pill switches to **all questions** in that order, with the correct cards blended in (a green stripe on the results page, a green "Correct" tag in History).
- It is a **plain button, not a toggle** (no `aria-pressed`). Its label says what a tap shows: "Show all questions" / "Tüm soruları göster", then "Show only my mistakes" / "Sadece yanlışlarımı göster".
- Its round **count chip** is how many cards that view has: the total, then the number of missed ones.
- It is updated in place (keyboard focus stays on it), and a tap keeps the page where it is.
- Eye icon (`ICONS.eye`, `ICONS.eyeOff`); quiet in the first view, accent-tinted when all questions are shown.
- **Always shown** (owner), also when no question was fully correct, so the pages look the same.

| Case | What shows |
|---|---|
| First view has no card (a perfect play) | the card "All answers correct" |
| All questions chosen, no right answer | a short line `noRightYet`: No right answers yet. / Henüz doğru cevap yok. (owner's choice) |
| All questions chosen, a play saved without the `correct` list | the note "The questions you got right weren't saved for this play." / "Doğru yaptığın sorular bu oyun için kaydedilmedi." above its missed questions |

- The History heading above the cards is "Questions to review" in the first view and "All questions" ("Tüm sorular") in the other.
- Tests: the play-through section "view pill: which questions the cards show".

### Quit plays
A quiz cut short by a reload, a closed tab or a closed browser (owner; `docs/ROADMAP.md` item 20). `saveQuizRun()`, `clearQuizRun()`, `quizRunKeys()`, `addQuitPlay()`, `recordInterruptedQuiz()`, `buildQuitRecord()` in `js/history.js`; `historyQuitRow()`, `historyPlayAgain()` in `js/history-screen.js`.

**The note while a quiz runs:**
- Every game gets an identity when it starts (`state.quiz.playId`, made in `startQuiz()`).
- When the player presses **Start** on the word cards pop-up and the first question shows, `renderQuestion()` writes a small note to **`localStorage`** under `lg-quiz-run:` + the identity: the quiz's place and settings and the question number. Opening the pop-up alone saves nothing.
- It is updated once per question, with no continuous writing.
- A tab removes **only its own note** (`ownQuizRunKey`), whenever the quiz screen is left (`showScreen()`: finished, Quit, game over). So another open tab never removes it.

**At every start-up** `init.js` calls `recordInterruptedQuiz()`:
- A page that has just started has no game running, so every note it finds is a game that was cut short (a reload, a closed tab or browser, a crash), or a game in another open tab, which cannot be told apart.
- Each valid note (the expected shape, a real quiz by `quizIsReal`) becomes a **quit play**: `end: 'quit'`, the same `id` as the game, `quitIn` = the question it was left at, `at` = the time that question started, `total`, the place and settings. No score, no counts, no missed questions.
- It is put in the list by its time (not always on top), through the same load and save rules as a finished play.
- A damaged note, a note of the wrong shape and a note of a lorem quiz are just removed.
- A note stays when the history cannot be saved; the next start-up tries again.

**The same game never gets two quit plays:**
- A later note of the same game updates its quit play.
- A note of a game already in the history as a finished play is dropped.
- When a game finishes (`recordPlay()`), its record **replaces** a quit play with the same identity. So a mistaken quit, made by another tab while the game was running, corrects itself.

**In History:**
- A quit play is a dimmed card (`.history-row.is-quit`): the theme, the line "Quit · level · type · difficulty", and a round **Play again** button. No date and no question number (they are still saved).
- It is not pressable and has no detail.
- "Quit: n" under the subtitle counts the quit plays in the list.
- A quit on question 1 is recorded too (owner: empty rows are fine).
- **Quit plays are never part of any calculation** (owner).

**Play again** (owner; `historyPlayAgain()`):
- It **always starts the quiz from the first question**: nothing of the cut-short play (answers, score, timer) is kept or resumed.
- It uses the same quiz, with the same-duration setting as it is now.
- Hidden when the quiz or its topic no longer exists.

**Limits:**
- A game whose last answer was given but whose results were never opened is a quit at that question.
- A storage that refuses the note (blocked or full) means nothing is tracked.
- An automatic reload (for example an offline-app update) would also leave a quit play.

Tests: the play-through section "History: a quiz cut short (a reload, a closed tab or browser)".

### "How your history works" panel
Owner; `<div class="history-how" id="history-how">` in `#screen-history`, `css/history.css`. A block under the "More" button with a small title and four notes:

1. "Only your last 500 plays are kept." (`#history-note`; `renderHistoryList()` writes it)
2. "If you leave a quiz without finishing it (you close the tab or the browser, or you reload the page), it is saved as Quit when you open the game again." (approved by the owner, English and Turkish)
3. "Play again starts the quiz from the beginning."
4. "Quit plays are not counted in your overall result." (`overallQuitNote`)

- It is **always visible** (owner: not a line that opens on a press).
- It shows whenever the history can be read, also when it is empty, and is hidden when the storage is blocked.
- Texts 2 to 4 are `data-i18n`.

## Overall result

Owner. One number out of 100 that sums up all the finished plays, plus a comment. The totals and the maths are in `js/overall.js`; the block on the History screen is in `js/history-screen.js`.

### Where the totals are saved
`localStorage` key `lg-stats`:

```
{ "v": 2,
  "byDifficulty": { "easy": { "plays": n, "sum": s, "best": b }, ... },
  "byType": { "mc": n, "fill": n, "tf": n, "match": n },
  "recent": [ { "d": "easy", "p": 85 }, ... ],
  "last": { "at", "level", "category", "topic", "topicName", "type", "d", "p", "newBest" } }
```

| Part | Meaning |
|---|---|
| `byDifficulty` | for each of the four `CONFIG.DIFFICULTIES`: finished plays, the sum of their scores as **percents of the maximum** (`score / max * 100`, kept between 0 and 100), and `best`, the best percent |
| `byType` | finished plays per question type, counts only; a play of an unknown type still counts for its difficulty |
| `recent` | the newest `CONFIG.OVERALL_RECENT_COUNT` (10) finished plays, newest first, as difficulty and percent, for the "Recent plays" view (`overallResult(stats, true)`) |
| `last` | the newest finished play: where, its difficulty `d`, percent `p`, time `at`, and `newBest` |

- `newBest` is true when the play beat the best of its difficulty by **at least 1 point** and that difficulty already had **at least 2 earlier plays**. It is decided when the play is recorded.
- `last` and `recent[0]` describe the same play and must agree.
- The tips use `best`, `byType` and `last`.
- It is a **store of its own**, not worked out from the history list, so **clearing the history, or the 500-play limit, never changes it** (owner).

### What counts
- Only a finished, graded play of a known difficulty (`addToStats()`: `end: 'finished'`, `graded` not false, a finite score and a maximum above 0).
- **Quit plays never count** (owner), and lorem quizzes are not recorded at all.
- A Retry counts as a new play; a language switch on the results screen does not count again.

### The maths
`overallResult(stats)`.
- Every play counts as many times as the **weight** of its difficulty (`CONFIG.DIFFICULTIES[].weight`: Easy 1, Medium 1.25, Hard 1.5, Very Hard 2; owner). The saved totals are per difficulty, so a change of weights needs no change of saved data: `overall = sum(weight x sum) / sum(weight x plays)`.
- Example: Easy 100, Medium 70, Hard 40 gives 66.0. A plain average would give 70 and hide the weak hard result.
- It also returns the average of each difficulty (`null` where there are no plays), and `null` overall when there is nothing to average.
- The values are not rounded; the screen rounds.

### Saving, first time and damaged totals
- `recordPlay()` (`js/history.js`) builds the history record, then calls `recordStats(play)` **first and on its own**, so the totals do not depend on the history being readable or saved, and the other way round.
- `recordStats()` never throws. A blocked storage means nothing is saved. Totals of a **newer version** are left alone (`loadStats()` returns `null`).
- When no totals are saved yet, `loadStats()` builds them **once** from the plays in the history, so existing plays count (owner). Quit plays and records of the wrong shape are skipped.
- Because `recordStats()` runs before the new play is put in the history, that play is not counted twice.
- Totals of the wrong shape, damaged text, or version 1 are copied to `lg-stats-backup` (one slot) and built again from the history. A reset followed by damage would bring the history back in: accepted, very rare.
- **A reset (`resetStats()`) saves empty totals instead of removing the key**, otherwise the next load would build them again from the history.
- The build goes **oldest to newest** (`statsFromPlays()` walks the list backwards; the position in the list decides what is newest, not the date), so `best`, `newBest`, `recent` and `last` come out right.
- **From version 2 on, a change of the format needs a proper upgrade, not a rebuild.** The game is published, and a rebuild would bring plays back after a "Reset calculation".

### The block on the History screen
`renderOverall()`, `overallView()`, `setOverallView()` in `js/history-screen.js`; `#overall` in `#screen-history`; `css/history.css`. A card (`.card.overall`) at the top of the History screen, under the "Quit: n" line.

In order:
1. The muted title "Your overall result".
2. A **switch "All plays" / "Recent plays"** ("Tüm oyunlar" / "Son oyunlar"): the same `.segmented` control as the theme choice in Settings (two buttons, `aria-pressed`, a group labelled by the title).
3. The number out of 100 (`Math.round`, accent color).
4. The comment.
5. The **pills per difficulty** (`.history-pills`: "Easy 82", an en dash where there are no plays).
6. In the Recent view only: "Your last 4 plays." / "Son 4 oyunun." (the real number of plays used, up to 10; for one: "Your last play." / "Son oyunun.").
7. The weights line, built from `CONFIG.DIFFICULTIES`: "Harder quizzes count more: Easy ×1, Medium ×1.25, Hard ×1.5, Very Hard ×2." (Turkish with a decimal comma).
8. While the shown view has fewer than `CONFIG.OVERALL_MIN_PLAYS` (3) plays: "Play a few more quizzes for a fairer picture."

**The switch:**
- "All plays" is shown first. The last choice is saved with `savePref()` under `lg-overall-view` (`'all'` or `'recent'`; anything else means All plays).
- "Recent plays" uses only the last 10 finished plays, with the same weights; the pills follow the switch.
- The totals keep those plays themselves, so "Clear history" does not empty the recent view and "Reset calculation" clears both.

**The comment:**
- Chosen by `overallBand(score)` (`js/overall.js`) from the **rounded** score that is shown, so 39.6, shown as 40, gets the comment of 40.
- Limits: `CONFIG.OVERALL_COMMENT_BANDS` (`[40, 60, 80, 95]`: below 40, 40 to 59, 60 to 79, 80 to 94, 95 and up). Texts `overallComment0` to `overallComment4`, English and Turkish, approved.
- **Hidden while the shown view has fewer than 3 plays** (owner): one or two plays can't say whether to try harder quizzes.

**When it shows:**

| Case | The block |
|---|---|
| Totals can't be read (blocked storage, a newer version) | hidden |
| Brand-new History (nothing counted, nothing in the list) | hidden: the list message already says it |
| Plays in the list but none counted (after "Reset calculation") | only "Finish a quiz and your overall result will show up here." |
| History can't be read, totals can | shown, from its own totals |

- `renderOverall()` is called by `renderHistoryList()` (opening History, Back from a play, a language switch) and by the switch itself.
- It **updates the block in place** (the switch keeps the keyboard focus), and the result area is a polite live region.

Not decided or built: export and import. Approved texts: `docs/DESIGN_STATUS.md`.

### Clear history and Reset calculation
`updateHistoryResets()`, `askHistoryReset()`, `showHistoryAfterReset()`, `askClearHistory()`, `askResetCalculation()` in `js/history-screen.js`; `clearHistory()` in `js/history.js`; `resetStats()` in `js/overall.js`; `#history-resets` in `#screen-history`; `css/history.css`.

Two quiet red text buttons (`.link-btn.history-danger`) at the very bottom of the History screen, under "How your history works". Neither touches the other's data.

| Button | Removes | Leaves alone | Shown when |
|---|---|---|---|
| **Clear history** | `lg-history` and `lg-history-backup`. The list is removed, not saved empty, because `saveHistory([])` writes nothing | the overall result totals | the history can be read and has plays |
| **Reset calculation** | saves empty totals (the recent list too; the key stays) and removes `lg-stats-backup` | the history | the totals can be read and count at least one play |

- The whole row is hidden when both are hidden.
- Each **asks first** in a pop-up with approved texts. **Cancel is the main button** (like the Quit pop-up); Escape or a click outside cancels.
- Both texts say it can't be undone. Clear history says the overall result stays. Reset calculation says the saved plays stay, and that the tips start again (owner).
- Achievements are never touched by either button (owner); they have their own store.
- Afterwards the list, the block and the buttons are built again (`showHistoryAfterReset()`), the page goes to the top, and the keyboard focus goes to the title.

Tests: play-through sections "Overall result: totals, weights, seeding, resets", "Overall result: the numbers for the tips (version 2)", "Overall result: the block on the History screen" and "History: Clear history and Reset calculation".

## Tips

Owner. "Tips for you": a small card on the History screen with at most **two** short, friendly tips, and one tip on the results screen. The rules and sentences are in `js/tips.js`.

### The rules
- **The rules are pure:** `tipsFor({ stats, reviewCount, now, canRetry })` takes the overall totals, the number of plays with questions to review (`countPlaysToReview(plays)`) and the time now. It returns every tip that applies as `{ kind, params, seed }`, best priority first.
- `pickTips()` keeps the first `CONFIG.TIPS_MAX` (2).
- Nothing is stored for the tips: the same totals always give the same tips.
- `seed` is the number of finished plays. The sentence version follows it, so the card changes after each new play and **not** when History is opened again.
- All numbers are in `CONFIG` (`TIPS_*`; see README "Configuration").

### The kinds, in priority order
The numbers are approved by the owner.

| Kind | Shown when | Params |
|---|---|---|
| `newBest` | the last play beat the best of its difficulty (`last.newBest`) and is less than 3 days old | difficulty, whole score |
| `welcomeBack` | the last play was 3 or more days ago | none |
| `retry` | at least 3 earlier plays of the last play's difficulty, and the last play is at least 25 points below their average (itself left out) | the quiz (level, category, topic, topicName, type, difficulty) |
| `review` | at least 3 history plays have questions to review | the number |
| `difficulty` | at least 10 plays, 70% or more in one difficulty that is not Very Hard, and an average of at least 70 in it | from, to (the next harder one) |
| `type` | at least 10 plays and 60% or more in one question type | from, to (the type played least) |
| `trend` | at least 20 plays and the recent score at least 8 points above the all-plays score | none |

### Decisions behind them (owner)
- The trend is **good news only**. It never says the student is doing worse: a student who moves up to harder quizzes would be punished.
- A new best is not shown when it is 3 days old or older; welcome back takes over.
- Retry compares with the same difficulty only.
- The question type tip uses **counts, not scores**: the scores of the types are not comparable (Matching has no penalty, True or False can be guessed).
- **Milestones (the 10th play and so on) are achievements, not tips** (`docs/ROADMAP.md`).
- Dropped: "you quit a lot" (quit plays never count in a calculation), lowest question type, time-outs, skipping, "stuck on a quiz", topic tips (they need fixed topic ids), words you keep missing.

### Reading the tips
- `currentTips(now)` reads the saved totals and history and returns the picked tips (`pickTips(tipsFor(...))`). It reads the storage (it may build the totals from the history), so it is not pure.
- The History card and the test panel of the temporary test buttons both call it, so the panel shows what the card will show.
- **The retry check:** `currentTips()` and `resultsTips()` pass `tipQuizExists` as `canRetry` (default "always"): a real quiz (`quizIsReal`) whose topic still has the same name at the same position, the same guard as Play again. A retry tip for a quiz that is gone is **never picked**, so the next tip takes its place.
- **Empty totals** (after "Reset calculation"): only the review tip can apply (it reads the history), and its seed is the number of plays to review. A brand-new History shows no tip.

### The card on the History screen
`renderTips()`, `tipWithAction()` in `js/history-screen.js`; `#tips`; `css/history.css`. Mock-up approved by the owner.
- A card (`.card.tips`) between the overall result block and the list, titled "Tips for you" / "Sana özel ipuçları".
- Each tip is a row from `tipElement()` (`js/tips.js`): a round icon and one sentence.
- Icons (`TIP_LOOK`, in `ICONS`): trophy (new best), star (trend), smile (welcome back), arrow (difficulty), puzzle piece (question type), refresh arrow (retry), history clock (review).
- Tones: `is-good` green, `is-try` blue, `is-quiet` gray. **Never red.**
- The review tip is a sentence only (owner). The retry tip adds a button "Try this quiz again" (`.history-again.tip-button`) that starts the same quiz like Play again (`historyPlayAgain()`).
- Hidden when no tip applies. Built again whenever the list is (`renderHistoryList()`).

### The tip on the results screen
`renderResultsTip()` in `js/results.js`; `resultsTips()` in `js/tips.js`; `#results-tip`.
- A small card under the score card with **one** tip about the play just finished: a new best, else a retry tip (owner).
- The retry tip has **no button** there: the results screen already has Retry.
- It shows only when the last play of the totals is the one just recorded: `recordPlay()` saves its time in `quiz.playAt`, and `resultsTips(playAt)` compares it with `stats.last.at`. So a quiz that is not recorded (a lorem quiz) never shows a tip of an older play.
- Written again on a language switch and when the results are rebuilt after History.

### The texts
Approved by the owner, who also corrected the Turkish. The draft is the private file `.gitignore/drafts/old/TIPS_TEXTS_DRAFT.md`.
- `js/texts.js`: 3 sentence versions per kind in both languages, keys `tip.<kind>.1` to `tip.<kind>.3` (21 sentences), plus `tipsTitle` and `tipRetryButton` ("Try this quiz again" / "Bu alıştırmayı tekrar dene").
- In `js/tips.js`: `TIP_VERSIONS` (3); `tipKey(tip)` (the version is `seed % 3 + 1`); `tipParams(tip)` (values as words in the language now: difficulty and type names come from the game's own texts); `tipText(tip)` (the finished sentence).
- In Turkish, **a name never gets an ending**: a fixed noun carries it ("Zor seviyede yeni rekor: 87!", "Boşluk Doldurma türünü denemeye ne dersin?").
- Placeholders: `{d}`, `{p}` (new best), `{from}`, `{to}` (difficulty and type), `{n}` (review, 2nd version).

Tests: play-through sections "Tips: the rules", "Tips: the texts" and "Tips: the card and the results tip". "Tips: the texts" checks that:
- every kind has all 3 versions in both languages, with the same placeholders;
- no sentence is left with a hole;
- every `{d}`, `{from}` and `{to}` in Turkish is followed by " seviye" or " tür";
- exact finished sentences in both languages.

### Achievements (roadmap item 16, owner's decisions and approved mock-up 2026-12-10)

- Look (owner, 2026-12-25): one drawing per group (`ACH_ART`); a trophy not yet earned has a dashed, empty icon box; the countable ones (plays, question types, difficulties, levels) show a bar and "3 / 4" (`achGoal`).
- 27 achievements, Steam style: a name and a tagline; seven are hidden and show "?????" until earned. The list and rules are in `js/achievements-data.js`, the texts in `js/texts-achievements.js` (the Turkish is still a first draft for the owner), the pop-up, page and hooks in `js/achievements.js`.
- **Store:** `lg-achievements` (earned dates, play counter, the types, difficulties, levels, topics and days played, the biggest Words you missed list). It has a key of its own: "Clear history" and "Reset calculation" never touch it. The first time the game starts with it, the plays already in the History give their trophies silently (Last Second and Speed Reader need data the History never kept, so they count from now on).
- **What counts:** every finished real quiz (grammar too). A teacher-made test counts only for the play counts, the days and Night Owl. A try-out counts for nothing except Test Pilot (a try-out played to the end). A quiz that ended by game over earns no Comeback, Flawless or Speed Reader.
- **The rules (plays):** First Steps (1 quiz); Warming Up, Regular, Dedicated, Centurion (10, 25, 50, 100 quizzes); Flawless (score 100); No Mercy (100 on Very Hard); Comeback (first three questions wrong or skipped, then finished); Four of a Kind (every type); All Gears (every difficulty); Topic Master (every real quiz of one topic: each type and difficulty); Level Up (two levels).
- **The rules (days and times):** Three in a Row and Week Warrior (3 and 7 days in a row, by the device's local midnight); Skip Day (5 questions skipped); Night Owl (finished between 00:00 and 04:59); Speed Reader (8 questions in under 60 seconds); Last Second (a right answer with under 3 seconds left).
- **The rules (events):** Hello Verba (Word list opened); Word Detective (a Dictionary word opened); Clean Slate (Words you missed emptied after 10 words); Second Chance (a listed word answered right); Test Pilot (see above); Class Is Open (a test code made); Spooky Season (Halloween turned on); Behind the Scenes (credits opened).
- **Pop-up:** bottom right, on the results screen (an achievement earned during a quiz waits for it), never during a quiz. A dark card slides in, a shine crosses the icon, it fades after `CONFIG.ACH_TOAST_MS`. At most `ACH_TOAST_MAX` (2) show; the rest is a button "and n more" that adds the next ones under the cards shown. No keyboard focus, no blocked taps. "Reduce motion": a plain fade.
- **Sound:** the owner's copyright-free `game/sounds/achievement.mp3` (rule 2, with a licence note), played with the pop-up and with each press of "and n more"; not when the game is muted.
- **Color (owner, 2026-12-10):** a trophy keeps the CEFR level it was earned in (`lv` in the store) and its pop-up frame, icon and page row use that level's color (A1 teal, A2 blue ...). Event trophies with no level (Word list, Dictionary, Halloween, credits, test code, Clean Slate) stay neutral; Second Chance and Test Pilot take the level of the quiz.
- **Hidden ones (owner's design A, 2026-12-10):** the card says "Secret achievement unlocked", has a gold frame and icon whatever the level, and slides in as "?????" with a "?" icon; after about a second the icon turns into a trophy and the real name and tagline fade in. "Reduce motion": the real words at once.
- **Page:** the trophy button in the top bar opens it (the earned / total count is on the page); earned ones in color with their date, the others gray with their tagline. The Teacher mode group shows only in Teacher mode, or once earned; the counter counts what is shown.

### Words you missed (roadmap item 22, owner's idea and answers 2026-12-10)
- The game keeps the list itself (`js/focus-words.js`, saved as `lg-focus`, at most `CONFIG.FOCUS_MAX` = 200 words, one list for all levels, newest first). Only a real vocabulary quiz feeds it, in Student and in Teacher mode (not grammar, not teacher-made games, not a try-out).
- **In:** the target word(s) of a question answered wrong, skipped, or the one the time ran out on; in Matching only the words of the wrong pairs. Each row says why: "You answered it wrong", "You skipped it", "Time ran out".
- **Out:** the student removes it (the round "-" on its row), or answers it right in Multiple Choice, Fill in the Blanks or Matching (a right pair in Matching). A right True or False answer does not clear a word (a guess is 50%); a Fill answer with a spelling slip changes nothing.
- **Where:** a yellow sticky note with a target icon, first on the Word list's topic step ("Words you missed", with the count; owner, 2026-12-22) opens a page of its own (`state.vocab.step = 'focus'`): the Word list's rows with the level and the reason, "Clear the list" (asks first). The button's final place is still open ("we will see").
- **No practice quiz:** the owner dropped the idea (2026-12-10). The list only shows and removes words.

### A teacher-made test (roadmap item 10, owner's decisions 2026-12-10)
- It runs as a game of its own kind: `state.nav` = level of the test, category `test` ("Teacher-made"), topic 0 (the test's name), type `mixed` ("Mixed"), difficulty = the teacher's label; `state.testNow` holds the test. `startTest(test)` starts it; there is no menu path to it yet (the paste box and the form come later).
- **Start pop-up instead of "Game words":** the test's name as its title, "Teacher-made", "Made by {teacher}", "{n} questions", "{n} seconds for each question", and Start. The arrow and Back leave to the main menu.
- **Time per question:** the test's `TIME:`, or the seconds of its difficulty when it has none.
- **Points:** every question is worth 100 ÷ its number of questions (3 to 20) and a wrong answer costs the same share of the −6 (`pointsRight()`, `pointsWrong()` in `js/choice.js`), so a perfect test is always 100. Matching keeps its own rule.
- **Code (stage 2):** a test gets a six-digit code like a games list: the share service has a second kind, `test`, whose data is the test's plain text (max 20 000 characters, must start with `TEST:`), so every reader checks it with the same strict parser (`createTestCode()`, `openCode()` in `js/game-lists.js`). The same text gives the same code.
  - A code or a link of a test starts the test (the start pop-up) in either mode.
  - The real service is the Google script `.gitignore/drafts/sheet_service/Code.gs` (deployment status: `docs/ROADMAP.md`).
- **The test maker (stage 3, owner's form, approved on a working mock-up 2026-12-10):** the button "Create your own game" is in the My playlist pop-up, Teacher mode only (`js/test-maker.js`, drafts and the text writer in `js/test-maker-data.js`, texts in `js/texts-maker.js`, css `test-maker.css`).
  - Pages: name of the game + her name + level → type → difficulty + seconds (a number box, 5 to 300; the difficulty's usual time until she types her own) + number of questions (3 to 20) → one page per question → ready → code. Next sits at the bottom of the pop-up, dimmed until the page is full; the last page says Finish. The explanation is never required; an empty one shows no line to students (feedback, results, History).
  - A page is judged by the same parser as a pasted test (`makerProblem` writes the page in the stored format and asks `parseTestText`), plus the two signs the format cannot see: `=` in a left word and `|` in the word bank. A question has at most 4 options.
  - Saved at every change (`lg-maker-draft`). At the next start-up in Teacher mode, or on the entry button, "Continue / Remove that game" asks what to do with an unfinished game. A game with a code is not offered again.
  - **Try it myself first:** plays the game as a student (`state.testTry`; `quizIsReal` is false, so nothing is saved: no History row, no overall result, no quit note). The start pop-up and the results say it is a try-out; the ready pop-up opens over the results page at once (owner, 2026-12-10); "Back to my game" (and the arrows, Quit) return to the ready page.
- **Results:** no "Next exercise" and no "+ Add to My playlist"; the path line reads Level › Teacher-made › name › type › difficulty (the one type of its questions, "Mixed" for a pasted test with several). Quit goes to the main menu.
- **History and overall result:** the play is saved as any play, with the whole test in `p.testData`; the History line shows the teacher's name after the difficulty. The play counts in the overall result by its difficulty label. A quit test has no "Play again" (no test saved with a quit note).

**A Matching answer is a two-column list** (word, meaning), not one long line: on the results, in History and in the quiz feedback (`answerNode()`; owner, 2026-12-25).
