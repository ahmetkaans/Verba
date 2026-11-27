# Verba
I have a dream so close.

A language-learning quiz game in plain files with no build step: the page is [game/index.html](game/index.html) and its look is in [game/css/](game/css/); open the page in a browser. (The questions and word meanings are in [game/data/](game/data/) and all the code in [game/js/](game/js/).) The only external resource is the Inter font from Google Fonts (optional: the system font is used when it can't load).

The game is called **Verba** (owner's decision, 2026-11-19). Texts the owner has not named are still lorem ipsum (mostly questions and the topic names of other levels); the approved screen and pop-up texts are listed in docs/DESIGN_STATUS.md.

The visual design ("clean study app", level colors, dark mode, motion, sound) is documented in [docs/DESIGN.md](docs/DESIGN.md) (components: [docs/DESIGN_COMPONENTS.md](docs/DESIGN_COMPONENTS.md)). Agents must read [AGENTS.md](AGENTS.md) first. What changed and when is listed in [CHANGELOG.md](CHANGELOG.md).

**What is in this folder** (in plain words):

```
Verba/
├── game/             the game itself: open game/index.html to play
│   ├── index.html    the page: only the screens and the list of files to load
│   ├── css/          how it looks (7 files)
│   ├── js/           how it works (one job per file; each starts with a note saying what it gives and needs)
│   └── data/         the questions and the word meanings (one file per theme, one per level)
├── README.md         this page, with the file map for helpers
├── docs/DESIGN.md         how the game looks and sounds
├── docs/DESIGN_COMPONENTS.md  how each button, pop-up and card looks
├── docs/DESIGN_STATUS.md     the design status, the fixed names and approved texts
├── AGENTS.md         the working rules for helpers (a short index)
├── docs/ADDING_QUESTIONS.md  the recipe for writing questions: what to read, the shapes, the steps and checks
├── docs/QUESTION_METHOD.md   the question method for every level: level rule, level settings, step order
├── docs/CHECK_SCRIPT.md      the guide of the question check script
├── docs/GAME_*.md            three docs: screens and play rules; history and results; language, theme and sound
├── docs/QUESTION_*.md        four docs: question types, question bank, content method, review workflow
├── docs/DECISIONS.md         the owner's confirmed decisions
├── docs/ROADMAP.md           what is planned, built or still open
├── docs/             RULES_FULL.md: the full text of the working rules
├── CHANGELOG.md      what changed and when, in plain language
├── LICENSE           the licence: all rights reserved; playing on the official website is allowed (English and Turkish)
└── .gitignore/       private, only on the owner's PC, never uploaded: checks and tools, drafts, word lists,
                      plans, and the old single-file version of the game
```

## Where things are
Sections that left this page keep their headings. A pointer or code comment that still says README means the doc here.

| Section | File |
|---|---|
| Check script | `docs/CHECK_SCRIPT.md` |
| Screen flow, State, Scoring algorithm, Timer and time-out algorithm, Answer feedback | `docs/GAME_SCREENS.md` |
| History, Overall result, Tips | `docs/GAME_RESULTS.md` |
| Language (English / Turkish); Theme, sound and confetti (with Word audio) | `docs/GAME_LANGUAGE_AND_LOOK.md` |
| Question types (typed and SmartBoard Fill, Matching, shuffling) | `docs/QUESTION_TYPES.md` |
| Content (questions): question bank, glossary, word lists, repetition | `docs/QUESTION_BANK.md` |
| Question content method: targets, plans, writing, theme notes | `docs/QUESTION_CONTENT.md` |
| Workflow: draft → review → write; Review checklist; Open questions of the method | `docs/QUESTION_WORKFLOW.md` |
| Confirmed decisions | `docs/DECISIONS.md` |
| Roadmap (with its Open questions and later ideas) | `docs/ROADMAP.md` |
| Design language, components, status | `docs/DESIGN.md`, `docs/DESIGN_COMPONENTS.md`, `docs/DESIGN_STATUS.md` |

## File map

**Read AGENTS.md first; it says what to read for your kind of task.** For a change to the game, read section A of this map, then the rows and sections it points to (print one section with `python -I .gitignore/tools/show_section.py "<heading>"`). For questions, `docs/ADDING_QUESTIONS.md` is enough to start. This map says where things are and what to read for a task, so nobody has to read whole files. **No line numbers are stored here** (they change with every edit).
- **Where the files are (folder split, step 4b):** the page is `game/index.html` (only the screens and the list of files to load), the CSS is in `game/css/`, the questions and word meanings are in `game/data/` (see the Data file table in B) and all the code is in `game/js/` (one or more files per script banner: see the File column of the Banner table in B). In this README, `index.html` means `game/index.html`, and a name of code (a function, a constant, `CONFIG`, `I18N`) is found with a search in `game/js/` (the Banner table says which file). The tools find the files by themselves.
- **Code (`game/js/`): read a window, or a whole small file.** Search for the anchor (any search tool: `grep -n`, the Grep tool), then read about 60 lines around the hit (the Read tool with `offset` and `limit`, or `sed -n`). How to search: a script **banner** as `^ \* NAME` (for example `^ \* TIMER`; the bare word also appears in many other places), a **function** as `^function name(`, a **CSS anchor** as `/\* anchor`, an **id** as `id="name"`, a **JSON key** as the key itself. Search every anchor of your task's row in **one** call (for example `grep -n -E "^ \* (TIMER|TEXTS)"`) and read the routed doc sections in parallel calls.
- **Docs (README.md, docs/*.md): read the whole section the map points to.** Find it with `^## Heading` (for example `^## Screen flow`); it runs to the next `## ` heading.
- **Current line ranges** of every banner and `##` heading: `powershell -ExecutionPolicy Bypass -File .gitignore/tools/check_filemap.ps1 -Lines`. The same script, run without `-Lines`, checks that this map matches the files (see F).
- **Editing files safely (this machine runs Windows PowerShell 5.1).** Change text files with the Edit tool (or Write), **never by pushing text through PowerShell strings or here-strings.** Three things go wrong there: a script saved without a byte-order mark is read in the old Windows code page, so every non-ASCII character (Turkish letters, arrows, dashes, the check mark) comes out garbled; a backtick followed by `n`, `r`, `t` or a space is an escape, so a Markdown code span such as `noRightYet` silently turns into a new line or a carriage return (this broke two README lines on 2026-11-12); and a replacement needs the exact old text, so a table row can be merged with the next one or split. If a script is the only way, keep it ASCII (write special characters as character codes, or as `\u` escapes inside JavaScript strings), and after every scripted edit look at the changed lines with `git diff` and run `check_filemap.ps1`.

**Do not read whole:** the data files; `index.html`, the code files of `game/js/` and the CSS files in `game/css/` may be read whole; the data files in `game/data/` (the theme files of `data/questions/` and the glossary files) are large: search a key, for example `A1|vocabulary|1|mc|easy`, and read around it; `docs/QUESTION_CONTENT.md`, `docs/QUESTION_WORKFLOW.md` and `docs/QUESTION_BANK.md` unless you work on questions; the private word lists in `.gitignore/` (10,000 to 40,000 characters each).
**Always read:** this map. **Before you change something, also read** `docs/DECISIONS.md`, "Confirmed decisions", and the "Change together" row (E) for your task; for a plain question about how things work you may skip those two. **When unsure, read more, not less.**

### A. Start here: the task, then what to read

| Task | Anchors in the code files (or the CSS files) | Docs to read (README / DESIGN) |
|---|---|---|
| Change a visible text, or a Turkish text | `TEXTS`, `LANGUAGE` | `docs/GAME_LANGUAGE_AND_LOOK.md` Language (English / Turkish); DESIGN_STATUS Status |
| Change a number (time, points, thresholds) | `CONFIG` | README Configuration |
| Add or change a setting | `SETTINGS`, `MENU BUTTONS` (`initMenus` loads some saved settings), `TEXTS`, `LANGUAGE`, `THEME`, `SOUND` | `docs/GAME_LANGUAGE_AND_LOOK.md` Theme, sound and confetti ("To add a setting"), Language (English / Turkish); DESIGN_COMPONENTS Components |
| Change a screen, menu, level or navigation | `NAVIGATION / MENUS`, `MENU BUTTONS`, `NEXT EXERCISE`, `MENU TREE`, `HISTORY SCREEN` | `docs/GAME_SCREENS.md` Screen flow; DESIGN Controls placement |
| Change a pop-up | `MODAL` (the engine), `TEXTS` (its texts), and the banner that opens it: `NEXT EXERCISE` (main menu, end of category), `QUIZ FLOW` (words, quit), `TIMER` (time out, game over), `SETTINGS` | `docs/GAME_SCREENS.md` Screen flow; DESIGN_COMPONENTS Components |
| Change a question type, answer checking or scoring | `QUESTIONS`, `RENDERERS`, `QUIZ FLOW`, `CONFIG` (`POINTS_CORRECT`, `POINTS_INCORRECT`, `SPELL_EXACT_MAX_LENGTH`, `SPELL_SHORT_MAX_LENGTH`, `SPELL_MAX_EDITS_SHORT`, `SPELL_MAX_EDITS_LONG`) | `docs/QUESTION_TYPES.md` Question types (with "Typed Fill in the Blanks"); `docs/GAME_SCREENS.md` Scoring algorithm, Answer feedback |
| Change the timer or the time-out | `TIMER`, `TEXTS` (its pop-up texts), `CONFIG` (`EXTENSION_SECONDS`, `EXTENSION_PENALTY`) | `docs/GAME_SCREENS.md` Timer and time-out algorithm |
| Change the results screen | `RESULTS` | `docs/GAME_SCREENS.md` Answer feedback, Screen flow |
| Change what is saved of a finished play (the history) | `HISTORY`, `RESULTS` (where `recordPlay()` is called), `QUESTIONS` (`quizIsReal`), `CONFIG` (`HISTORY_MAX`) | `docs/GAME_RESULTS.md` History |
| Change the overall result (the totals, the weights, the maths) | `OVERALL RESULT`, `HISTORY` (where `recordStats()` is called), `CONFIG` (`DIFFICULTIES[].weight`) | `docs/GAME_RESULTS.md` Overall result, History |
| Change the tips (which tips show, the thresholds) | `TIPS`, `OVERALL RESULT` (`last`, `best`, `byType`), `CONFIG` (`TIPS_*`) | `docs/GAME_RESULTS.md` Tips, Overall result |
| Change the look (colors, spacing, motion) | CSS anchors (B), in `game/css/` | DESIGN or DESIGN_COMPONENTS (the matching sections) |
| Write or review questions or glossary meanings (a change task: also read `docs/DECISIONS.md` and row E; **start with `docs/ADDING_QUESTIONS.md`**, it lists the few sections to read) | the theme files of `game/data/questions/` and the level file of `game/data/glossary/` (search keys), the check script (its commands: `--draft`, `--worksheet`; `docs/CHECK_SCRIPT.md`, "Commands"), and the private files `.gitignore/plans/questions/PLAN_<LEVEL>_<CATEGORY>.md` (the theme's approved plan) and `.gitignore/words/ORG_<LEVEL>_WORDS.md` (only that theme's lines) | `docs/QUESTION_BANK.md`, `docs/QUESTION_CONTENT.md` and `docs/QUESTION_WORKFLOW.md` ("Workflow: draft → review → write", "Review checklist"; AGENTS.md rule 9) |
| Add a vocabulary theme | `TOPICS AND DATA`, a new file in `game/data/questions/` with its script tag in the page | `docs/QUESTION_BANK.md`; `docs/QUESTION_CONTENT.md`, "Next theme, step by step" |
| Plan something new, or check what is decided or still open | none | `docs/ROADMAP.md` (with its "Open questions"), `docs/QUESTION_WORKFLOW.md` ("Open questions"), `docs/DECISIONS.md`; AGENTS.md rule 4 |
| Commit | none | AGENTS.md rule 7, README Changelog, CHANGELOG.md |

### B. The page, the css, data and code files, in file order

The `<head>` script applies the saved theme before the first paint, and the page links the seven CSS files of `game/css/` (colors, layout, quiz, results, history, dialogs, halloween). The `<body>` holds the screens. Then come the script tags of the data files (`game/data/`, see the Data file table) and of the code files (`game/js/`, in load order, see the Banner table).

**Script banners** (each is the first uppercase words of a `/* ===` comment; a function belongs to the nearest banner above it). All sections are in `game/js/` (in load order; each file starts with a header that lists what it provides and what it needs, and the map check fails when a header is wrong). The RENDERERS section is cut by function over three files, `choice.js` (starts with the banner), `fill.js` and `match.js`. The last column is the file (the first one listed holds the banner):

| Banner | Holds | Functions | Constants | File |
|---|---|---|---|---|
| `CONFIG` | every tunable number, level groups, categories, types, difficulties | - | CONFIG | `js/config.js` |
| `TEXTS` | the English and Turkish texts and the text function | t, typeName | LANGS, LANG_NAMES, I18N | `js/texts.js` |
| `TOPICS AND DATA` | topic names, credits, the two lists the data files fill, lorem words, icons | getTopics | DEFAULT_TOPICS, TOPICS_BY_SECTION, CREDITS, VOICE_LINKS, QUESTION_BANK, GLOSSARY, LOREM_WORDS, ICONS | `js/topics.js` |
| `STATE` | the state object | - | state | `js/core.js` |
| `HELPERS` | element builder, number format, storage, seeded random | el, fmt, englishText, questionNodes, questionSpan, noteText, clampScore, findById, loadPref, savePref, prefersReducedMotion, hashString, mulberry32, makeLorem | - | `js/core.js` |
| `LANGUAGE` | saved language, static texts, switching language | initLanguage, applyStaticTexts, setLanguage | - | `js/language.js` |
| `THEME` | Auto, Light, Dark; Trick or Treat (the Halloween theme) | setTheme, initTheme, setHalloween | THEMES, currentTheme, halloweenOn | `js/theme.js` |
| `SOUND` | Web Audio sounds and mute | getAudio, playNote, playSound, setMuted, initSound | sound, SOUNDS | `js/sound.js` |
| `WORD AUDIO` | the pronunciation button after a word (Word list and words pop-up): the file name and address of a word's recording, one sound at a time, the "No audio yet" note | wordAudioFile, wordAudioUrl, probeWordAudio, stopWordAudio, wordAudioEnded, wordAudioButton | audioHas, audioMissing, audioProbes, audioNow | `js/word-audio.js` |
| `CONFETTI` | results confetti | launchConfetti, stopConfetti | confetti | `js/confetti.js` |
| `HALLOWEEN WALKER` | Trick or Treat: the hooded figure with a lantern that walks across the bottom once, drags a skeleton, and sinks into the ground when a quiz starts | walkerSmooth, walkerKeys, walkerRotate, walkerEase, walkerOut, walkerMarkup, planWalker, walkerPosition, renderWalker, tickWalker, beginWalker, finishWalker, startWalker, walkerModalClosed, stopWalker, sinkWalker | WALKER_HEIGHT, WALKER_GROUND, WALKER_SCALE, WALKER_FIGURE_MIDDLE, WALKER_X0, WALKER_RAMP, WALKER_TAU, walker | `js/halloween-walker.js` |
| `QUESTIONS` | quiz key, which parts have real questions, getting and shuffling questions, lorem questions, Fill checking | quizKey, hasRealQuizzes, isInUnfinished, quizIsReal, getQuestions, generateLoremQuestions, prepareQuiz, orderQuestions, balancedPositions, runTooLong, mcPositions, editDistance, normalizeAnswer, fillAnswers, alsoCorrectForms, judgeFill, tfLabels, questionText, correctAnswerText | - | `js/questions.js` |
| `NAVIGATION / MENUS` | screens, path line, button builder, difficulty, same duration | breadcrumbParts, refreshBreadcrumb, markTopbarButton, showScreen, showScreenRaw, renderButtons, getQuestionSeconds, setSameDuration, renderDifficultyButtons | SCREEN_DEPTH | `js/navigation.js` |
| `NEXT EXERCISE` | order of the next quiz (asks first before an unfinished part), main menu pop-up, end-of-category pop-up | getNextExercise, levelCategoryLabel, openHomeConfirm, goHome, goToNextExercise, goToNextExerciseAsking, openNextExercise | - | `js/next-exercise.js` |
| `MENU BUTTONS` | topic, level, category and type buttons (with the gray "not finished" ones; the level buttons in their groups are a function the Vocabulary screen uses too); menu start-up | renderTopicButtons, renderCategoryButtons, renderTypeButtons, renderLevelGroups, renderMenus, initMenus | - | `js/menu-buttons.js` |
| `MODAL` | pop-up engine, inert page behind it, the "not finished yet" question, the reload notice, Credits | updateInert, openModal, closeModal, openUnfinishedConfirm, wasReloaded, openReloadNotice, openCredits, openVoiceCredit | modalState | `js/dialogs.js` |
| `SETTINGS` | the Settings page (a page of its own since 2026-11-21, before that a pop-up) and the Language toggle | refreshSettings, setSmartBoard, settingText, settingSwitch, languageToggle, translateSettings, initSettings, openSettings, closeSettings | settingsUi, settingsFrom | `js/settings.js` |
| `VERSIONS` | the version list in very plain words for players (newest first, each with a number, a date, a tagline and a list, in English and Turkish) and the "What's new?" pop-up opened by the button next to Credits (owner's request and mock-up, 2026-11-24; Roadmap item 29) | versionDate, versionNode, openWhatsNew, initWhatsNew | VERSIONS, WHATS_NEW_MONTHS | `js/versions.js` |
| `DEV LOCK` | the locked levels (owner's request and mock-up, 2026-11-24): A2, B1, B2 and C1 ask for a developer password until the tab is closed, and so does the A1 Grammar part (`CONFIG.LOCKED_PARTS`, 2026-11-25); the "Not ready yet" pop-up; a curtain, not security | cyrb53, devHash, devUnlocked, isLevelLocked, isPartLocked, openLockedLevel | DEV_LOCK_KEY, devUnlockedInMemory | `js/dev-lock.js` |
| `WELCOME` | the welcome pop-up (owner's idea 2026-11-23, mock-ups and decisions 2026-11-24): five pages in one pop-up on the first visit (Welcome and Language; Theme as preview tiles; SmartBoard mode with a small demo; What you can do; Before you start), a step counter, a progress bar, a round Back arrow and a wide Next / "Let's go" button; it can only be closed by "Let's go" and remembers the page reached | welcomeStorageWorks, welcomeNeeded, wel, welcomeIcon, welcomeLanguagePage, welcomeThemePage, welcomeSmartBoardPage, welcomeLevelChips, welcomeTourPage, welcomeGoodPage, welcomeGoToPage, renderWelcome, openWelcome, refreshWelcome, finishWelcome | WELCOME, WELCOME_PAGES, WELCOME_SEEN_KEY, WELCOME_PAGE_KEY, WELCOME_BUILDERS | `js/welcome.js` |
| `MENU TREE` | menu tree panel (full path on the quiz screens, Main menu + the page on the Word list, Settings and History); also initModal (the pop-up's listeners) | treeSteps, renderTree, openTree, closeTree, initTree, initModal | TREE_STEPS, treeCloseTimer | `js/menu-tree.js` |
| `GRAMMAR POPUP` | the pop-up before a grammar quiz: Use, Form, Examples, Watch out | grammarEntry, loremGrammar, markedNodes, grammarBody, openGrammarPopup | - | `js/grammar-popup.js` |
| `QUIZ FLOW` | start a quiz, word pre-view pop-up, one question, answer, quit | startQuiz, questionTargets, quizTargetWords, glossarySenses, testedSenseIndex, wordRow, openWordPreview, currentQuestion, currentRecord, renderQuestion, updateScoreDisplay, submitAnswer, goNext, skipQuestion, requestQuit | - | `js/quiz-flow.js` |
| `TIMER` | timer, time-out pop-up, extra time, game over | startTimer, resumeTimer, pauseTimer, stopTimer, tick, renderTimer, onTimeUp, useExtension, gameOver | - | `js/timer.js` |
| `RENDERERS` | one renderer per question type | renderChoiceButtons, choicePoints, submitChoice, renderMC, renderTF, fillBefore, fillAfter, renderFill, keepBlankAboveKeyboard, renderFillTap, renderMatch | RENDERERS | `js/choice.js`, `js/fill.js`, `js/match.js` |
| `HISTORY` | the history of finished plays: one record per finished real quiz, saved in the browser (recording; the History screens are in `HISTORY SCREEN`) | newPlayId, buildPlayRecord, loadHistory, saveHistory, clearHistory, recordPlay, saveQuizRun, clearQuizRun, buildQuitRecord, quizRunKeys, addQuitPlay, recordInterruptedQuiz | HISTORY_KEY, HISTORY_BACKUP_KEY, HISTORY_VERSION, QUIZ_RUN_KEY, ownQuizRunKey | `js/history.js` |
| `OVERALL RESULT` | the overall result: running totals of the finished plays per difficulty, saved in the browser, and the weighted maths | emptyStats, cleanLast, cleanStats, addToStats, statsFromPlays, saveStats, loadStats, recordStats, resetStats, overallBand, overallResult | STATS_KEY, STATS_BACKUP_KEY, STATS_VERSION, isPercent | `js/overall.js` |
| `TIPS` | the rules of the tips ("Tips for you"): which tips fit the totals, in priority order (pure: numbers in, tips out), the sentence of a tip and one tip on the screen (the card is in `HISTORY SCREEN`) | daysSince, countPlaysToReview, tipNewBest, tipWelcomeBack, tipRetry, tipReview, tipDifficulty, tipType, tipTrend, tipsFor, pickTips, currentTips, tipQuizExists, resultsTips, tipElement, tipKey, tipParams, tipText | TIP_KINDS, DAY_MS, TIP_RULES, TIP_VERSIONS, RESULTS_TIP_KINDS, TIP_LOOK | `js/tips.js` |
| `RESULTS` | the results screen, and the view pill (which questions the cards show) shared with the History detail page | statusLabel, renderResultsContent, renderResultsList, renderResultsTip, showAllQuestions, updateViewPill, allCorrectCard, toggleViewPill, initViewPills, showResults | SHOW_ALL_KEY | `js/results.js` |
| `HISTORY SCREEN` | the History screens: the list of plays with More, one play in detail, the top bar and results buttons that open them | isPlayRecord, readHistoryPlays, historyDate, historyPath, historyMeta, historyCounts, historyScore, historyTag, historyRow, historyQuitRow, historyPlayAgain, appendHistoryRows, updateHistoryQuitCount, updateHistoryFooter, renderHistoryList, renderHistoryDetail, overallView, renderOverall, setOverallView, tipWithAction, renderTips, updateHistoryResets, askHistoryReset, showHistoryAfterReset, askClearHistory, askResetCalculation, refreshHistoryScreen, openHistory, closeHistory, openHistoryPlay, backToHistoryList, showMoreHistory, initHistory | HISTORY_SCREENS, OVERALL_VIEW_KEY, historyView | `js/history-screen.js` |
| `VOCAB LIST` | the Vocabulary lists (Roadmap item 17, decided 2026-11-16): the words that a topic, or one quiz, tests with their meanings, built from the real questions and the glossary when asked (nothing stored, no lorem; a new topic shows up by itself) | vocabularyWords | - | `js/vocab-list.js` |
| `VOCABULARY SCREEN` | the Word list screen (opened by the button in the top bar): one screen with two steps (topic, the list) on a notebook page (spiral rings, five level tabs on the right edge, a ribbon with the level code on the list, topic rows, difficulty tabs), its own state `state.vocab`, its own level accent | vocabAccent, vocabCount, vocabSub, vocabRow, vocabTabs, selectVocabTab, renderVocabList, vocabLevelTabs, selectVocabLevel, renderVocabTopics, renderVocab, openVocab, vocabBack, refreshVocab, initVocab | - | `js/vocab-list.js` |
| `UI EFFECTS` | small effects for mouse users (owner's choice from mock-ups, 2026-11-21, "lift + ripple"): one click listener spreads a soft circle from the click point of a button; the lift (a button rises 3px with a deeper shadow under the pointer) is css, `layout.css` "Buttons on a computer"; nothing on touch screens, with "reduce motion", for keyboard clicks or disabled buttons | initButtonRipple | RIPPLE_TARGETS | `js/ui-effects.js` |
| `BROWSER HISTORY` | the browser's Back and Forward buttons (Roadmap item 15, built 2026-11-21): every screen, pop-up and the menu tree is a step in the browser's history (`history.pushState`, the same web address), one `popstate` handler shows the view of a step; `showScreen()` ends with `bhNavigate()`, `openModal` / `openTree` and `closeModal` / `closeTree` call `bhOverlayOpened` / `bhOverlayClosed` | bhView, bhSame, bhFail, bhPush, bhReplace, bhGo, bhBack, bhDo, bhFlush, bhNavigate, bhNavNow, bhOverlayOpened, bhOverlayClosed, bhCloseOverlayByBack, bhShow, bhApply, bhPop, initBrowserHistory | BH | `js/browser-history.js` |
| `DEMO DATA` | **HIDDEN, KEEP** (owner, 2026-11-19: do not delete before publishing): the owner's test helper: a small box with buttons that fill the History with fake plays (random ones or a scenario for each tip), add one play, age the newest play and show the tips and numbers as text; **not shown on load any more, the code stays and `initDemoData()` shows the box** (README Testing, "Hidden test buttons") | demoWrongAnswer, makeDemoPlay, rebuildDemoStats, addDemoPlays, backupRealData, restoreRealData, demoRecord, buildScenario, addManualPlay, setNewestPlayDaysAgo, describeTips, removeDemoData, initDemoData | DEMO_PLAY_COUNT, DEMO_DAYS, DEMO_BACKUP_KEY, DEMO_HOUR, DEMO_DAY, DEMO_SCENARIOS, DEMO_BUTTON_STYLE, DEMO_FIELD_STYLE, demoPick, demoRepeat, demoTypeAt | `js/demo-data.js` |
| `INIT` | start-up order | - | - | `js/init.js` |

**HTML ids** (screens and big blocks):

| Id | What it is |
|---|---|
| `topbar` | top bar: Main menu, menu tree and Settings buttons |
| `screen-level` | level screen (root) |
| `screen-category` | Vocabulary / Grammar screen |
| `screen-topic` | topic screen |
| `screen-type` | question type screen |
| `screen-difficulty` | difficulty screen and the same-duration switch |
| `screen-quiz` | the quiz (header, timer bar, question, feedback, Next) |
| `screen-results` | results (score, counts, buttons, the view pill, the cards of the questions) |
| `results-view` | the bar with the view pill (`results-view-pill`) above the cards of the results screen; `results-view-note` is the short line under it (No right answers yet., shown only with all questions chosen on a play with no right answer) |
| `results-tip` | the one tip about the play just finished, under the score card of the results screen (a new best, or a retry sentence) |
| `screen-history` | History: the list of finished plays, newest first, with the More button |
| `overall` | the overall result block at the top of the History screen (title, All plays / Recent plays switch, number, comment, pills) |
| `history-review-title` | the heading above the cards of one History play ("Questions to review", or "All questions" when the pill shows all); `history-view` is the bar with the view pill (`history-view-pill`), `history-view-note` the note for an older play without saved correct questions | on the History screen (at most 2 tips: a round icon, one sentence, a link or a button) |
| `history-resets` | the two quiet buttons at the bottom of the History screen (Clear history, Reset calculation) |
| `screen-history-detail` | one play of the history: summary and the questions to review |
| `screen-settings` | the Settings page (owner's mock-up B, 2026-11-21): the back button `settings-back`, the title `settings-title` and `settings-body`, which `js/settings.js` fills with three cards (Language; Look; Play) |
| `screen-vocab` | the Word list screen: the notebook page (the ribbon `vocab-ribbon`, the title `vocab-title`, the small line `vocab-sub`), the step buttons and topic rows (`vocab-buttons`), the list with its difficulty tabs and words (`vocab-list`); opened by the Word list button `vocab-btn` on the level screen |
| `walker` | the strip along the bottom where the Halloween walker is drawn (empty and hidden except during its one pass) |
| `credits-footer` | footer with the Credits link and, next to it, the "What's new?" button `whatsnew-btn` (with a dot between them) |
| `tree-overlay` | menu tree panel |
| `modal-overlay` | the one pop-up used by every dialog |

**Data files** (`game/data/`; the page loads them with script tags, in this order, before the code files; the checks read them by file name):

| Data file | Holds |
|---|---|
| `data/start.js` | creates the three empty lists the data files fill (`GAME_DATA.questions`, `GAME_DATA.glossary`, `GAME_DATA.grammar`) |
| `data/questions/a1-vocabulary-00-greetings-and-feelings.js` | A1 Vocabulary, theme 0: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-01-numbers-and-amounts.js` | A1 Vocabulary, theme 1: 16 quizzes |
| `data/questions/a1-vocabulary-02-people-and-family.js` | A1 Vocabulary, theme 2: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-03-school-and-classroom.js` | A1 Vocabulary, theme 3: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-04-time-and-dates.js` | A1 Vocabulary, theme 4: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-05-home-and-daily-routine.js` | A1 Vocabulary, theme 5: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-06-food-and-drink.js` | A1 Vocabulary, theme 6: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-07-clothes-and-colors.js` | A1 Vocabulary, theme 7: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-08-town-and-shopping.js` | A1 Vocabulary, theme 8: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-09-free-time-and-sports.js` | A1 Vocabulary, theme 9: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-10-body-and-health.js` | A1 Vocabulary, theme 10: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-11-nature-and-animals.js` | A1 Vocabulary, theme 11: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-12-travel-and-the-world.js` | A1 Vocabulary, theme 12: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-13-jobs-and-technology.js` | A1 Vocabulary, theme 13: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a1-vocabulary-14-learning-and-ideas.js` | A1 Vocabulary, theme 14: 16 quizzes (4 types x 4 difficulties) |
| `data/questions/a2-vocabulary-02-home-and-household.js` | A2 Vocabulary, theme 2 (Home and Household): 16 quizzes (4 types x 4 difficulties), 104 questions |
| `data/questions/a2-vocabulary-03-food-and-cooking.js` | A2 Vocabulary, theme 3 (Food and Cooking): 16 quizzes (4 types x 4 difficulties), 104 questions |
| `data/questions/a2-vocabulary-04-shopping-and-money.js` | A2 Vocabulary, theme 4 (Shopping and Money): 16 quizzes (4 types x 4 difficulties), 104 questions. Its two Very Hard Fill rows *quality* and *quantity* have a bank of 3, not 4 (owner accepted, 2026-11-25) |
| `data/questions/a2-vocabulary-05-clothes-and-appearance.js` | A2 Vocabulary, theme 5 (Clothes and Appearance): 16 quizzes (4 types x 4 difficulties), 104 questions |
| `data/questions/a2-vocabulary-06-health-and-body.js` | A2 Vocabulary, theme 6 (Health and Body): 16 quizzes (4 types x 4 difficulties), 104 questions; 43 glossary entries in `data/glossary/a2.js` |
| `data/questions/a2-vocabulary-07-school-and-learning.js` | A2 Vocabulary, theme 7 (School and Learning): 16 quizzes (4 types x 4 difficulties), 111 questions; 63 glossary entries in `data/glossary/a2.js` |
| `data/questions/a2-vocabulary-08-work-and-careers.js` | A2 Vocabulary, theme 8 (Work and Careers): 16 quizzes (4 types x 4 difficulties), 108 questions; 52 glossary entries in `data/glossary/a2.js` |
| `data/glossary/a1.js` | the word meanings of level A1 (shown in the "Words in this game" pop-up); search a word |
| `data/glossary/a2.js` | the word meanings of level A2 (*comfortable* has two meanings tagged by theme); same shape as `a1.js`, key `"A2"` |
| `data/grammar/a1.js` | the grammar pop-ups of level A1, key `"A1\|grammar\|<topic index>"`; empty until a text is approved |

**CSS anchors** (each is the start of a `/* ... */` comment in one of the seven files of `game/css/`; the look itself is described in docs/DESIGN.md and docs/DESIGN_COMPONENTS.md):

| CSS anchor | File | Covers |
|---|---|---|
| `Design language` | `colors.css` | color tokens, light and dark values |
| `The level accent` | `colors.css` | accent colors per level |
| `Top bar` | `layout.css` | top bar and icon buttons |
| `Buttons` | `layout.css` | normal and primary buttons |
| `Menu grids` | `layout.css` | level, category, topic, type and difficulty buttons |
| `Unfinished buttons` | `layout.css` | the grayed "not finished" buttons and their small tag |
| `The quiz suggested` | `layout.css` | the "Next" mark on the difficulty screen |
| `Switch` | `layout.css` | switch rows |
| `Vocabulary lists` | `layout.css` | the Word list button in the top bar and the Word list screen (notebook page with spiral rings and ribbon, topic rows, difficulty tabs, word rows) and the pronunciation button `.audio-btn` with its note (also used in the words pop-up) |
| `Halloween theme` | `halloween.css` | the Trick or Treat tokens: AMOLED black, one orange, light text |
| `Halloween screens` | `halloween.css` | orange outlines (2px, `--line`) on cards, buttons, pop-ups and top bar buttons; dashed amber for unfinished buttons |
| `The ghost` | `halloween.css` | the ghost in the top bar's left corner (Halloween only) |
| `Halloween walker` | `halloween.css` | the strip behind the page where the walker is drawn (fixed, never tappable) |
| `Quiz header` | `quiz.css` | progress, score, timer bar |
| `Fill in the blanks` | `quiz.css` | word bank, instructions |
| `Typed blank` | `quiz.css` | the typed blank |
| `SmartBoard mode` | `quiz.css` | tappable bank words and blank |
| `Matching` | `quiz.css` | two-column matching |
| `Results` | `results.css` | results hero and cards |
| `History` | `history.css` | the top bar History button, the overall result block, the list of plays, one play in detail, the quiet link on the results screen |
| `Footer / credits` | `results.css` | footer link |
| `Modal` | `dialogs.css` | pop-up |
| `Settings page` | `dialogs.css` | Settings cards, headings, rows, segmented control |
| `Language toggle` | `dialogs.css` | the sliding English / Türkçe pill |
| `Welcome pop-up` | `dialogs.css` | the welcome pop-up: step counter, progress bar, theme tiles, SmartBoard demo, tour samples, notes, round Back and wide Next buttons (uses the firm-control tokens `--ctrl-fill`, `--ctrl-line`, `--shadow-ctrl`) |
| `Menu tree` | `dialogs.css` | menu tree drawer and sheet |

### C. Docs: which section when

| README section | Read when |
|---|---|
| `Where things are` | a pointer or code comment names a section that is not in this page |
| `File map` | always, first |
| `How to play` | the player-facing instructions change |
| `Configuration` | any number in CONFIG, and the topic lists |
| `Testing` | before handing over |
| `Changelog` | when committing |

| Doc section | File | Read when |
|---|---|---|
| `Status` | `docs/DESIGN_STATUS.md` | any visible text, fixed names, approved texts, Turkish names |
| `Style: "clean study app"` | `docs/DESIGN.md` | layout and general look |
| `Level colors` | `docs/DESIGN.md` | level colors |
| `Other colors` | `docs/DESIGN.md` | answer, timer and surface colors |
| `Light and dark mode` | `docs/DESIGN.md` | theme work |
| `Typography` | `docs/DESIGN.md` | fonts |
| `Motion` | `docs/DESIGN.md` | animations |
| `Sound` | `docs/DESIGN.md` | sounds |
| `Controls placement` | `docs/DESIGN.md` | top bar, Back button, footer |
| `Components` | `docs/DESIGN_COMPONENTS.md` | any button, switch, pop-up, toggle or card |
| `Open design work` | `docs/DESIGN.md` | planning design |
| `Screen flow` | `docs/GAME_SCREENS.md` | any screen, pop-up, menu, tree or navigation change |
| `State` | `docs/GAME_SCREENS.md` | the state or a quiz record changes |
| `Scoring algorithm` | `docs/GAME_SCREENS.md` | points, penalties, score limits |
| `Timer and time-out algorithm` | `docs/GAME_SCREENS.md` | timer, extra time, game over |
| `Language (English / Turkish)` | `docs/GAME_LANGUAGE_AND_LOOK.md` | any text, the language switch, Turkish wording |
| `Theme, sound and confetti` | `docs/GAME_LANGUAGE_AND_LOOK.md` | Settings internals, theme, sound, saved settings, confetti |
| `Answer feedback` | `docs/GAME_SCREENS.md` | feedback box, partly correct answers, result cards |
| `History` | `docs/GAME_RESULTS.md` | the saved plays: record format, saving rules, limits, what is recorded and what is not |
| `Overall result` | `docs/GAME_RESULTS.md` | the overall result: the totals per difficulty, the weights, the maths, saving rules, what counts, what is decided and what is still to build |
| `Tips` | `docs/GAME_RESULTS.md` | the tips ("Tips for you"): the kinds, the thresholds, the priority, what is decided and what is still to build |
| `Question types` | `docs/QUESTION_TYPES.md` | stored question shapes, typed and SmartBoard Fill, Matching, shuffling |
| `Content (questions)` | `docs/QUESTION_BANK.md` | question bank, glossary, A1 word lists, organized word files |
| `Question content method` | `docs/QUESTION_CONTENT.md` | planning and writing questions |
| `Workflow: draft → review → write (AGENTS.md rule 9)` | `docs/QUESTION_WORKFLOW.md` | drafting, reviewing and writing |
| `Review checklist` | `docs/QUESTION_WORKFLOW.md` | reviewing questions |
| `Open questions (ask the owner; do not decide)` | `docs/QUESTION_WORKFLOW.md` | what the method leaves open |
| `Code changes for real questions: done` | `docs/QUESTION_WORKFLOW.md` | what the code already does for real questions |
| `Confirmed decisions` | `docs/DECISIONS.md` | before you change something (not needed for a plain question) |
| `Roadmap` | `docs/ROADMAP.md` | planning, owner's ideas, history design, the file split |

Sub-sections (`###`) you may need, inside the sections above (the map check does not list them, so check the name when you search): under `Theme, sound and confetti`: "Word audio"; under `Question types`: "Typed Fill in the Blanks", "How to add an optional part to a question (recipe)", "SmartBoard Fill in the Blanks", "Matching"; under `Content (questions)`: "A1 word lists", "Building an organized word file for a level";
under `Question content method`: "Target-word plans", "Writing the questions", "Next theme, step by step", "Theme notes"; under `Roadmap`: "Open questions (ask the owner before building)", "Draft design: history, overall calculation, resets, recommendations", "Later, not planned yet: splitting the file".

### D. Other files

| File | What and when |
|---|---|
| `AGENTS.md` | the working rules as a short index (what to read, one short entry per rule, commands); read first, every session |
| `docs/RULES_FULL.md` | the full text of every rule; read the rule there when you apply it; change it together with AGENTS.md |
| `docs/DESIGN.md` | the design language: style, colors, light and dark, fonts, motion, sound, where the controls are |
| `docs/DESIGN_COMPONENTS.md` | the "Components" section: every button, switch, pop-up, toggle and card |
| `docs/DESIGN_STATUS.md` | the "Status" section: what is decided, the names fixed by the owner and the approved texts (English and Turkish) |
| `docs/ADDING_QUESTIONS.md` | the recipe for writing questions and glossary meanings: the minimal read list, the shapes, the steps, the checks; read it first for any question task |
| `docs/DECISIONS.md` | the "Confirmed decisions" section: what the owner has decided |
| `docs/ROADMAP.md` | the "Roadmap" section: planned, built and open items, the open questions, later ideas |
| `docs/archive/ROADMAP_DONE.md` | the BUILT Roadmap items 3 to 9, 12, 13, 15, 18, 20, 28 and 29 and the body of "Draft design: history, ..." exactly as they were in README (moved 2026-11-25, owner approved); docs/ROADMAP.md keeps a one-line stub for each item, so every "Roadmap item N" still resolves; open items, ideas and item 14 stay in docs/ROADMAP.md |
| `docs/archive/README_HISTORY.md` | text removed from README because it is no longer true or current; history only, never read for a task |
| `docs/archive/DESIGN_HISTORY.md` | superseded design text removed from the DESIGN docs; history only |
| `docs/archive/AUDIT_2026-11-25.md` | the efficiency and consistency audit of 2026-11-25 (11 ranked findings, wording of the root-cause rule); a dated report, history only (not checked) |
| `docs/QUESTION_METHOD.md` | the question method for every level (A2 to C1 and new A1 work): the level rule, the level settings, the step order with the blueprint step; read it after ADDING_QUESTIONS.md for A2 and higher (owner, 2026-11-23) |
| `docs/CHECK_SCRIPT.md` | the guide of the question check script: commands, the checks, reading the report, known warnings, changing the script |
| `docs/GAME_SCREENS.md` | screens and pop-ups, state, scoring, the timer, answer feedback |
| `docs/GAME_RESULTS.md` | the saved plays, the overall result and the tips |
| `docs/GAME_LANGUAGE_AND_LOOK.md` | the two languages; theme, sound, saved settings, confetti, word audio |
| `docs/QUESTION_TYPES.md` | the question shapes, typed and SmartBoard Fill in the Blanks, Matching, shuffling, dialogues |
| `docs/QUESTION_BANK.md` | the question bank and glossary, the word lists, question repetition, the closeness check |
| `docs/QUESTION_CONTENT.md` | the content method of the vocabulary themes: targets, plans, writing, theme notes |
| `docs/QUESTION_WORKFLOW.md` | draft, review and write; the Review checklist; the open questions of the method |
| `.gitignore/tools/show_section.py` | Python port (2026-11-25) of `show_section.ps1`, which is frozen as the oracle in `.gitignore/archive/tools/ps_oracles/`: prints one section by its heading; it searches README.md and `docs/*.md` (`--file` names one file, also a plan or word file); `--list` shows the headings with their line number and size (use the line for a `Read` with `offset`/`limit`); `--find <word>` shows the headings that contain a word and the sections whose text uses it; never changes a file; output byte for byte as the original |
| `.gitignore/tools/test_show_section.py` | golden test of `show_section.py`: 15 cases made by the old `.ps1` on `golden/show_section/fixture.md` (CRLF, fences, duplicate headings, accents, emoji) plus a `--find` case |
| `.gitignore/tools/test_check_filemap.py` | self-test of the DESIGN part of `check_filemap.ps1` on a scratch copy of the docs and the game: a missing heading, an unlisted heading, a wrong file and a missing file must each fail |
| `.gitignore/tools/export_for_teacher.py` | read-only export for real English teachers (2026-11-25): turns a wired theme (`--themes 5`, `1 3 5`, `1-5`, or `--all`; `--level A1|A2`) into Markdown, print-ready HTML and a PDF (`--pdf`, `--both`; the PDF is made by headless Edge / Chrome when found, no PDF library needed); modes `key` (answers marked), `worksheet` (no answers, seeded shuffle that never leaves the correct option first) and `audit` (explanations, target types, teacher-notes lines); `--split` = one file per theme; writes only to `.gitignore/exports/teacher/` (refuses a folder inside `game/`); never changes `game/`; the word table shows only the word types the questions test (`targetType`), headings read Easy / Medium / Hard / Very Hard, and each question block never splits across printed pages |
| `.gitignore/tools/test_export_for_teacher.py` | self-test of `export_for_teacher.py` (26 checks): `game/` byte-for-byte unchanged, output inside `game/` refused, theme parsing, counts, worksheet has no answers and is identical on every run, audit notes, file names, page break, check marks, prompt-above-options layout, Very Hard heading, tested-types-only glossary |
| `.gitignore/tools/bank_index.py` | Python port of `bank_index.ps1` (same flags: `--only`, `--word`, `--data`; the `-Only` spelling works too); the output is the same line for line (checked for every theme and 7 words, now frozen in `tools/golden/`); the `.ps1` original is retired to `.gitignore/archive/tools/ps_oracles/` and its outputs are frozen in `.gitignore/tools/golden/` |
| `LICENSE` | the licence, in English and Turkish (owner's text, 2026-11-24): all rights reserved; playing on the official website is allowed free of charge, also in a classroom; permission for anything else is asked through the GitHub issues page; third-party material (the voice recordings) keeps its own licences; "as is", no warranty; if the English and Turkish versions differ, the English one prevails (owner's choice, 2026-11-24). A plain-language text, not reviewed by a lawyer |
| `CHANGELOG.md` | plain-language log; do not read it to add an entry: `changelog_add.py` inserts the entry in the right place (the commit ID is still added by hand) |
| `.gitignore/tools/check_questions.py` | question check, draft check and review worksheet; **the daily command since 2026-11-24** (Python, standard library only, run as `python -I`); run after any question change (`docs/CHECK_SCRIPT.md`, "Check script") |
| `.gitignore/tools/test_check_questions.py` | self-tests of the question check (run in one process; the last line must say `0 failed`); run after changing that script (`docs/CHECK_SCRIPT.md`, "Changing the script") |
| `.gitignore/tools/questions/option_check.py` | the Python port (2026-11-24) of `option_check.ps1`: closeness audit of the wrong options of one theme or one draft file (`--theme N`, `--level A2`, `--file <draft>`, `--detail`); the `.ps1` is frozen as the oracle |
| `.gitignore/tools/questions/option_check_selftest.py` | the Python port (2026-11-24) of `option_check_selftest.ps1`: proves `option_check.py` catches what it should (8 cases, about 1 second); the `.ps1` is frozen as the oracle |
| `.gitignore/tools/questions/repetition_report.py` | the Python port (2026-11-24) of `repetition_report.ps1`: repetition inside one theme (`--draft N`, `--theme N`, `--files a.json b.json`); the `.ps1` is frozen as the oracle. **Grammar files** (every quiz key is a grammar key; owner, 2026-11-26): repeated wrong options and explanation openings are info only; new per-quiz limits, Matching not counted: a name in at most 2 questions, the same first two words in at most 2 |
| `.gitignore/tools/questions/blueprint_check.py` | the Python port (2026-11-24) of `blueprint_check.ps1`: checks a theme's blueprint before any sentence is written (`--file <blueprint> --level A2 [--detail]`); the `.ps1` is frozen as the oracle |
| `.gitignore/tools/questions/blueprint_check_selftest.py` | the Python port (2026-11-24) of `blueprint_check_selftest.ps1`: 31 cases for `blueprint_check.py`, run in one process (`RESULT: 31 passed, 0 failed`); the `.ps1` is frozen as the oracle |
| `.gitignore/tools/questions/multi_meaning_report.py` | the Python port (2026-11-24) of `multi_meaning_report.ps1`: writes the markdown table of words that may need more than one glossary meaning (`--out <file.md> --level A1 --drafts "11,12,13" --guesses <file>`); the output file is byte-identical to the PowerShell one except for the tool name in its first line; the `.ps1` is frozen as the oracle |
| `.gitignore/tools/questions/repetition_overview.py` | the Python port (2026-11-24) of `repetition_overview.ps1`: one line per A1 theme with the repetition numbers (`--limit 4`); runs `repetition_report.py` in the same process; the `.ps1` is frozen as the oracle |
| `.gitignore/tools/questions/repetition_propose.py` | the Python port (2026-11-24) of `repetition_propose.ps1`: proposes replacements for repeated wrong options of a written A1 theme and writes the review sheet and the swaps file into `.gitignore/drafts/proposals/` (`--theme N --limit 4`, optional `--out` and `--sheet`); changes no game file; the swaps files are identical to the PowerShell ones; the `.ps1` is frozen as the oracle |
| `.gitignore/tools/questions/blind_sheet.ps1` | makes the blind-solve sheet of a draft (`<Prefix>_BLIND.md`: questions and options shuffled, no answers, no explanations, with the reader's instructions) and its answer key (`<Prefix>_BLIND_KEY.json`, for the writer only) from a draft file; added 2026-11-19, now only an optional extra for Matching quizzes (docs/ADDING_QUESTIONS.md "Helper review", step 6) |
| `.gitignore/tools/questions/blueprint_solve.py` | Python (standard library only): PROPOSES the blueprint of an A2+ vocabulary theme from the approved plan, `ORG_<LEVEL>_WORDS.md`, `word_groups.txt`, `option_settings.txt` and `level_share_exceptions.txt` (wrong options of every `mc` and `fill` row, under the same rules as `blueprint_check.py`; `tf` and `match` rows copied from the plan); rows it cannot solve are marked `POOL TIGHT` or `NO CANDIDATE`, never bent; usage in its header: `python .gitignore/tools/questions/blueprint_solve.py --level A2 --theme "Food and Cooking"` (search time capped at 15 seconds; `--pin FILE` keeps hand-fixed rows, `--avoid a,b` bans unfit words; plan lines `Tested types:` and `Only as:` name a word's type and must be types that ORG_<LEVEL>_WORDS.md lists for the level, docs/QUESTION_METHOD.md level rule 5), then run `blueprint_check.py` on the result; it does not judge meaning (a reader checks every close option; rows with unrelated fillers carry a `## FILLER` note); added 2026-11-23, docs/QUESTION_METHOD.md step 3 |
| `.gitignore/tools/questions/make_draft_kit.ps1` | writes `draft_kit_<LEVEL>.md` (level rule, order of work, look-alike words that are in no list up to the level, limited word types, every word of the level and of the lower levels) from the `ORG_<LEVEL>_WORDS.md` files; `-Level A2`; refuses A1 (its kit is older and kept); added 2026-11-23 |
| `.gitignore/tools/questions/make_readable.py` | Python port of `make_readable.ps1` (`--prefix`, `--title`, `--drafts-dir`; `-Prefix` works too): `<Prefix>_READABLE.md` is byte for byte the same as the PowerShell tool's (the word types in the by-word table are now sorted in both), `<Prefix>_ALL.json` has the same content (layout differs, compared by content); also imported by `draft_check.py`. Grammar drafts: "Correct or Incorrect" with Yes / No, the pop-up of `<Prefix>_popup.json`, no glossary line |
| `.gitignore/tools/questions/check_brief.py` | Python port of `check_brief.ps1`: the short view of `check_questions.py` (errors, warnings per check with two examples, what is new since the previous run); accepts the PowerShell flag spellings (`-Draft`, `-DraftGlossary`, `-Only`...) (the old `CHECK_BRIEF_ENGINE=ps` switch was removed 2026-11-25: the oracle is archived) |
| `.gitignore/tools/questions/review_sheet.py` | Python port of `review_sheet.ps1` (sheet, prompt, map, `--score`): `sheet.md` and `prompt.txt` are byte for byte the same, including where the canaries go (it reproduces the .NET `System.Random` of the seed), the score text and exit code are the same for vocabulary. Grammar drafts have their own rubric and planted questions (written for "To be"; a new topic needs its own), show the Matching instruction and `accept`, and add the writer's notes `<Prefix>_review.txt` (rival forms, mistake list, acceptable forms) and the pop-up (findings `P | ...`) |
| `.gitignore/tools/sync_check.py` | ONE check that the theme registration (`js/topics.js`), the question files and their `<script>` tags, the glossary, the recordings in `game/audio/` and `index.json` are in step (owner approved 2026-11-24, rule 16 c). Fails only for ACTIVE themes (a question file in `game/data/questions/` and a name in `topics.js`); pending or unpublished content (a registered theme with no questions, the A2 glossary words, recordings published ahead of their level) is only INFO. Also compares the file name rule of the game (`wordAudioFile`) with the publishing script's. Since 2026-11-25 (section 4): every backticked `.gitignore/...`, `docs/...` or `game/...` path in `AGENTS.md`, `README.md` and `docs/*.md` must exist (skipped: paths with `< > * { }`, `NN` / `XX` placeholders, `docs/AUDIT_*.md`), and so must every backticked script name (`x.py`, `x.ps1`) outside the archive, unless the text near it marks it as history. |
| `.gitignore/tools/test_sync_check.py` | self-test of `sync_check.py`: the real project passes; each kind of breakage of an active theme fails; pending A2 content stays a pass (copies of `game/` are broken in a scratch folder); the doc-path check (a missing path fails; placeholders, patterns, `:line` suffixes and `AUDIT_*` docs pass) |
| `.gitignore/tools/doc_check.py` | size limits (line, section, file) and dead heading pointers of the working docs (writing standard, owner); what `doc_check_baseline.json` lists is a warning, anything new is an error; `--all`, `--save-baseline` (prints what it adds) |
| `.gitignore/tools/doc_check_baseline.json` | generated by `doc_check.py --save-baseline`: the old text that only warns |
| `.gitignore/tools/test_doc_check.py` | self-test of `doc_check.py` on made-up projects; run by `run_all_tests.py` |
| `.gitignore/tools/changelog_add.py` | adds ONE entry to `CHANGELOG.md` without reading the file (owner approved 2026-11-25, AGENTS.md rule 7): `--title`, `--body`, `[--date YYYY-MM-DD] [--dry-run]`; under the newest heading when the date matches, else a new date heading; keeps CRLF or LF; refuses a bad date, an empty body, a `#` line or a duplicate title; the commit ID is still added by hand |
| `.gitignore/tools/lib/tool_common.py` | the shared file helpers of the Python tools (owner approved 2026-11-25): `read_text`, `read_lines` (UTF-8, BOM dropped, CRLF / LF / CR, like .NET `ReadAllLines`), `strip_parens`, `norm`; replaced nine private copies; the lenient readers of `show_section.py` / `set_versions.py` and `blueprint_solve.py`'s own `read_lines` stay local on purpose |
| `.gitignore/tools/test_tool_common.py` | self-test of `tool_common.py`: equals the old copies on tricky files (BOM, CRLF, CR, no final newline, accents) and on the real word lists, plans and game data; fails when a tool defines its own copy again |
| `.gitignore/tools/test_changelog_add.py` | self-test of `changelog_add.py` (17 cases on scratch copies, the real file only as a model); run by `run_all_tests.py` |
| `.gitignore/tools/run_all_tests.py` | the WHOLE regression suite in one command with one PASS / FAIL summary (rule 16 d): the self-tests, `golden.py check`, `test_draft_check`, `test_pool_check`, `test_risk_table`, `test_theme_gate`, the whole-bank question check, `sync_check`, the file map and the version numbers; `--quick` skips the slow steps, `--list` shows the steps; also `test_grammar_tools` |
| `.gitignore/tools/questions/golden.py` | the GOLDEN OUTPUTS of the question tools (2026-11-24): `check` runs every Python tool on frozen inputs and compares with what the retired PowerShell originals printed (124 cases: readable file, sheet, score, check_brief, bank_index, question check, option check, repetition, blueprint check, multi-meaning); `make` rebuilds the folder from the originals in `archive/tools/ps_oracles/`; `rebaseline <case>` accepts a reviewed change. Four cases carry a documented difference (the Python question check is stricter on three A1 drafts, and check 40 exists only in Python). Rebaselined 2026-11-26 (owner approved): `option_check_mc_A2_vocabulary_1` and `_4`, `blueprint_check_A2_vocabulary_1`, `multi_meaning_report_A2`; the draft inputs are frozen, but these tools also read live data (word lists, groups, glossary), which had moved on Re-saved 2026-11-26 (owner approved): `check_questions_checks`, because the descriptions of checks 4, 12, 14, 23 and 26 now name their grammar rules. |
| `.gitignore/tools/golden/` | the frozen inputs (`inputs/drafts`: the drafts of 16 themes; `inputs/data`: a copy of `game/data`) and the expected outputs (`expected/<case>/`) of `golden.py` |
| `.gitignore/archive/tools/ps_oracles/` | the 14 PowerShell originals of the ported question tools (`check_questions`, `test_check_questions`, `bank_index`, `option_check` and its self-test, the three `repetition_*`, `blueprint_check` and its self-test, `multi_meaning_report`, `check_brief`, `make_readable`, `review_sheet`), retired 2026-11-24 after their outputs were frozen in `tools/golden/`; never changed |
| `.gitignore/archive/private_tools_backup_2026-11-24.zip` | a restore point of the private folders `tools/`, `plans/`, `drafts/` and `words/` (624 files, 2.2 MB, made 2026-11-24 right after the commit b5b6387; git does not hold these folders); never changed |
| `.gitignore/archive/private_tools_backup_2026-11-25.zip` | a second restore point of the private folders `tools/`, `plans/`, `drafts/` and `words/` (made 2026-11-25 after the refreshed `playthrough.js`, the repaired A2 theme 1 draft and the new level-share exceptions); never changed |
| `.gitignore/archive/tools/batch_themes_11_14/` | the batch helpers used to write the A1 themes 11 to 14 (`make_plan`, `check_plan`, `cross_check`, `merge_drafts`, `themes_11_13`, `themes_14`); retired 2026-11-24, the themes are written |
| `.gitignore/tools/questions/draft_check.py` | ONE command for the whole draft check of a theme (owner approved 2026-11-24): readable file, blueprint check, question check, repetition report, option check and (with `--sheet-dir`) the review sheet, one PASS / FAIL line per stage and a verdict; `python -I .gitignore/tools/questions/draft_check.py --prefix A2_vocabulary_1`. A grammar draft skips the option check (closeness of meaning does not apply; a reader judges the wrong options) |
| `.gitignore/tools/questions/pool_check.py` | the POOL MATH of a vocabulary theme BEFORE its plan is approved: per word type, how many level wrong options the planned questions need and whether the theme can supply them with each word used at most 4 times (maximum-flow check; OK / TIGHT / SHORT), and the slot arithmetic (8 different answers per quiz); `--level A2 --theme "Daily Life and Habits"` |
| `.gitignore/tools/questions/risk_table.py` | READ-ONLY second-answer risk table of a draft: every wrong option that is close to the answer in `word_groups.txt` (VETO, HIGH = same group, MEDIUM = same family) with the sentence completed with that option, written to `<Prefix>_RISK.md`; it says where to look, the reader judges the clue |
| `.gitignore/tools/questions/theme_gate.py` | the TWO-TIER GATE in one command (owner approved 2026-11-25; AGENTS.md rule 7, `docs/RULES_FULL.md` Appendix A): `--tier fast` = whole-bank question check, `sync_check`, `set_versions --check`, `check_filemap` (+ `draft_check` with `--prefix`); `--tier full` = `run_all_tests.py` without `--quick`, and it must say PASS before ANY merge to `main`; every stage reports an item count above zero (a check that read nothing never passes); prints PASS or only the failing lines plus one counts line |
| `.gitignore/tools/questions/test_theme_gate.py` | self-test of `theme_gate.py` (27 cases with fake tool outputs: real samples pass, empty checks and missing verdicts fail, tiers and exit codes); run by `run_all_tests.py` |
| `.gitignore/tools/questions/test_draft_check.py` | regression test (2026-11-24): what `draft_check.py` reports equals what the single tools report, for every draft theme, and its readable file is the one `make_readable.py` writes |
| `.gitignore/tools/questions/test_grammar_tools.py` | self-test of the grammar rules of `repetition_report`, `draft_check`, `make_readable` and `review_sheet` on made-up drafts (each rule: works for grammar, leaves vocabulary alone); run by `run_all_tests.py` |
| `.gitignore/tools/questions/test_pool_check.py` | regression test (2026-11-24): `pool_check.py` against `blueprint_solve.py` on the four A2 themes (OK means the solver finds every row; SHORT means it fails) plus a synthetic SHORT case (Food and Cooking with no level-share exceptions) |
| `.gitignore/tools/questions/test_risk_table.py` | regression test (2026-11-24): `risk_table.py` lists the four second-answer risks the helper found in theme 0 (and not a control question), lists every question `option_check.py` calls TOO CLOSE, and changes no draft file |
| `.gitignore/drafts/` | private, never committed. Sub-folders (sorted 2026-11-23): `themes/` = ACTIVE question drafts only (candidate and unpublished themes stay here, untouched), with their glossary drafts, audit reports and the generated readable, risk and joined files (flat, because the tools find them by name: `A2_vocabulary_<N>_<type>.json`); `written/` = the finished drafts of the A1 themes 3 to 14 (already in the game; kept as a regression corpus; moved here 2026-11-24); `gen/` = the generator scripts that write the draft files of a theme (`t1_mcfill.py`, `t1_rest.py`); `a2_themes_taken_out_2026-11-24/` = the question files of the A2 themes 3 and 4, taken out of the game on purpose; `proposals/` = work still open (option review proposals, the repetition tool's sheets, theme 14 notes, the dialogue list); `mockups/` = the `verba_*.html` design mock-ups; `old/` = finished or built drafts, kept only in case; the audio work is no longer here (moved 2026-11-23 to `.gitignore/audio/`, see below) |
| `.gitignore/tools/check_filemap.ps1` | file map check, which also looks for stale function and constant names in the docs; run after any structural change or doc edit (F) |
| `.gitignore/archive/tools/serve.ps1` | the old test server (served only an `index.html` in the project folder); retired 2026-11-02 and replaced by `serve_test.ps1`, kept only in case |
| `.gitignore/tools/serve_test.ps1` | private test server for any folder (also a split one); adds the play-through test to the page when the address ends in `?playtest` (README Testing) |
| `.github/workflows/pages.yml` | the GitHub Actions workflow that publishes the `game/` folder on GitHub Pages after every push to `main` (official GitHub actions only, no build, no secrets); Pages is switched on (repository Settings > Pages > Source: GitHub Actions) and the site is live at `https://ahmetkaans.github.io/Verba/` (Roadmap item 11, "Website check"); added 2026-11-19 |
| `.gitignore/tools/serve.ps1` | private, read-only static server for looking at the game (and mock-ups in `.gitignore/drafts/mockups/`) in the browser pane (`-Port`, default 8765); started by `.claude/launch.json`; never part of the game |
| `.gitignore/tools/playthrough.js` | the play-through test: plays every question type, the timer, pop-ups, language and settings through the real screens (README Testing); run by `serve_test.ps1`, never part of the game |
| `.gitignore/tools/set_versions.py` | Python port (2026-11-25) of `set_versions.ps1` (frozen as the oracle in `.gitignore/archive/tools/ps_oracles/`): puts a version number (a fingerprint of the file's own text) after `?v=` on every local file link of `game/index.html`, so a browser never mixes old and new files after an update; `--check` only reports (exit code 1 when a number is missing or old); run it after changing any file in `game/` and before a commit (Roadmap item 11) |
| `.gitignore/tools/test_set_versions.py` | golden test of `set_versions.py`: a fixture game (LF, CRLF, non-ASCII, an old number, an external link, a missing file) played through check / write / change steps; the transcript `golden/set_versions/transcript.txt` was made by the old `.ps1` |
| `.gitignore/plans/audio/AUDIO_GUIDE.md` | private: the one guide for the word recordings (rules, where everything is, the workflow, the candidates rounds); read it completely before any audio work (AGENTS.md rule 14) |
| `.gitignore/plans/audio/audio_pronunciation_log.md` | private: every pronunciation problem so far (patterns, one row per word, watch-list); read before making audio, add every new mistake |
| `.gitignore/plans/audio/PLAN_audio_words.md` | private: decisions, licence facts and the credit text of the word audio (history; the workflow is in the guide) |
| `.gitignore/archive/old_piper/` | private, history only: the retired old Piper program, its two scripts, its two voice helper files and the record of its per-word fixes, each under its old path; never run (owner) |
| `.gitignore/audio/tools/publish_audio.ps1` | private: copies the approved recordings from the theme folders to `game/audio/`, stops on two takes of one word, lists existing different files for the owner to decide, rebuilds `index.json` |
| `.gitignore/audio/voices/amy/` | private, not ours: the Amy voice (`en_US-amy-medium.onnx` and its json, the helper json copies made for the old Piper, a copy of the model card), shared by the old and the new Piper; its licence is NOT settled (plan, decision 7) |
| `.gitignore/audio/piper15/` | private: the new Piper (piper-tts 1.8.0 in `venv/`) with our scripts (`make_audio.py` makes the recordings of a level's vocabulary themes in stages, first used for A2 into `recordings/A2_VOICES/`; `wav_to_mp3.ps1` converts them; `make_fixes.py` (with `audiolib.py`) makes variants of words the owner reported, into `recordings/<LEVEL>_VOICES/_variants/<word>/`; `make_batch.py`, `make_variants.py`, `make_pairs.py`, `make_steady.py`, `to_mp3.ps1`, `play_pairs.ps1` were for the A1 round and the tests; none of them plays anything unless asked), `round1/` (the 54 remade words, `MAP.txt`, `VARIANTS.txt`) and `tests/` (the three blind tests) |
| `.gitignore/audio/third_party/piper1-gpl_docs/` | private, not ours: the docs of the new Piper project, trimmed (docs, README, CHANGELOG, licences, setup.py); read a named file only |
| `.gitignore/audio/third_party/espeak-ng_docs/` | private, not ours: the README and licence files of espeak-ng, trimmed (Piper has its own copy of the data) |
| `.gitignore/audio/licence_evidence/` | private: copies of what the voice credit rests on (model card, Piper's licence pages) and fingerprints of the voice files; its README says what each is |
| `.gitignore/audio/recordings/` | private: all the audio work: `A1_VOICES/NN-theme/` (the recordings), `_candidates/` (numbered takes), `01_` to `08_` (old settings tests), `README_VOICE.md` (index and status) |
| `.gitignore/archive/tools/dryrun_split.ps1` | dry run of the folder split into a scratch folder, with the text proofs (private plan: `.gitignore/archive/FOLDER_SPLIT_PLAN.md`) |
| `.gitignore/archive/single-file-2026-11-02/index.html` | the old single-file version of the game (with the notes of that time and a READ_ME_FIRST.txt), kept just in case; never changed, never read for a task |
| `.gitignore/archive/tools/split_code2.ps1` | step 4b of the folder split: moves the rest of the script (QUESTIONS to INIT) into 14 more files of `game/js/` and removes the main script from the page, with the same proofs (used once; kept as the record of how the split was made) |
| `.gitignore/archive/tools/split_code1.ps1` | step 4a of the folder split: moves the first nine sections of the script into `game/js/` with headers, and proves that nothing changed (used once; kept as the record of how the split was made) |
| `.gitignore/archive/tools/split_data.ps1` | step 3 of the folder split: moves the question bank and the glossary out of the page into `game/data/` and proves that nothing changed (used once; kept as the record of how the split was made) |
| `.gitignore/archive/tools/split_css.ps1` | step 2 of the folder split: cuts the old `<style>` block into the five css files and proves that nothing changed (used once; kept as the record of how the split was made) |
| `.gitignore/tools/lib/jsnames.ps1` | the scanner behind the header check of `check_filemap.ps1`: finds the names a code file defines and the names it uses from other files; not run by hand |
| `.gitignore/words/ORG_A1_WORDS.md` | A1 word lists, about 40,000 characters: read only the theme or topic you need |
| `.gitignore/plans/questions/PLAN_A1_VOCABULARY.md` | target-word plans, about 7,000 characters |
| `.gitignore/plans/questions/PLAN_A2_VOCABULARY.md` | the A2 target-word plans, one section per theme, in writing order |
| `.gitignore/plans/questions/level_share_exceptions.txt` | exceptions to the level rule (check 37 and blueprint B3): lines `<level> \| <answer word> \| <max lower-level wrong options> \| <reason>`, for answers whose word type has too few words in the theme (A2: fresh, sweet, taste, serve, boil); owner approved 2026-11-23 |
| `.gitignore/words/A1_WORDS.md` | the original A1 list, never changed, almost never read |
| `.gitignore/words/A2_WORDS.md` | the A2 list (871 entries: only the words and word types that are new at A2), made 2026-11-23 from the Oxford 3000 in the style of `A1_WORDS.md`; A2 questions may also use all A1 words; the organized file is `ORG_A2_WORDS.md` |
| `.gitignore/words/ORG_A2_WORDS.md` | A2 words only (the new ones), organized like `ORG_A1_WORDS.md`: 15 vocabulary themes (names proposed by the writer, approved by the owner 2026-11-23, now in `topics.js`), the 24 grammar topics of `GRAMMAR_LIST.md`, "Both" words, a "Watch out" list and the full A2 word-type list; A2 questions also use all A1 words; read only the theme or topic you need; `check_questions.py --show-level A2` says OK |
| `.gitignore/words/B1_WORDS.md` | the B1 list (809 entries: only the words and word types that are new at B1), made 2026-11-23 from the Oxford 3000 (plus the one B1 word of the Oxford 5000, *specialize*) in the style of `A1_WORDS.md`; B1 questions may also use all A1 and A2 words; no organized B1 file yet |
| `.gitignore/words/B2_WORDS.md` | the B2 list (1,430 entries: only the words and word types that are new at B2), made 2026-11-23 from the B2 entries of both the Oxford 3000 and the Oxford 5000 in the style of `A1_WORDS.md`; B2 questions may also use all A1, A2 and B1 words; no organized B2 file yet |
| `.gitignore/words/C1_WORDS.md` | the C1 list (1,310 entries: only the words and word types that are new at C1), made 2026-11-23 from the C1 entries of the Oxford 5000 in the style of `A1_WORDS.md`; C1 questions may also use all A1, A2, B1 and B2 words; column 3 is always "-"; no organized C1 file yet |
| `.gitignore/words/GRAMMAR_LIST.md` | CEFR grammar points per level and the Grammar topics (not described elsewhere) |

**Git leftovers (local only, nothing to do with them).** The branch `split` is the finished work of the folder split; it is already joined into `main`. The tag `before-split` marks the last version where the whole game was one `index.html`. Both exist only on the owner's PC (never pushed), and neither may be deleted without asking the owner. A new session can ignore them. To look at the old single-file game, `git checkout before-split` (look only, then `git checkout main` to come back); the same file is also kept in `.gitignore/archive/`.

### E. Change together (AGENTS.md rule 11 as a lookup)

| If you change | Also check and change |
|---|---|
| A visible text | `I18N` in both languages; `data-i18n` in the HTML; `docs/GAME_LANGUAGE_AND_LOOK.md` Language; DESIGN_STATUS Status when it is a fixed or approved text |
| A number | CONFIG; the README Configuration table; any README text that quotes it |
| Any file in `game/` that the page links (js, css, data) | run `python -I .gitignore/tools/set_versions.py` (new fingerprints in the links), then with `--check` it must say OK; open the page by double-click again |
| A setting | `openSettings` (a row made with `settingSwitch`, its input in `settingsUi`, its row in the list), a setter and its `lg-` storage key, `refreshSettings`, loading the saved value at start-up (step 5 of "To add a setting"), the `I18N` texts in both languages, the `SETTINGS` banner comment, and this map when a function is new; `docs/GAME_LANGUAGE_AND_LOOK.md`: Theme, sound and confetti (Settings internals and the storage line), How to play, Screen flow (top bar), Testing, Roadmap item 9, Open questions (Storage, Settings); DESIGN_STATUS Status (Settings texts); DESIGN Controls placement; the AGENTS.md rule 6 list (and the same rule in `docs/RULES_FULL.md`), but **ask the owner first** (AGENTS.md changes only when asked) |
| A level | `CONFIG.LEVELS`, `LEVEL_GROUPS`, `levelName.X` in both languages, a `--lvl-X` color and `body[data-level]` CSS; DESIGN Level colors; the check script lists |
| A vocabulary theme | `TOPICS_BY_SECTION`, a new file in `game/data/questions/` (name, keys, script tag in the page, row in the Data file table), the level file in `game/data/glossary/`, the plan file, DESIGN_STATUS names list; run the question check. **The Vocabulary lists need nothing** (they are built from the questions and the glossary when asked); look at the new topic's list in the Vocabulary screen to see its word count |
| The Vocabulary screen or lists | `VOCAB LIST` and `VOCABULARY SCREEN` in `js/vocab-list.js`; `renderLevelGroups` (`MENU BUTTONS`), `showScreen` (`NAVIGATION / MENUS`: own accent), `treeSteps` (`MENU TREE`: Main menu + the page), `setLanguage` (`LANGUAGE`: `refreshVocab`), `state.vocab` (`STATE`); `#screen-vocab`, `#vocab-btn`; `vocab*` texts (both languages); the `Vocabulary lists` css; `docs/GAME_SCREENS.md` Screen flow and Roadmap item 17; DESIGN Controls placement; DESIGN_COMPONENTS |
| The pronunciation button or the audio folder | `WORD AUDIO` in `js/word-audio.js`; `CONFIG.AUDIO_FOLDER` and `AUDIO_EXTENSION`; the rows `vocabRow` (`VOCAB LIST`) and `wordRow` (`QUIZ FLOW`); `showScreenRaw` (`NAVIGATION / MENUS`), `closeModal` (`MODAL`) and `renderVocabList` stop the sound; the `audio*` texts in both languages; the `Vocabulary lists` css (`.audio-btn`); the script line in the page; `docs/GAME_LANGUAGE_AND_LOOK.md` "Word audio" and Configuration; DESIGN_COMPONENTS Components; the file names must follow `piper15/make_audio.py` and `publish_audio.ps1` |
| The shape of a question | `docs/QUESTION_TYPES.md` Question types, the renderers, `generateLoremQuestions`, the check script |
| A screen | its HTML section, `SCREEN_DEPTH`, `showScreen`, the menu tree steps; `docs/GAME_SCREENS.md` Screen flow |
| The Halloween theme or the walker | `css/halloween.css` (tokens and outlines), `js/halloween-walker.js` (drawing, timing), `CONFIG.HALLOWEEN_WALKER_*` and the README Configuration table, `halloween*` texts (both languages), `setHalloween` and the Settings rows (`settings.js`), `<head>` script, `#walker` / ghost; `docs/GAME_LANGUAGE_AND_LOOK.md` Theme, sound and confetti; DESIGN Light and dark mode; DESIGN_COMPONENTS Components; DESIGN_STATUS Status (texts); the play-through test |
| A function, banner, id or doc heading name | this map (rule 12) and the `Provides` / `Needs` header of its code file in `game/js/`, then run the map check |
| The question check script (a check, an option, a number it reads) | the script's header, the check-name list and the review map in `check_questions.py` (the `.ps1` is frozen), `test_check_questions.py`, `docs/CHECK_SCRIPT.md` (the guide, "Known warnings"), README Testing, the `CONFIG` numbers it reads (rule 13) |

### F. Keeping the map true (AGENTS.md rule 12)

In the same change, update this map whenever you **add, remove, rename or move** a script banner, a function, a listed constant, a listed HTML id, a data file, a CSS anchor, a `##` heading of README.md or of a section doc, or a file listed in D, and whenever what this map says lives where is no longer true. Then run:

```bash
powershell -ExecutionPolicy Bypass -File .gitignore/tools/check_filemap.ps1
```

It must end with `OK`. It reports an **error** when the map names something that does not exist, when something exists but is not in the map (every top-level function, script banner, `screen-` section, data file, css file and `##` heading is checked; a theme file's name must also match the keys inside it), or when a function is listed under the wrong banner. It reports a **warning** for a CSS anchor that is not found in the css file the map names or a private file that is absent, and an **error** for a css file that is not named in the map, not linked by the page, or named but missing. **Code files (split layout):** it also checks every file of `game/js/`: the page must load it, its name must be lower case, `'use strict';` must follow its header (each file needs its own), and its header must list exactly the names the file defines (`Provides`) and the names of other files that it uses (`Needs`; a name that is only used as an object key or inside a string or comment does not count). So when a code file gets a new function, or starts using something from another file, change its header in the same change. The scanner is `jsnames.ps1`. **Stale names in the docs:** it also reports an **error** when a function name written in backticks with round brackets right after it, or an UPPER_CASE name written alone in backticks, in README.md, a DESIGN doc or AGENTS.md does not exist in the code (the page and `game/js/`; a renamed or removed name; the first real catch was the old question bank loader, which the README still named after it was renamed). CSS words that look like calls (`rgba`, `scale` …) and names the docs mention on purpose as removed (`THEME_LABELS`) are in two lists at the top of the script, `$DOC_ALLOWED_CALLS` and `$DOC_REMOVED_NAMES`: add to them when the check gives a false alarm. If the map and the files disagree, fix the one that is wrong and tell the owner. **What the check does not do:** it does not check the "Holds" and "Read when" descriptions, the names inside tables A and E, the `###` sub-sections, names written another way (for example `CONFIG.LEVELS`, or without backticks) or whether every CSS anchor is listed, so read those with a critical eye and fix any that are wrong. The script is private (it lives in `.gitignore/tools/`, which is never uploaded): on a copy without that folder the check cannot run, so compare by hand and tell the owner. Table syntax the script relies on: the first cell of a row in a table is the thing to find, written in backticks; function and constant cells are plain names separated by commas; do not put a `|` inside a cell.

## How to play

**You need the whole `game` folder.** Nothing to install, no account.

1. On GitHub, click the green **Code** button, then **Download ZIP**.
2. Unzip the downloaded file.
3. Open `game/index.html` with your browser (Chrome, Edge, Firefox or Safari): double-click it, or drag it into a browser window.

- The game works on **phones and computers**.
- Works **offline**, too: without internet, the game uses your device's own font instead of Inter.
- Your settings (language, theme, sound, the same-duration switch, SmartBoard mode and Trick or Treat) are remembered in that browser. Open them with the **gear button** in the top corner.

**Play online:** https://ahmetkaans.github.io/Verba/ (nothing to download).

## Configuration

All tunable numbers are in the `CONFIG` object in `js/config.js`:

| Key | Value | Meaning |
|---|---|---|
| `DIFFICULTIES[].seconds` | Easy 60, Medium 45, Hard 30, Very Hard 20 | per-question time with the switch OFF |
| `DIFFICULTIES[].weight` | Easy 1, Medium 2, Hard 3, Very Hard 4 | how much a finished play of this difficulty counts in the overall result (a harder quiz counts more; owner's choice 2026-11-07; the History screen will say these numbers) |
| `SAME_DURATION_SECONDS` | 60 | per-question time for every difficulty with the switch ON |
| `TIMER_TICK_MS` | 100 | how often the quiz timer is redrawn, in milliseconds |
| `QUESTIONS_PER_QUIZ` | 8 | |
| `POINTS_CORRECT` | 12.5 | added on a correct answer (8 × 12.5 = 100) |
| `POINTS_INCORRECT` | 6 | subtracted on an incorrect answer |
| `EXTENSION_SECONDS` / `EXTENSION_PENALTY` | 10 / 10 | time-out extension: +10 s for −10 points |
| `SCORE_MIN` / `SCORE_MAX` | 0 / 100 | clamp, applied **only on the results screen** |
| `UNGRADED_TYPES` | `[]` | types that give/take no points (none: Matching is graded) |
| `MC_OPTIONS`, `MATCH_PAIRS`, `FILL_BANK_MIN/MAX` | 4, 4, 3–4 | question shape |
| `MC_MIN_OPTIONS` | 2 | grammar quizzes only: the fewest options of a Multiple Choice question |
| `MC_MAX_SAME_POSITION_IN_A_ROW` | 2 | the correct option is never in the same position more often in a row |
| `MATCH_MIN_QUESTIONS` / `MATCH_MAX_LOREM_QUESTIONS` | 2 / 4 | Matching quizzes have a variable length; lorem ones have 2–4 questions |
| `FILL_MISSPELLED_SHARE` | 0.5 | a misspelled Fill answer earns this share of `POINTS_CORRECT` (6.25), no penalty |
| `SPELL_EXACT_MAX_LENGTH` | 3 | answers up to this many letters must be typed exactly: no "misspelled" half points (owner's rule, 2026-11-01) |
| `SPELL_SHORT_MAX_LENGTH` | 5 | answers up to this many letters count as short |
| `SPELL_MAX_EDITS_SHORT` / `SPELL_MAX_EDITS_LONG` | 1 / 2 | allowed spelling differences for short / longer answers |
| `TIMER_LOW_RATIO` | 0.25 | timer bar pulses below this fraction |
| `TICK_LAST_SECONDS` | 5 | tick sound in the last N seconds (normal and extra time) |
| `CONFETTI_MIN_SCORE` | 80 | Multiple Choice, Fill, True or False: confetti when final score ≥ this |
| `CONFETTI_MIN_MATCH_SCORE` | 75 | Matching: confetti when final score ≥ this |
| `CONFETTI_COUNT` / `CONFETTI_MS` | 90 / 2800 | confetti pieces and duration |
| `AUDIO_FOLDER` / `AUDIO_EXTENSION` | `audio/` / `.mp3` | where the word recordings are (relative to `index.html`, or a full web address) and their file ending; the only place that knows the folder (`docs/GAME_LANGUAGE_AND_LOOK.md` "Word audio"); the file name is made by `wordAudioFile()` |
| `LOCKED_LEVELS` | `['A2', 'B1', 'B2', 'C1']` | the levels that ask for the developer password (level buttons, Word list level tabs, "Next exercise" into them); empty the list to open them all (`docs/DECISIONS.md`, "Locked levels") |
| `LOCKED_PARTS` | `[{ level: 'A1', category: 'grammar' }]` | single parts of an open level that ask for the same developer password (the category button, "Next exercise" into it; owner, 2026-11-25); empty the list to open them |
| `DEV_PASSWORD_HASH` | a short scrambled text | the developer password, scrambled by `devHash()` in `js/dev-lock.js` (the password itself is not written anywhere in the game or the docs). To change it: run `devHash('new password')` in the browser's console and paste the result here. A curtain, not security |
| `WELCOME_FINISHED_LEVELS` | `['A1']` | the welcome pop-up's last page: these level codes are shown solid, the others pale; change it together with the text `welcomeNoteFinished` when another level is finished |
| `HALLOWEEN_WALKER_DELAY_SECONDS` | 3 | Trick or Treat: the walker starts this long after the page opens (or after the Settings page is left, when the switch was turned on there) |
| `HALLOWEEN_WALKER_STOP_SECONDS` | 2.5 | it stops this long to look back |
| `HALLOWEEN_WALKER_SPEED` | 28 | walking speed in px per second, the same on every screen width (the speed of the approved demo; about 22 s for a pass on a 340 px phone, about 55 s on a 1280 px screen) |
| `HALLOWEEN_WALKER_TUGS_BEFORE_STOP` / `_TUGS_AFTER_STOP` | [2.5, 5.8] / [3.5, 8] | seconds (from the start / from walking on again) when it tugs the rope hard |
| `HALLOWEEN_WALKER_SINK_SECONDS` | 2.2 | sinking into the ground when a quiz starts (the quiz waits this long) |
| `HISTORY_MAX` | 500 | finished plays kept in the history; when it is full the oldest are dropped first |
| `HISTORY_PAGE_SIZE` | 10 | History screen: rows shown at first, and added by each press of "More" |
| `OVERALL_MIN_PLAYS` | 3 | overall result: with fewer plays than this in the shown view there is **no comment** under the number (one or two plays can't say whether to try harder quizzes; owner's fix, 2026-11-10) and the line "Play a few more quizzes for a fairer picture." shows |
| `OVERALL_COMMENT_BANDS` | [40, 60, 80, 95] | overall result: the comment changes at these whole scores (below 40, 40 to 59, 60 to 79, 80 to 94, 95 and up; the rounded score that is shown decides) |
| `OVERALL_RECENT_COUNT` | 10 | overall result: the "Recent plays" view uses this many of the newest finished plays (the totals keep exactly this many) |
| `TIPS_MAX` | 2 | tips: at most this many are shown at a time (the best priority first) |
| `TIPS_REVIEW_MIN_PLAYS` | 3 | tips: "review your mistakes" needs this many history plays with questions to review |
| `TIPS_TREND_MIN_PLAYS`, `TIPS_TREND_GAIN` | 20, 8 | tips: the good-news trend needs this many finished plays and the recent score this many points above the all-plays score |
| `TIPS_WELCOME_BACK_DAYS` | 3 | tips: "welcome back" after this many days without a play; a "new best" this old or older is not shown |
| `TIPS_RETRY_MIN_EARLIER`, `TIPS_RETRY_DROP` | 3, 25 | tips: retry needs this many earlier plays of that difficulty and the last play this many points below their average |
| `TIPS_BALANCE_MIN_PLAYS`, `TIPS_BALANCE_SHARE`, `TIPS_BALANCE_MIN_AVERAGE` | 10, 0.7, 70 | tips: the difficulty hint needs this many plays, this share of them in one difficulty (not Very Hard) and an average of at least this much in it |
| `TIPS_TYPE_MIN_PLAYS`, `TIPS_TYPE_SHARE` | 10, 0.6 | tips: the question type hint needs this many plays and this share of them in one question type |
| `TREE_CLOSE_MS` | 280 | how long the menu tree's close animation runs before the panel is hidden (matches the CSS, 0.28 s) |
| `LEVEL_GROUPS` | A: A1, A2; B: B1, B2; C: C1 | which levels sit in which group on the level screen (`id` + `levels`). The group headings, level names and the names of categories, types and difficulties are **texts**, so they live in `I18N` (English and Turkish), not here |

`CREDITS` holds the people shown in the Credits pop-up as `{ name, role }` (Ahmet Kaan Sarılarlı, Claude, Enes Miraç Ateş): the name is not translated, `role` is the text key of the tagline under it (`credits.ahmet`, `credits.claude`, `credits.enes` in `I18N`, both languages).

### Topics

- `TOPICS_BY_SECTION` holds real topic names per section, keyed `level|category` (e.g. `'A1|grammar'`). Array order = button order. Any number of topics is allowed.
- `DEFAULT_TOPICS` (10 lorem ipsum names) is used for every section without an entry.
- `getTopics(nav)` returns the right list. `renderTopicButtons()` rebuilds the topic grid each time a category is chosen; `breadcrumbParts()` also uses `getTopics()`.
- `nav.topic` is the topic's **index** in that list, so quiz keys (`quizKey()`, `QUESTION_BANK`) use the index. Don't reorder a section's topics after real questions are added for it.
- In the code every menu item at this step is a "topic". In the docs, Vocabulary items are called **vocabulary themes** and Grammar items **grammar topics**.
- Decided so far: **A1 Vocabulary** (15 vocabulary themes, in textbook order) and **A1 Grammar** (21 grammar topics); their words are in `ORG_A1_WORDS.md`. The A2 Vocabulary themes are named too. Which quizzes have real questions: see `docs/QUESTION_BANK.md`, "Content (questions)"; the others use lorem ipsum.

## Testing

AGENTS.md rule 6 lists what to check before handing over. Practical notes from building the Settings menu, Next exercise and the menu tree:
- **Saved settings need a real web address.** A preview of the file (a `data:` address, or a file shown as a snapshot) blocks `localStorage`, so language, theme, sound, same-duration and SmartBoard mode cannot be tested there. Start the private test server with `powershell -ExecutionPolicy Bypass -File .gitignore/tools/serve_test.ps1` (it serves the game folder, `game/`, at `http://localhost:8766/`; the older `serve.ps1`, which served only an `index.html` in the project folder, is retired and kept in `.gitignore/archive/tools/`), open that address, and stop the server when done (Ctrl+C, or end its PowerShell process). Clear the test storage afterwards (`localStorage.clear()` in the console). The server never serves a cached page, so a reload always shows the latest `index.html`. If it says the port is busy, an old server is still running: stop it (below) or start another with `-Port 8767` (then open that port). If it was started hidden (for example by an assistant), stop it with `Get-CimInstance Win32_Process -Filter "Name='powershell.exe'" | Where-Object { $_.CommandLine -like '*serve_test.ps1*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }`. The tool is private (in `.gitignore/tools/`) and only for testing; players never need it.
- **Hidden test buttons** (owner's request, 2026-11-07; **since 2026-11-19 the box is NOT shown and the code is KEPT on purpose: the owner will put a way to open it in a place other players cannot find easily, because they want to use it after publishing too; so do NOT delete `js/demo-data.js` before publishing, and do not call `initDemoData()` on load; call it from the future hidden place, or type `initDemoData()` in the browser console to see the box. Anyone who reads the page's code can find it: it is hidden, not secret, and it only changes the fake plays in that player's own browser**). Until then the box looked like this: a small box in the bottom right corner of every screen, marked "TEST ONLY", with the buttons **Add 15 random plays**, **Remove all test data** and **More** (`js/demo-data.js`). **More** (added 2026-11-10 at the owner's request, to test the tips carefully) folds open: a **Scenario** list (newBest, welcomeBack, retry, review, difficulty, type, trend, everything) with **Build**, which replaces the history and the totals with a clean set of plays that makes that tip apply (the plays follow the `CONFIG` thresholds, so they keep working if a number changes); **One play** (difficulty, question type, score) with **Add 1 play** (the totals are updated the way a real play does it; a score under 100 gets questions to review); **Newest play ... days old** with **Set** (changes the newest play in the history and in the totals, for welcome back and the age of a new best); and **Show tips and numbers**, a text panel with the saved numbers, which tips apply, which are shown (marked `*`) and the exact sentence of each in the current language (it calls `currentTips()` in `js/tips.js`, the same call the card will use). **A scenario saves your real history and totals first (`lg-demo-backup`, once), and Remove all test data puts them back.** The plays are made from real quizzes with random scores, missed questions (real questions and explanations), some quit plays, dates within the last 30 days; they go through the game's own saving functions, the list is kept newest first by date, and the overall result totals are built again from the list. Every fake play carries `demo: true`, so **Remove all test data takes out only the fake plays and keeps real ones**. **The helper is NOT to be removed before publishing (owner's decision, 2026-11-19).** If the owner ever asks to remove it for good: delete `game/js/demo-data.js`, its script tag in `game/index.html`, its row in the banner table of the file map, the play-through test sections "Demo data (temporary test buttons)" and "Demo data: scenarios, one play, days, the panel", and this bullet; then run the file map check and the play-through test. Note for the "Clear history" button later: `saveHistory([])` writes nothing for an empty list (its loop never runs), so an empty list must be saved another way (the helper removes the key).
- **Play-through test** (built 2026-11-02, step 0 of the folder split plan): `powershell -ExecutionPolicy Bypass -File .gitignore/tools/serve_test.ps1` serves the project folder (or another one with `-Root <folder>`) at `http://localhost:8766/` and, when the address ends in `?playtest`, adds the test (`.gitignore/tools/playthrough.js`) to the page; the files on disk are never changed. About 6 seconds after the page loads, `window.__playtest.summary` holds the result; the expected result today is **1163 passed, 0 failed** (1163 on 2026-11-25 after the three stale parts were refreshed: the locked-level pop-up of A2 to C1 with its password field, the Next exercise into a locked level, the Word list without the question type buttons, and the welcome pop-up of a first visit; the count dropped from 1175 because the old gray-theme checks only run while a theme is still lorem ipsum, and all 15 A1 themes are written; 1175 passed on 2026-11-23 after the stale sections were rewritten for the Settings page, the Word list side tabs, the top bar that keeps every button, the hidden test box and the 14 written themes; it had drifted to 1100 passed, 15 failed; 1180 passed on 2026-11-17 after the switch was replaced by the question type buttons; 1174 after the Word list redesign; 1165 the same day, after the two `vocabulary lists` sections were added; 1132 on 2026-11-15; the number changes a little when a theme is written), with no errors in the browser console (the number grows with the tests; on some runs the Halloween walker timing check fails by a few milliseconds, "2.989 s instead of 3 s", which is a known timing flake, not a bug; it happens when the Browser pane of the desktop app is hidden, because a hidden page runs its timers slower: show the pane and run the test again, and it passes, 1132 of 1132 on 2026-11-17). The test finds the first theme that is still lorem ipsum by itself (the name LOREM at the top of the test file), so writing a new theme needs no change to it. It plays Multiple Choice, True or False, typed and tapped Fill in the Blanks and Matching (right, wrong and misspelled answers) on real and placeholder quizzes, and checks the scores, the timer, time-out, extra time, game over, Quit, Next exercise, the language and theme switches, same duration, Settings, Credits, the menu tree and the menu buttons, the gray "not finished" buttons with their pop-up (in the menus and in Next exercise), and the Trick or Treat Halloween theme with its walker (switch, grayed Theme row, Turkish texts, one pass, menu changes, sinking when a quiz starts, no second pass), and the Word list (two sections: the lists of all 15 A1 themes compared with an independent union of the words of their quizzes plus a made-up bank, and the screen with real button clicks: the topic rows with their counts, the tabs (click and keys; the button at the end and the four question type buttons it showed were removed on 2026-11-24, so those checks of the old test no longer apply), Back, a gray topic, Turkish). It uses only the game's global names, so it must work the same after the folder is split; run it before and after every split step. The test was checked on 2026-11-02 by breaking two things on purpose (a score and the extra-time penalty): it reported 10 failures. Stop the server like the first note above, with `'*serve_test.ps1*'` in the filter.
- **Checking a work folder** (a separate working copy of another branch): point the tools at it. `check_filemap.ps1 -Work <work>` (it finds the page, the css files and the notes there; the private files are still looked for in the main folder), `check_questions.py --html <work>\game\index.html`, and `serve_test.ps1 -Root <work>\game`. The self-tests (`test_check_questions.py`) always run from the main folder, because the private tools live only there.
- **Phone width:** use a 375px wide view (the preview's Mobile size) and reset it to desktop afterwards. Changing the size can reload the page, so set the state again. **The preview's phone view does not apply the page scale** (`initial-scale=0.9`, see docs/DESIGN.md "Phone page scale"): it lays the page out about 417px wide but shows it at full size, so the right edge looks cut off (header buttons, pop-ups) although a real phone shows everything. Do not report that as a bug and do not trust `innerWidth` there; judge sizes and wrapping, and ask the owner how it looks on a real phone (confirmed 2026-11-23: it fits).
- **Animations in previews:** the preview can run slower than a real browser, and a screenshot may catch a pop-up in the middle of its slide, so take a second screenshot before judging the final look. How smooth an animation feels can only be judged on a real device.
- **Reaching any screen quickly:** in the browser console, set `state.nav` and call `startQuiz()` or `showResults()` (with Trick or Treat on and the walker still on screen, `startQuiz()` first lets it sink and starts the quiz about 2.2 s later); the order of Next exercise can be tested with `getNextExercise(nav)` (all quizzes are visited once, in order).
- Run the question check (`python -I .gitignore/tools/check_questions.py`) after any change to questions or to the script; the expected result is 0 errors and 27 known warnings (16 old, 11 from the checks 30 and 31, all judged false alarms; see `docs/CHECK_SCRIPT.md`, "Known warnings"). After changing the script itself, also run its self-tests (`python -I .gitignore/tools/test_check_questions.py`): every test must say PASS and the last line `0 failed` (same doc, "Changing the script").
- Run the file map check (`check_filemap.ps1`) after any structural change (a banner, function, id, doc heading or file added, removed, renamed or moved); the expected result is 0 errors and 0 warnings (see "File map", F). It also reports function and constant names written in the docs that no longer exist in the code, so run it after editing docs that name code too. Its `-Lines` option prints the current line ranges.
- **Website check (every change must work in both ways: from the folder on a PC, offline, and on a website).** Before handing over any change to `game/`: (1) every link and path in the page and the files is relative and does not start with `/` (a site may live in a sub-address such as `ahmetkaans.github.io/Verba/`); (2) every file name in `game/` is lowercase and matches its script or link tag letter for letter (a PC ignores capital letters, a web server does not); (3) no `fetch`, no ES modules (`import`, `type="module"`), nothing that works only from a website or only from a folder; (4) no file or class names with `ad(s)`, `banner`, `sponsor`, `tracker` or `popup` (adblockers); (5) the only outside request is the Inter font; (6) the play-through test passes on the served folder (`serve_test.ps1`, a real web address) **and** the page opens by double-click from the folder (`file://`), with no console errors in either; (7) saved settings belong to the web address, so a new address starts fresh; (8) every local link in the page carries a version number (`?v=` and a fingerprint of the linked file): run `set_versions.py` after changing any file in `game/`, and `set_versions.py --check` must say OK before a commit. **Publishing (owner's decision, 2026-11-07): GitHub Pages**, with a small GitHub Actions workflow that uploads the `game/` folder on every push (no build; the folder layout stays as it is, because GitHub Pages serves only the repository root or `docs/` by itself). Cloudflare Pages was dropped because it is blocked in Turkey. **The old address `https://ahmetkaans.github.io/Verba/game/` (it worked while GitHub also showed the repository's `game` folder, and the owner used it on a phone) has no redirect: a redirect page for it was added and removed again on 2026-11-21 at the owner's request, so only the main address works when Pages uses the GitHub Actions source.** **The workflow (`.github/workflows/pages.yml`) was added on 2026-11-19.** The old condition "only after the temporary test buttons are deleted" no longer applies: the owner decided to keep the test buttons' code, hidden, in the published game (see Testing, "Hidden test buttons"). The owner switches Pages on once in the repository settings (Source: GitHub Actions); until then a push publishes nothing. `check_filemap.ps1` already checks lower case names of the code files and that the page loads every file; it does not check the other points, so read them yourself.

## Changelog

[CHANGELOG.md](CHANGELOG.md) lists every change in plain language, newest first, so friends and visitors can follow what was built. **With every commit, add one entry at the top:** its date, a short title and two or three simple sentences about what was added or changed (what a player or a reader would notice, not the code). Write the commit's short ID in brackets after the title; the commit that adds an entry cannot know its own ID, so the newest entry gets its ID in the next commit. Commit messages stay as they are (they list the details for developers).
