# File map: the page, css, data and code files

## B. The page, the css, data and code files, in file order

The page is `game/index.html`:
- its `<head>` script applies the saved theme before the first paint;
- it links the CSS files of `game/css/`;
- its `<body>` holds the screens;
- then come the script tags of the data files (`game/data/`, the Data file table) and of the code files (`game/js/`, in load order, the Banner tables).

### Script banners: how to read the tables

A banner is the first uppercase words of a `/* ===` comment. A function belongs to the nearest banner above it.
- All sections are in `game/js/`, listed in load order.
- Each file starts with a header that lists what it provides and what it needs; the map check fails when a header is wrong.
- The RENDERERS section is cut by function over three files: `choice.js` (starts with the banner), `fill.js` and `match.js`.
- The last column is the file; the first one listed holds the banner.

### Banners: setup, language, sound and decoration

| Banner | Holds | Functions | Constants | File |
|---|---|---|---|---|
| `CONFIG` | every tunable number, level groups, categories, types, difficulties | - | CONFIG | `js/config.js` |
| `TEXTS` | the English and Turkish texts and the text function | t, typeName | LANGS, LANG_NAMES, I18N | `js/texts.js` |
| `MAKER TEXTS` | the English and Turkish texts of the test maker form (first drafts; the owner reads every Turkish word) |  | MAKER_TEXTS | `js/texts-maker.js` |
| `ACHIEVEMENT TEXTS` | the English and Turkish names and taglines of the achievements (first drafts; the owner reads every Turkish word) |  | ACH_TEXTS | `js/texts-achievements.js` |
| `TOPICS AND DATA` | topic names, credits, the two lists the data files fill, lorem words, icons | getTopics | DEFAULT_TOPICS, TOPICS_BY_SECTION, CREDITS, VOICE_LINKS, QUESTION_BANK, GLOSSARY, LOREM_WORDS, ICONS | `js/topics.js` |
| `STATE` | the state object | - | state | `js/core.js` |
| `HELPERS` | element builder, number format, storage, seeded random | el, fmt, englishText, answerNode, questionNodes, questionSpan, noteText, clampScore, findById, loadPref, savePref, prefersReducedMotion, hashString, mulberry32, makeLorem | - | `js/core.js` |
| `LANGUAGE` | saved language, static texts, switching language | initLanguage, applyStaticTexts, setLanguage | - | `js/language.js` |
| `THEME` | Auto, Light, Dark; Trick or Treat (the Halloween theme) | setTheme, initTheme, setHalloween | THEMES, currentTheme, halloweenOn | `js/theme.js` |
| `SOUND` | Web Audio sounds and mute | getAudio, playNote, playSound, setMuted, initSound | sound, SOUNDS | `js/sound.js` |
| `WORD AUDIO` | the pronunciation button after a word (Word list and word cards pop-up): the file name and address of a word's recording, one sound at a time, the "Coming soon" note | wordAudioFile, wordAudioUrl, probeWordAudio, stopWordAudio, wordAudioEnded, wordAudioButton | audioHas, audioMissing, audioProbes, audioNow | `js/word-audio.js` |
| `CONFETTI` | results confetti | launchConfetti, stopConfetti | confetti | `js/confetti.js` |
| `HALLOWEEN WALKER` | Trick or Treat: the hooded lantern figure; it walks the bottom once, drags a skeleton, sinks when a quiz starts | walkerSmooth, walkerKeys, walkerRotate, walkerEase, walkerOut, walkerMarkup, planWalker, walkerPosition, renderWalker, tickWalker, beginWalker, finishWalker, startWalker, walkerModalClosed, stopWalker, sinkWalker | WALKER_HEIGHT, WALKER_GROUND, WALKER_SCALE, WALKER_FIGURE_MIDDLE, WALKER_X0, WALKER_RAMP, WALKER_TAU, walker | `js/halloween-walker.js` |

### Banners: questions, menus and pop-ups

| Banner | Holds | Functions | Constants | File |
|---|---|---|---|---|
| `QUESTIONS` | quiz key, which parts have real questions, getting and shuffling questions, lorem questions, Fill checking | quizKey, hasRealQuizzes, isInUnfinished, quizIsReal, getQuestions, generateLoremQuestions, prepareQuiz, orderQuestions, balancedPositions, runTooLong, mcPositions, editDistance, normalizeAnswer, fillAnswers, alsoCorrectForms, judgeFill, tfLabels, isManyBlanks, manyBlankParts, judgeManyBlanks, questionText, correctAnswerText | - | `js/questions.js` |
| `PAGE SWAP` | the page change animation (old page out, new parts pop in) | pageSwapLeave, pageSwapArrive, popIn, screenParts, openingPlay | - | `js/page-swap.js` |
| `NAVIGATION / MENUS` | screens, path line, button builder, difficulty, same duration | breadcrumbParts, refreshBreadcrumb, markTopbarButton, showScreen, showScreenRaw, renderButtons, getQuestionSeconds, setSameDuration, renderDifficultyButtons, pageOrigin, backToScreen | SCREEN_DEPTH | `js/navigation.js` |
| `NEXT EXERCISE` | order of the next quiz (asks first before an unfinished part), the way home, end-of-category pop-up | getNextExercise, levelCategoryLabel, goHome, goToNextExercise, goToNextExerciseAsking, openNextExercise | - | `js/next-exercise.js` |
| `MENU BUTTONS` | topic, level, category and type buttons (with the gray "not finished" ones; the level buttons in their groups are a function the Vocabulary screen uses too); menu start-up | renderTopicButtons, renderCategoryButtons, renderTypeButtons, renderLevelGroups, appendAwlGroup, renderMenus, initMenus | - | `js/menu-buttons.js` |
| `ACADEMIC WORD LIST` | the AWL section: pages, Back, menu tree, next quiz | awlTopicName, initAwl, difficultiesFor, questionsPerQuiz, renderAwlTopic, openAwl, awlBack, awlCrumb, awlTreeSteps, awlNext | isAwl, AWL_ROUNDS | `js/awl.js` |
| `CHILD MODE` | Child Mode: short path, theme progress, simple pages | childProgress, childStep, childScreen, childBack, childTopbar, setChild, loadChild, childTopics, childStart, childFinished, childHistoryRow, childFocusList | CHILD_KEY, CHILD_PROGRESS_KEY, childPath, childGames, childCount | `js/child.js` |
| `MODAL` | pop-up engine, inert page behind it, the "not finished yet" question, the reload notice, Credits | updateInert, openModal, closeModal, fitModalToKeyboard, openUnfinishedConfirm, wasReloaded, openReloadNotice, openCredits, openVoiceCredit | modalState | `js/dialogs.js` |
| `SETTINGS` | the Settings page (a page of its own, not a pop-up) and the Language toggle | refreshSettings, setMode, setSmartBoard, settingText, settingSwitch, languageToggle, translateSettings, initSettings, openSettings, closeSettings | settingsUi, settingsFrom | `js/settings.js` |
| `VERSIONS` | the version list for players, in very plain words, and the "What's new?" pop-up beside Credits (Roadmap item 29) | versionDate, versionNode, openWhatsNew, initWhatsNew | VERSIONS, WHATS_NEW_MONTHS | `js/versions.js` |
| `DEV LOCK` | the locked levels and parts, the "Not ready yet" pop-up; a curtain, not security | cyrb53, devHash, devUnlocked, isLevelLocked, isPartLocked, openLockedLevel | DEV_LOCK_KEY, devUnlockedInMemory | `js/dev-lock.js` |
| `GAME LISTS` | games lists and share codes | gameKey, parseGameKey, gameStatus, emptyGameList, addGame, removeGame, restoreGame, moveGame, finishGame, clearFinished, nextGame, gameCounts, cleanGameList, encodeGames, decodeGames, parseCode, codeFromHash, makeTeacherList, loadGameLists, saveGameLists, loadGameMode, saveGameMode, serviceCall, serviceError, createCode, createTestCode, openCode | GAME_LISTS_KEY, GAME_MODE_KEY, GAME_KEY_RE, SIX_DIGITS_RE, HASH_CODE_RE | `js/game-lists.js` |
| `TEST FORMAT` | the plain-text format of a teacher-made test: text in, a test object or a list of errors out (pure; roadmap item 10) | parseTestText |  | `js/test-format.js` |
| `TEST PLAY` | playing a teacher-made test: the start pop-up, the start of the game, the check of a saved test (roadmap item 10) | isTestGame, testTypeName, startTest, openTestStart, isTestData |  | `js/test-play.js` |
| `TEST MAKER DATA` | the test maker's saved draft, blank questions, the check of one page and the writer of the stored text format (pure; roadmap item 10, stage 3) | makerNew, makerLoad, makerSave, makerClear, makerHasDraft, makerBlankQuestion, makerOneLine, makerFull, makerQuestionText, makerToText, makerProblem | MAKER_KEY, MAKER_TYPES | `js/test-maker-data.js` |
| `TEST MAKER` | the form a teacher fills in to make a game: first pop-up, type, difficulty and time, one page per question, ready page, code page, the resume question and the try-out return | mkSave, mkLabel, mkField, mkHint, mkShow, mkGo, mkRender, makerEntryButton, openMaker, openMakerResume, mkStepA, mkStepB, mkStepC, mkStepQ, mkSummary, mkTest, mkStepReady, mkMakeCode, mkStepCode, makerAfterTry, makerShowReady | MK | `js/test-maker.js` |
| `GAMES LIST SCREENS` | the "+" / "-" of a difficulty card and the notification bar (more screens in later steps) | gameInList, gameAddButton, refreshGameAddButton, toggleGameInList, refreshResultsAdd, initResultsAdd, showNote, hideNote | NOTE_MS | `js/games-list-ui.js` |
| `PLAYLIST PAGE` | the playlist page | gameRowInfo, shareLinkFor, copyText, openGamesList, closeGamesList, leaveGamesList, saveListChange, gameIsDone, listNextKey, startFromList, afterListGame, listSource, gamesTabs, finishAnimation, renderGamesList, gameRow, gamesShare, gamesCodeBox, makeCode, removeListGame, startRowDrag, moveRowWithKey, renderAfterMove, initGamesList | listPop, GAMES_LIST_COPIED_MS, GAMES_LIST_DONE_MS, GAMES_LIST_GLIDE_MS | `js/games-list-popup.js` |
| `TEACHER LISTS` | the student side of the playlist: the code field, "Open this list?" and replace screens, clear, a #code link at start-up; in Teacher mode a link shows a read-only check view | fmtCode, gamesEntryError, gamesTeacherNodes, openEntryCode, gamesFoundView, gamesCheckView, acceptFound, declineFound, clearTeacherList, takeLinkCode, openLinkCode, openPendingLinkCode |  | `js/games-teacher.js` |
| `WELCOME` | the welcome pop-up on the first visit | welcomeStorageWorks, welcomeNeeded, wel, welcomeIcon, welcomeLanguagePage, welcomeChildCards, welcomeThemePage, welcomeSmartBoardPage, welcomeLevelChips, welcomeTourPage, welcomeGoodPage, welcomeModePage, welcomeGoToPage, renderWelcome, welcomeSlide, openWelcome, openWelcomeNotice, endWelcomeNotice, refreshWelcome, finishWelcome | WELCOME, WELCOME_PAGES, WELCOME_SEEN_KEY, WELCOME_PAGE_KEY, WELCOME_BUILDERS | `js/welcome.js` |
| `MENU TREE` | menu tree panel (full path on the quiz screens, Main menu + the page on the Word list, Settings and History); also initModal (the pop-up's listeners) | treeSteps, renderTree, openTree, closeTree, initTree, initModal | TREE_STEPS, treeCloseTimer | `js/menu-tree.js` |
| `GRAMMAR POPUP` | the pop-up before a grammar quiz: Use, Form, Examples, Watch out | grammarEntry, loremGrammar, markedNodes, grammarBody, openGrammarPopup | - | `js/grammar-popup.js` |

More on single banners:
- `VERSIONS` (owner): the list is newest first; each version has a number, a date, a tagline and a list, in English and Turkish.
- `DEV LOCK` (owner): C1 and the A1 to B2 Grammar parts (`CONFIG.LOCKED_PARTS`) ask for a developer password until the tab is closed.
- `WELCOME` (owner): six pages in one pop-up: Welcome and Language; Theme as preview tiles; SmartBoard mode with a small demo; What you can do; Before you start; Who is playing? (Student / Teacher).
  It has a step counter, a progress bar, a round Back arrow and a wide Next / "Let's go" button. Only "Let's go" closes it, and it remembers the page reached.

### Banners: quiz, history and results

| Banner | Holds | Functions | Constants | File |
|---|---|---|---|---|
| `MENU ART` | the drawings, grammar examples and card shapes of the Category, Topic and Question type pages | dressMenuButton | MENU_ART, THEME_ART_RULES, GRAMMAR_EXAMPLES | `js/menu-art.js` |
| `WORD CARDS` | the flashcards of the "Game words" pop-up: slide, arrows, extra meanings | wordCards | - | `js/word-cards.js` |
| `QUIZ FLOW` | start a quiz, word cards pop-up, one question, answer, quit | startQuiz, questionTargets, quizTargetWords, glossarySenses, testedSenseIndex, openWordPreview, currentQuestion, currentRecord, renderQuestion, sizePrompt, fitQuiz, updateScoreDisplay, submitAnswer, goNext, skipQuestion, quizKeyDown, requestQuit | - | `js/quiz-flow.js` |
| `QUIZ MOTION` | motion | quizCardPlace, quizSideBySide, quizSlideCard, quizAnswerArrives, quizLeaving | - | `js/quiz-motion.js` |
| `TIMER` | timer, time-out pop-up, extra time, game over | startTimer, resumeTimer, pauseTimer, stopTimer, tick, renderTimer, onTimeUp, useExtension, gameOver | - | `js/timer.js` |
| `RENDERERS` | one renderer per question type | renderChoiceButtons, pointsRight, pointsWrong, choicePoints, submitChoice, renderMC, renderTF, fillBefore, fillAfter, glueBlanks, revealBlanks, renderFill, keepBlankAboveKeyboard, renderFillTap, manyBlankSentence, submitManyBlanks, renderFillMany, renderFillTapMany, renderMatch, matchCorrected | RENDERERS | `js/choice.js`, `js/fill.js`, `js/match.js` |
| `HISTORY` | the history of finished plays: one record per finished real quiz, saved in the browser (recording; the History screens are in `HISTORY SCREEN`) | newPlayId, buildPlayRecord, loadHistory, saveHistory, clearHistory, recordPlay, saveQuizRun, clearQuizRun, buildQuitRecord, quizRunKeys, addQuitPlay, recordInterruptedQuiz | HISTORY_KEY, HISTORY_BACKUP_KEY, HISTORY_VERSION, QUIZ_RUN_KEY, ownQuizRunKey | `js/history.js` |
| `OVERALL RESULT` | the overall result: running totals of the finished plays per difficulty, saved in the browser, and the weighted maths | emptyStats, cleanLast, cleanStats, addToStats, statsFromPlays, saveStats, loadStats, recordStats, resetStats, overallBand, overallResult | STATS_KEY, STATS_BACKUP_KEY, STATS_VERSION, isPercent | `js/overall.js` |
| `TIPS` | the rules of the tips ("Tips for you"): which tips fit the totals, by priority (pure: numbers in, tips out), a tip's sentence, one tip on the screen | daysSince, countPlaysToReview, tipNewBest, tipWelcomeBack, tipRetry, tipReview, tipDifficulty, tipType, tipTrend, tipsFor, pickTips, currentTips, tipQuizExists, resultsTips, tipElement, tipKey, tipParams, tipText | TIP_KINDS, DAY_MS, TIP_RULES, TIP_VERSIONS, RESULTS_TIP_KINDS, TIP_LOOK | `js/tips.js` |
| `RESULTS` | the results screen, and the view pill (which questions the cards show) shared with the History detail page | statusLabel, renderResultsContent, renderResultsBar, resultsBarParts, resultsBarText, renderResultsList, renderResultsTip, showAllQuestions, updateViewPill, allCorrectCard, toggleViewPill, initViewPills, showResults | SHOW_ALL_KEY | `js/results.js` |
| `HISTORY SCREEN` | the History screens (list, one play) and the buttons that open them | isPlayRecord, readHistoryPlays, historyDate, historyPath, historyMeta, historyCounts, historyScore, historyTag, historyTitle, historyDay, historyRow, historyQuitRow, historyPlayAgain, appendHistoryRows, updateHistoryQuitCount, historyShown, updateHistoryFilter, setHistoryFilter, updateHistoryFooter, renderHistoryList, renderHistoryDetail, overallView, renderOverall, setOverallView, tipWithAction, renderTips, updateHistoryResets, askHistoryReset, showHistoryAfterReset, askClearHistory, askResetCalculation, refreshHistoryScreen, openHistory, closeHistory, openHistoryPlay, backToHistoryList, showMoreHistory, initHistory | HISTORY_SCREENS, OVERALL_VIEW_KEY, historyView | `js/history-screen.js` |

More on single banners:
- `TIPS`: the tips card is in `HISTORY SCREEN`.
- `HISTORY SCREEN`: the list of plays has a More button. Buttons in the top bar and on the results screen open these screens.

### Banners: word list, browser, test data and start-up

| Banner | Holds | Functions | Constants | File |
|---|---|---|---|---|
| `VOCAB LIST` | the Vocabulary lists (Roadmap item 17): the words a topic or one quiz tests, with their meanings | vocabularyWords | - | `js/vocab-list.js` |
| `VOCABULARY SCREEN` | the Word list screen on a notebook page | vocabAccent, vocabCount, vocabSub, vocabRow, vocabTabs, selectVocabTab, renderVocabList, vocabLevelTabs, selectVocabLevel, renderVocabTopics, renderVocab, openVocab, vocabBack, refreshVocab, initVocab | - | `js/vocab-list.js` |
| `FOCUS WORDS` | Words you missed: the missed vocabulary words the game keeps by itself, and their page in the Word list (roadmap item 22) | focusLoad, focusSave, focusAdd, focusRemove, focusCount, focusActive, focusAnswered, focusMissed, focusRow, renderFocusList, askClearFocus | FOCUS_KEY, focusKeeps, focusSame, focusText | `js/focus-words.js` |
| `ACHIEVEMENT RULES` | the 27 achievements, their saved store (`lg-achievements`) and the rules: which finished quiz or event earns which one | achBlank, achLoad, achSave, achDayKey, achStreak, achTopicNeeded, achTopicDone, achPlayFromQuiz, achPlayFromRecord, achApplyPlay, achBackfill, achEarnOne | ACH_KEY, ACH_LIST, ACH_GROUPS, achGroupIds | `js/achievements-data.js` |
| `ACHIEVEMENTS SCREEN` | the Steam-style pop-up (with "and n more"), the sound, the achievements page and the hooks the game calls | achSoundPlay, achSecretCard, achToastCard, achGain, achGoal, achRow, achEvent, achQuizFinished, achFocusSize, achToast, achFlush, achVisible, renderAchievements, openAchievements, closeAchievements, initAchievements | ACH_PENDING, achAudio, achTimer, achEarnedAt, achDate, ACH_ART | `js/achievements.js` |
| `DICTIONARY` | the Dictionary page: all glossary words, searched while typing | dictionaryRecent, dictionaryRemember, dictionaryRememberTyped, dictionaryRecentList, dictionaryPop, dictionaryCasing, dictionaryWords, dictionaryKey, dictionaryFind, dictionaryMark, dictionaryTag, dictionaryItem, dictionaryToggle, renderDictionary, searchDictionary, showDictionary, openDictionary, secretPhrase, secretReveal, secretSound, initDictionary | dictState, DICT_RECENT_KEY | `js/dictionary.js` |
| `UI EFFECTS` | small effects for mouse users (owner): the ripple and the lift of a button | initButtonRipple | RIPPLE_TARGETS | `js/ui-effects.js` |
| `BROWSER HISTORY` | the browser's Back and Forward buttons (Roadmap item 15) | bhView, bhSame, bhFail, bhPush, bhReplace, bhGo, bhBack, bhDo, bhFlush, bhNavigate, bhNavNow, bhOverlayOpened, bhOverlayClosed, bhCloseOverlayByBack, bhShow, bhApply, bhPop, initBrowserHistory | BH | `js/browser-history.js` |
| `DEMO DATA` | **HIDDEN, KEEP** (owner: do not delete before publishing): the owner's test helper | demoWrongAnswer, makeDemoPlay, rebuildDemoStats, addDemoPlays, backupRealData, restoreRealData, demoRecord, buildScenario, addManualPlay, setNewestPlayDaysAgo, describeTips, removeDemoData, initDemoData | DEMO_PLAY_COUNT, DEMO_DAYS, DEMO_BACKUP_KEY, DEMO_HOUR, DEMO_DAY, DEMO_SCENARIOS, DEMO_BUTTON_STYLE, DEMO_FIELD_STYLE, demoPick, demoRepeat, demoTypeAt | `js/demo-data.js` |
| `INIT` | start-up order | - | - | `js/init.js` |

More on single banners:
- `VOCAB LIST`: the words are built from the real questions and the glossary when asked: nothing is stored, there is no lorem, and a new topic shows up by itself.
- `VOCABULARY SCREEN`: opened by the button in the top bar. One screen with two steps (topic, the list), spiral rings, five level tabs on the right edge,
  a ribbon with the level code on the list, topic rows and difficulty tabs. It has its own state `state.vocab` and its own level accent.
- `UI EFFECTS`: one click listener spreads a soft circle from the click point. The lift (a button rises 3px with a deeper shadow under the pointer) is css,
  `layout.css` "Buttons on a computer". Nothing happens on touch screens, with "reduce motion", for keyboard clicks or on disabled buttons.
- `BROWSER HISTORY`: every screen, pop-up, the menu tree and the Dictionary is a step in the browser's history (`history.pushState`, the same web address).
  One `popstate` handler shows the view of a step. `showScreen()` ends with `bhNavigate()`; `openModal` / `openTree` / `openDictionary` call `bhOverlayOpened`,
  and their close functions call `bhOverlayClosed`.
- `DEMO DATA`: a small box with buttons that fill the History with fake plays (random ones or a scenario for each tip), add one play,
  age the newest play and show the tips and numbers as text. It is **not shown on load**; the code stays and `initDemoData()` shows the box
  (README, "Testing", "Hidden test buttons").

### HTML ids (screens and big blocks)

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
| `tips` | the "Tips for you" card on the History screen (at most 2 tips: a round icon, one sentence, a link or a button) |
| `history-review-title` | the heading above the cards of one History play ("Questions to review", or "All questions" when the pill shows all); `history-view` is the bar with the view pill (`history-view-pill`), `history-view-note` the note for an older play without saved correct questions |
| `history-resets` | the two quiet buttons at the bottom of the History screen (Clear history, Reset calculation) |
| `screen-history-detail` | one play of the history: summary and the questions to review |
| `screen-achievements` | Achievements: the counter, the bar and the trophies in groups (reached by the trophy button in the top bar) |
| `screen-settings` | the Settings page (owner): the back button `settings-back`, the title `settings-title` and `settings-body`, which `js/settings.js` fills with three cards (Language; Look; Play) |
| `screen-vocab` | the Word list screen: the notebook page (the ribbon `vocab-ribbon`, the title `vocab-title`, the small line `vocab-sub`), the step buttons and topic rows (`vocab-buttons`), the list with its difficulty tabs and words (`vocab-list`); opened by the Word list button `vocab-btn` on the level screen |
| `walker` | the strip along the bottom where the Halloween walker is drawn (empty and hidden except during its one pass) |
| `credits-footer` | footer with the Credits link and, next to it, the "What's new?" button `whatsnew-btn` (with a dot between them) |
| `tree-overlay` | menu tree panel |
| `screen-playlist` | the My playlist page (`playlist-back`, `playlist-title`, `playlist-body`) |
| `screen-dictionary` | the Dictionary page (`dict-back`, `dict-form`, `dict-results`) |
| `modal-overlay` | the one pop-up used by every dialog |

### Data files

They are in `game/data/`. The page loads them with script tags, in this order, before the code files; the checks read them by file name.

| Data file | Holds |
|---|---|
| `data/start.js` | creates the three empty lists the data files fill (`GAME_DATA.questions`, `GAME_DATA.glossary`, `GAME_DATA.grammar`) |
| `data/questions/a1-vocabulary-00-greetings-and-feelings.js` | A1 Vocabulary, theme 0: 16 quizzes |
| `data/questions/a1-vocabulary-01-numbers-and-amounts.js` | A1 Vocabulary, theme 1: 16 quizzes |
| `data/questions/a1-vocabulary-02-people-and-family.js` | A1 Vocabulary, theme 2: 16 quizzes |
| `data/questions/a1-vocabulary-03-school-and-classroom.js` | A1 Vocabulary, theme 3: 16 quizzes |
| `data/questions/a1-vocabulary-04-time-and-dates.js` | A1 Vocabulary, theme 4: 16 quizzes |
| `data/questions/a1-vocabulary-05-home-and-daily-routine.js` | A1 Vocabulary, theme 5: 16 quizzes |
| `data/questions/a1-vocabulary-06-food-and-drink.js` | A1 Vocabulary, theme 6: 16 quizzes |
| `data/questions/a1-vocabulary-07-clothes-and-colors.js` | A1 Vocabulary, theme 7: 16 quizzes |
| `data/questions/a1-vocabulary-08-town-and-shopping.js` | A1 Vocabulary, theme 8: 16 quizzes |
| `data/questions/a1-vocabulary-09-free-time-and-sports.js` | A1 Vocabulary, theme 9: 16 quizzes |
| `data/questions/a1-vocabulary-10-body-and-health.js` | A1 Vocabulary, theme 10: 16 quizzes |
| `data/questions/a1-vocabulary-11-nature-and-animals.js` | A1 Vocabulary, theme 11: 16 quizzes |
| `data/questions/a1-vocabulary-12-travel-and-the-world.js` | A1 Vocabulary, theme 12: 16 quizzes |
| `data/questions/a1-vocabulary-13-jobs-and-technology.js` | A1 Vocabulary, theme 13: 16 quizzes |
| `data/questions/a1-vocabulary-14-learning-and-ideas.js` | A1 Vocabulary, theme 14: 16 quizzes |
| `data/questions/a2-vocabulary-00-personality-and-relationships.js` | A2 Vocabulary, theme 0 (Personality and Relationships): 16 quizzes, 104 questions |
| `data/questions/a2-vocabulary-01-daily-life-and-habits.js` | A2 Vocabulary, theme 1 (Daily Life and Habits): 16 quizzes, 104 questions |
| `data/questions/a2-vocabulary-02-home-and-household.js` | A2 Vocabulary, theme 2 (Home and Household): 16 quizzes, 104 questions |
| `data/questions/a2-vocabulary-03-food-and-cooking.js` | A2 Vocabulary, theme 3 (Food and Cooking): 16 quizzes, 104 questions |
| `data/questions/a2-vocabulary-04-shopping-and-money.js` | A2 Vocabulary, theme 4 (Shopping and Money): 16 quizzes, 104 questions. Its two Very Hard Fill rows *quality* and *quantity* have a bank of 3, not 4 (owner) |
| `data/questions/a2-vocabulary-05-clothes-and-appearance.js` | A2 Vocabulary, theme 5 (Clothes and Appearance): 16 quizzes, 104 questions |
| `data/questions/a2-vocabulary-06-health-and-body.js` | A2 Vocabulary, theme 6 (Health and Body): 16 quizzes, 104 questions; 43 glossary entries in `data/glossary/a2.js` |
| `data/questions/a2-vocabulary-07-school-and-learning.js` | A2 Vocabulary, theme 7 (School and Learning): 16 quizzes, 111 questions; 63 glossary entries in `data/glossary/a2.js` |
| `data/questions/a2-vocabulary-08-work-and-careers.js` | A2 Vocabulary, theme 8 (Work and Careers): 16 quizzes, 108 questions; 52 glossary entries in `data/glossary/a2.js` |
| `data/questions/a2-vocabulary-09-travel-and-transport.js` | A2 Vocabulary, theme 9 (Travel and Transport): 16 quizzes, 104 questions; 42 glossary entries in `data/glossary/a2.js`, and *gas* has two meanings tagged by theme |
| `data/questions/a2-vocabulary-10-places-and-directions.js` | A2 Vocabulary, theme 10 (Places and Directions): 16 quizzes, 108 questions; 56 new glossary entries in `data/glossary/a2.js`, and *gate* and *hall* have two meanings tagged by theme |
| `data/questions/a2-vocabulary-11-weather-nature-and-environment.js` | A2 Vocabulary, theme 11 (Weather, Nature and Environment): 16 quizzes, 105 questions; 47 new or changed glossary entries in `data/glossary/a2.js`, and *field* and *rock* have two meanings tagged by theme |
| `data/questions/a2-vocabulary-12-free-time-and-entertainment.js` | A2 Vocabulary, theme 12 (Free Time and Entertainment): 16 quizzes, 112 questions; 61 new or changed glossary entries in `data/glossary/a2.js` (*field* and *rock* are counted with theme 11) |
| `data/questions/a2-vocabulary-13-media-technology-and-communication.js` | A2 Vocabulary, theme 13 (Media, Technology and Communication): 16 quizzes, 108 questions; 54 new or changed glossary entries in `data/glossary/a2.js`, and *button*, *cell*, *chip*, *speaker*, *background* and *ring* have meanings tagged by theme |
| `data/questions/a2-vocabulary-14-opinions-ideas-and-experiences.js` | A2 Vocabulary, theme 14 (Opinions, Ideas and Experiences): 16 quizzes, 112 questions; 114 new or changed glossary entries in `data/glossary/a2.js`, and *direct*, *experience* and *rest* have a second meaning tagged by theme |

#### Data files: B1 questions

B1 Vocabulary. Each file: 16 quizzes; meanings in `data/glossary/b1.js`.

| Data file | Holds |
|---|---|
| `data/questions/b1-vocabulary-00-personality-and-feelings.js` | Theme 0 (Personality and Feelings), 110 questions; 62 glossary entries in `data/glossary/b1.js` |
| `data/questions/b1-vocabulary-01-relationships-and-life-events.js` | Theme 1 (Relationships and Life Events), 104 questions |
| `data/questions/b1-vocabulary-02-home-and-cooking.js` | Theme 2 (Home and Cooking), 105 questions |
| `data/questions/b1-vocabulary-03-shopping-and-money.js` | Theme 3 (Shopping and Money), 104 questions |
| `data/questions/b1-vocabulary-04-clothes-and-appearance.js` | Theme 4 (Clothes and Appearance), 104 questions |
| `data/questions/b1-vocabulary-05-health-and-body.js` | Theme 5 (Health and Body), 104 questions |
| `data/questions/b1-vocabulary-06-school-and-learning.js` | Theme 6 (School and Learning), 107 questions |
| `data/questions/b1-vocabulary-07-work-and-business.js` | Theme 7 (Work and Business), 109 questions |
| `data/questions/b1-vocabulary-08-travel-and-places.js` | Theme 8 (Travel and Places), 108 questions |
| `data/questions/b1-vocabulary-09-nature-and-environment.js` | Theme 9 (Nature and Environment), 105 questions |
| `data/questions/b1-vocabulary-10-sport-and-free-time.js` | Theme 10 (Sport and Free Time), 104 questions |
| `data/questions/b1-vocabulary-11-arts-and-entertainment.js` | Theme 11 (Arts and Entertainment), 110 questions |
| `data/questions/b1-vocabulary-12-media-and-technology.js` | Theme 12 (Media and Technology), 106 questions |
| `data/questions/b1-vocabulary-13-crime-safety-and-conflict.js` | Theme 13 (Crime, Safety and Conflict), 105 questions |
| `data/questions/b1-vocabulary-14-society-politics-and-beliefs.js` | Theme 14 (Society, Politics and Beliefs), 108 questions |
| `data/questions/b1-vocabulary-15-opinions-and-communication.js` | Theme 15 (Opinions and Communication), 104 questions |
| `data/questions/b1-vocabulary-16-describing-things.js` | Theme 16 (Describing Things), 105 questions |
| `data/questions/b1-vocabulary-17-ideas-facts-and-change.js` | Theme 17 (Ideas, Facts and Change), 112 questions |

#### Data files: B2 questions

B2 Vocabulary. Each file: 16 quizzes; meanings in `data/glossary/b2.js`.

| Data file | Holds |
|---|---|
| `data/questions/b2-vocabulary-00-travel-tourism-and-places.js` | Theme 0 (Travel, Tourism and Places), 106 questions |
| `data/questions/b2-vocabulary-01-personality-and-character.js` | Theme 1 (Personality and Character), 104 questions |
| `data/questions/b2-vocabulary-02-feelings-and-reactions.js` | Theme 2 (Feelings and Reactions), 111 questions |
| `data/questions/b2-vocabulary-03-relationships-and-family-life.js` | Theme 3 (Relationships and Family Life), 104 questions |
| `data/questions/b2-vocabulary-04-home-food-and-daily-life.js` | Theme 4 (Home, Food and Daily Life), 112 questions |
| `data/questions/b2-vocabulary-05-shopping-money-and-finance.js` | Theme 5 (Shopping, Money and Finance), 112 questions |
| `data/questions/b2-vocabulary-06-clothes-appearance-and-fashion.js` | Theme 6 (Clothes, Appearance and Fashion), 104 questions |
| `data/questions/b2-vocabulary-07-health-medicine-and-the-body.js` | Theme 7 (Health, Medicine and the Body), 104 questions |
| `data/questions/b2-vocabulary-08-education-and-learning.js` | Theme 8 (Education and Learning), 112 questions |
| `data/questions/b2-vocabulary-09-work-and-careers.js` | Theme 9 (Work and Careers), 104 questions |
| `data/questions/b2-vocabulary-10-business-and-organizations.js` | Theme 10 (Business and Organizations), 106 questions |
| `data/questions/b2-vocabulary-11-environment-and-nature.js` | Theme 11 (Environment and Nature), 104 questions |
| `data/questions/b2-vocabulary-12-sport-leisure-and-hobbies.js` | Theme 12 (Sport, Leisure and Hobbies), 104 questions |
| `data/questions/b2-vocabulary-13-arts-media-and-entertainment.js` | Theme 13 (Arts, Media and Entertainment), 108 questions |
| `data/questions/b2-vocabulary-14-science-and-research.js` | Theme 14 (Science and Research), 104 questions |
| `data/questions/b2-vocabulary-15-technology-and-computers.js` | Theme 15 (Technology and Computers), 104 questions |
| `data/questions/b2-vocabulary-16-crime-law-and-conflict.js` | Theme 16 (Crime, Law and Conflict), 110 questions |
| `data/questions/b2-vocabulary-17-politics-government-and-society.js` | Theme 17 (Politics, Government and Society), 112 questions |
| `data/questions/b2-vocabulary-18-communication-and-opinion.js` | Theme 18 (Communication and Opinion), 104 questions |
| `data/questions/b2-vocabulary-19-describing-things.js` | Theme 19 (Describing Things), 104 questions |
| `data/questions/b2-vocabulary-20-quality-degree-and-importance.js` | Theme 20 (Quality, Degree and Importance), 112 questions |
| `data/questions/b2-vocabulary-21-change-and-development.js` | Theme 21 (Change and Development), 104 questions |
| `data/questions/b2-vocabulary-22-cause-effect-and-problems.js` | Theme 22 (Cause, Effect and Problems), 104 questions |
| `data/questions/b2-vocabulary-23-ideas-facts-and-evidence.js` | Theme 23 (Ideas, Facts and Evidence), 111 questions |

#### Data files: C1 questions

C1 Vocabulary. Each file: 16 quizzes; meanings in `data/glossary/c1.js`.

| Data file | Holds |
|---|---|
| `data/questions/c1-vocabulary-00-personality-and-character.js` | Theme 0 (Personality and Character), 108 questions |
| `data/questions/c1-vocabulary-01-feelings-and-reactions.js` | Theme 1 (Feelings and Reactions), 104 questions |
| `data/questions/c1-vocabulary-02-relationships-and-life-stages.js` | Theme 2 (Relationships and Life Stages), 104 questions |
| `data/questions/c1-vocabulary-03-home-food-and-shopping.js` | Theme 3 (Home, Food and Shopping), 108 questions |
| `data/questions/c1-vocabulary-04-health-and-medicine.js` | Theme 4 (Health and Medicine), 110 questions |
| `data/questions/c1-vocabulary-05-education-and-learning.js` | Theme 5 (Education and Learning), 104 questions |
| `data/questions/c1-vocabulary-06-work-and-careers.js` | Theme 6 (Work and Careers), 107 questions |
| `data/questions/c1-vocabulary-07-business-and-companies.js` | Theme 7 (Business and Companies), 112 questions |
| `data/questions/c1-vocabulary-08-money-and-the-economy.js` | Theme 8 (Money and the Economy), 104 questions |
| `data/questions/c1-vocabulary-09-travel-places-and-transport.js` | Theme 9 (Travel, Places and Transport), 104 questions |
| `data/questions/c1-vocabulary-10-nature-and-environment.js` | Theme 10 (Nature and Environment), 104 questions |
| `data/questions/c1-vocabulary-11-science-and-research.js` | Theme 11 (Science and Research), 108 questions |
| `data/questions/c1-vocabulary-12-technology-and-the-internet.js` | Theme 12 (Technology and the Internet), 104 questions |
| `data/questions/c1-vocabulary-13-arts-literature-and-design.js` | Theme 13 (Arts, Literature and Design), 104 questions |
| `data/questions/c1-vocabulary-14-media-and-entertainment.js` | Theme 14 (Media and Entertainment), 104 questions |
| `data/questions/c1-vocabulary-15-sport-and-free-time.js` | Theme 15 (Sport and Free Time), 104 questions |
| `data/questions/c1-vocabulary-16-government-and-politics.js` | Theme 16 (Government and Politics), 112 questions |
| `data/questions/c1-vocabulary-17-society-identity-and-beliefs.js` | Theme 17 (Society, Identity and Beliefs), 112 questions |
| `data/questions/c1-vocabulary-18-law-and-crime.js` | Theme 18 (Law and Crime), 112 questions |
| `data/questions/c1-vocabulary-19-war-and-conflict.js` | Theme 19 (War and Conflict), 108 questions |
| `data/questions/c1-vocabulary-20-communication-and-argument.js` | Theme 20 (Communication and Argument), 112 questions |
| `data/questions/c1-vocabulary-21-change-growth-and-decline.js` | Theme 21 (Change, Growth and Decline), 109 questions |
| `data/questions/c1-vocabulary-22-problems-risks-and-solutions.js` | Theme 22 (Problems, Risks and Solutions), 108 questions |
| `data/questions/c1-vocabulary-23-describing-things-and-degree.js` | Theme 23 (Describing Things and Degree), 112 questions |

#### Data files: word meanings and grammar pop-ups

| Data file | Holds |
|---|---|
| `data/glossary/a1.js` | the word meanings of level A1 (shown in the "Game words" pop-up); search a word |
| `data/glossary/a2.js` | the word meanings of level A2 (*comfortable* has two meanings tagged by theme); same shape as `a1.js`, key `"A2"` |
| `data/glossary/b1.js` | the word meanings of level B1; same shape as `a1.js`, key `"B1"` |
| `data/glossary/b2.js` | the word meanings of level B2; same shape as `a1.js`, key `"B2"` |
| `data/glossary/c1.js` | the word meanings of level C1; same shape as `a1.js`, key `"C1"` |
| `data/grammar/a1.js` | the grammar pop-ups of level A1, key `"A1\|grammar\|<topic index>"`; empty until a text is approved |

#### Data files: Academic Word List

Built from the private drafts; do not edit by hand.

| Data file | Holds |
|---|---|
| `data/awl/awl-01.js` | AWL Stage 1 questions |
| `data/awl/awl-02.js` | AWL Stage 2 questions |
| `data/awl/awl-03.js` | AWL Stage 3 questions |
| `data/awl/awl-04.js` | AWL Stage 4 questions |
| `data/awl/awl-05.js` | AWL Stage 5 questions |
| `data/awl/awl-06.js` | AWL Stage 6 questions |
| `data/awl/awl-07.js` | AWL Stage 7 questions |
| `data/awl/awl-08.js` | AWL Stage 8 questions |
| `data/awl/awl-09.js` | AWL Stage 9 questions |
| `data/awl/awl-10.js` | AWL Stage 10 questions |
| `data/awl/awl-meanings.js` | the meanings of the AWL words |

### CSS anchors

Each is the start of a `/* ... */` comment in one of the files of `game/css/`.
The look itself is described in docs/DESIGN.md and docs/DESIGN_COMPONENTS.md.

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
| `Vocabulary lists` | `layout.css` | the Word list button in the top bar and the Word list screen (notebook page with spiral rings and ribbon, topic rows, difficulty tabs, word rows) and the pronunciation button `.audio-btn` with its note (also used in the word cards pop-up) |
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
| `Achievements` | `achievements.css` | the achievements page, the pop-up that slides in on the results screen |
| `Footer / credits` | `results.css` | footer link |
| `Modal` | `dialogs.css` | pop-up |
| `Menu page cards` | `menu-cards.css` | the cards of the Category, Topic and Question type pages |
| `Word cards` | `word-cards.css` | the flashcards of the "Game words" pop-up |
| `Settings page` | `dialogs.css` | Settings cards, headings, rows, segmented control |
| `Language toggle` | `dialogs.css` | the sliding English / Türkçe pill |
| `Welcome pop-up` | `dialogs.css` | the welcome pop-up: step counter, progress bar, theme tiles, SmartBoard demo, tour samples, notes, round Back and wide Next buttons (uses the firm-control tokens `--ctrl-fill`, `--ctrl-line`, `--shadow-ctrl`) |
| `Menu tree` | `dialogs.css` | menu tree drawer and sheet |
| `Dictionary` | `dictionary.css` | the Dictionary page: its search box, result rows, meanings and level tags |
| `Child Mode` | `child.css` | what Child Mode shows, hides and resizes |
| `Games lists` | `games-list.css` | the card wrapper and the round "+" / "-" of a difficulty card, the notification bar, the "My playlist" page (rows, handle, code box) |
| `Test maker` | `test-maker.css` | the test maker form: labels, boxes, level chips, type buttons, the question page, and the line of a try-out |
