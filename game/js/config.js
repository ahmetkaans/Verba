/* js/config.js - every tunable number, the level groups, categories, types and difficulties
   Provides: CONFIG
   Needs: (none) */
'use strict';

/* =========================================================================
 * CONFIG — every tunable number lives here. See README.md "Configuration".
 * ========================================================================= */
const CONFIG = {
  LEVELS: ['A1', 'A2', 'B1', 'B2', 'C1'],
  // Level screen: the buttons are shown in these groups. The group headings and the level names
  // ("levelGroup.A", "levelName.A1") and the names of categories, types and difficulties are texts: see I18N.
  LEVEL_GROUPS: [
    { id: 'A', levels: ['A1', 'A2'] },
    { id: 'B', levels: ['B1', 'B2'] },
    { id: 'C', levels: ['C1'] },
  ],
  CATEGORIES: [
    { id: 'vocabulary' },
    { id: 'grammar' },
  ],
  TYPES: [
    { id: 'mc' },
    { id: 'fill' },
    { id: 'tf' },
    { id: 'match' },
  ],
  // seconds: time per question. weight: how much a finished play of this difficulty counts in the overall result
  // (a harder quiz counts more; the History screen tells the player these numbers).
  DIFFICULTIES: [
    { id: 'easy', seconds: 60, weight: 1 },
    { id: 'medium', seconds: 45, weight: 1.25 },
    { id: 'hard', seconds: 30, weight: 1.5 },
    { id: 'veryhard', seconds: 20, weight: 2 },
  ],
  SAME_DURATION_SECONDS: 60,     // used for every difficulty when the switch is ON
  SECRET_PHRASE_HASH: '14lmijm99s4',   // the easter egg's words, scrambled by devHash() in lower case (js/dictionary.js)
  SECRET_HIT_S: 2.6,        // the easter egg: seconds until the name hits (css/dictionary.css uses the same)
  SECRET_HOLD_MS: 3600,     // the easter egg: a tap or a key closes it only after this
  // The Academic Word List section (js/awl.js; owner, 2026-12-29): a Round is one mixed quiz; only these difficulties, with these times.
  AWL: { level: 'AWL', category: 'vocabulary', type: 'mix', questions: 10, seconds: { easy: 60, hard: 45 } },
  // Child Mode (js/child.js; owner, 2026-12-29): the order of the question types at each difficulty, and how many words a Dictionary search shows.
  CHILD: { types: ['mc', 'tf', 'match', 'fill'], dictionaryWords: 5 },
  QUESTIONS_PER_QUIZ: 8,
  PROMPT_SHORT: 40,              // phones: up to this many letters a quiz sentence has its full size ...
  PROMPT_LONG: 115,              // ... and from here its smallest
  QUIZ_FIT_MIN_WIDTH: 1000,      // screens this wide (px) try to show the quiz bigger ...
  QUIZ_FIT_ZOOMS: [1.25, 1.2, 1.15, 1.1, 1.05],   // ... at the first of these sizes that needs no scrolling
  POINTS_CORRECT: 12.5,
  POINTS_INCORRECT: 6,           // subtracted
  EXTENSION_SECONDS: 10,
  EXTENSION_PENALTY: 10,         // subtracted
  SCORE_MIN: 0,                  // the running score never goes below this
  SCORE_MAX: 100,
  UNGRADED_TYPES: [],            // types that give/take no points (none since matching is graded)
  MC_OPTIONS: 4,
  MC_MIN_OPTIONS: 2,             // grammar quizzes only: fewer options where no fair fourth one exists (vocabulary always has MC_OPTIONS)
  MC_MAX_SAME_POSITION_IN_A_ROW: 2, // correct answer never in the same position more often in a row
  MATCH_PAIRS: 4,
  MATCH_MIN_QUESTIONS: 2,        // matching quizzes have a variable length (see README.md)
  MATCH_MAX_LOREM_QUESTIONS: 4,  // lorem matching quizzes: 2..this questions
  FILL_BANK_MIN: 3,
  FILL_BANK_MAX: 4,
  FILL_MISSPELLED_SHARE: 0.5,    // misspelled fill answer: this share of POINTS_CORRECT, no penalty
  SPELL_EXACT_MAX_LENGTH: 3,     // answers up to this many letters must be typed exactly (no "misspelled" half points)
  SPELL_SHORT_MAX_LENGTH: 5,     // answers up to this many letters count as "short"
  SPELL_MAX_EDITS_SHORT: 1,      // allowed spelling differences for short answers
  SPELL_MAX_EDITS_LONG: 2,       // allowed spelling differences for longer answers
  TIMER_TICK_MS: 100,
  TIMER_LOW_RATIO: 0.25,         // timer bar pulses below this fraction
  WORD_SAY_DELAY_MS: 650,        // the answered word is said this long after the answer, so it does not fall on the right / wrong sound
  TICK_LAST_SECONDS: 5,          // tick sound in the last N seconds (normal and extra time)
  CONFETTI_MIN_SCORE: 80,        // final score >= this (multiple choice, fill, true/false)
  CONFETTI_MIN_MATCH_SCORE: 75,  // matching: final score >= this
  CONFETTI_COUNT: 90,
  CONFETTI_MS: 2800,
  OPENING: { HOLD_MS: 850, MIN_HOLD_MS: 350, OUT_MS: 260, GREET_MS: 1650 },   // the name shown while the game opens (js/page-swap.js): gone this long after the page loads; shown at least this long; its fade; how much longer a signed-in player is greeted
  PAGE_SWAP: { OUT_MS: 100, IN_MS: 260, STEP_MS: 28, MAX_STEPS: 6 }, // page change (js/page-swap.js): old page out; each new part in; delay between parts; most delayed part
  QUIZ_MOTION: { SLIDE_MS: 450, IN_MS: 350, IN_DELAY_MS: 220, PHONE_IN_DELAY_MS: 120, NEXT_DELAY_MS: 80, OUT_MS: 200, TEXT_MS: 300, TEXT_DELAY_MS: 120, SIDE_PX: 28, RISE_PX: 24, SINK_PX: 20 }, // the question screen (js/quiz-motion.js): the card's slide; the explanation coming in (wait: wide, phone; Next after it); the old one leaving; the new text; distances
  WORD_CARDS: { SWIPE_PX: 60, THROW_MS: 380, OPEN_MS: 360 }, // "Game words" cards (js/word-cards.js): slide distance that changes the word; card leaving; extra meanings open
  TREE_CLOSE_MS: 280,            // menu tree: how long the close animation runs before the panel is hidden (matches the CSS)
  DICTIONARY_PAGE_SIZE: 40,      // Dictionary: results shown at first, and added by each press of "More"
  DICTIONARY_RECENT: 5,          // Dictionary: how many of the last words looked up are offered on the empty page
  TEST_LIMITS: {                 // a teacher-made test (js/test-format.js; owner's limits, 2026-12-10)
    minQuestions: 3, maxQuestions: 20, maxName: 40, maxPrompt: 300, maxExplain: 200, maxOption: 60, maxBankWord: 30, maxPair: 50,
    mcMin: 3, mcMax: 4, bankMin: 3, bankMax: 4, pairs: 4, minSeconds: 5, maxSeconds: 300, maxChars: 20000,
  },
  GAMES_LIST_MAX: 20,            // My playlist and the teacher's list: the most games in one list (owner, 2026-12-09; the share service allows the same)
  GAMES_LIST_CATEGORY_CODES: { vocabulary: 'v', grammar: 'g' }, // the letter of each category in a game key such as "A2.v3.mc.2" (js/game-lists.js); never change a letter once codes exist
  GAMES_SERVICE_URL: 'https://script.google.com/macros/s/AKfycby9oFus-kIVP3_Gj355hxGsIn8GVQsuyu-az06nZNSOekF6vZ3hPAw3lJD4dBsoa-0PRw/exec',         // the web address of the share service (Google Apps Script); empty = not set up yet, so codes give "no_service". The owner gives the address after deploying (.gitignore/drafts/sheet_service/README.md)
  GAMES_SERVICE_TIMEOUT_MS: 10000, // how long to wait for the share service before saying "no internet"
  FOCUS_MAX: 200,                // Words you missed: the most words kept (owner's idea, 2026-12-10); when it is full the oldest are dropped first
  ACH_TOAST_MAX: 2,              // Achievements: the most pop-ups shown at once; the rest is behind "and n more" (owner's mock-up, 2026-12-10)
  ACH_TOAST_MS: 5200,            // Achievements: how long a pop-up stays (8 s when it has an "and n more" button)
  ACH_TOAST_MORE_MS: 8000,
  ACH_TOAST_OUT_MS: 500,         // the fade-out (matches the CSS)
  ACH_SOUND: 'sounds/achievement.mp3',   // the one sound file besides the word recordings (owner, 2026-12-10)
  ACH_CLEAN_SLATE_WORDS: 10,     // Clean Slate: the Words you missed list must have had this many words
  ACH_LAST_SECOND_MS: 3000,      // Last Second: a right answer with less than this left
  HISTORY_MAX: 500,              // finished plays kept in the history; when it is full the oldest are dropped first
  SYNC_HISTORY_MAX: 200,           // Google sync: the newest games kept in the cloud copy (owner, 2026-12-30; a new device starts with them)
  SYNC_COUNTED_MAX: 600,           // Google sync: the game ids remembered as already counted in the totals
  SYNC_CHECK_MS: 4000,             // Google sync: how often the game looks for something new to save
  SYNC_PULL_MIN_MS: 15000,         // Google sync: coming back to the tab pulls again only after this long
  SYNC_MAX_WRITES: 30,             // Google sync: never more saves than this in ten minutes (a fault must not loop)
  ACCOUNT_DELETE_WAIT_MS: 30000,   // "Delete my data": the Delete button works only after this long (owner)
  GOOGLE_SIGNIN: true,            // Google sign-in for everyone (owner, 2026-12-30); false hides it on the website (localhost keeps it)
  GOATCOUNTER_URL: 'https://verbagame.goatcounter.com/count',   // visit counting (the owner's account); empty = off
  FIREBASE_SDK: 'https://www.gstatic.com/firebasejs/13.5.1/',   // Google's code, loaded only when sign-in is used
  FIREBASE: {                      // the web app's public settings (the database rules protect the data)
    apiKey: 'AIzaSyB9vUIdka5ykk11SbDgFUftnw7rlYXAoKI', authDomain: 'verbagame-app.firebaseapp.com', projectId: 'verbagame-app',
    storageBucket: 'verbagame-app.firebasestorage.app', messagingSenderId: '596165602330', appId: '1:596165602330:web:b86f1584e1aae73e33f5a3',
  },
  HISTORY_PAGE_SIZE: 10,         // History screen: rows shown at first, and added by each press of "More"
  OVERALL_RECENT_COUNT: 10,      // overall result: the "Recent plays" view uses this many of the newest finished plays
  OVERALL_MIN_PLAYS: 3,          // overall result: with fewer plays than this in the shown view there is no comment under the number, and "Play a few more quizzes for a fairer picture." shows
  OVERALL_COMMENT_BANDS: [40, 60, 80, 95], // overall result: the comment changes at these whole scores (below 40, 40-59, 60-79, 80-94, 95 and up)
  TIPS_MAX: 2,                   // tips: at most this many are shown at a time (the best priority first)
  TIPS_REVIEW_MIN_PLAYS: 3,      // tips: "review your mistakes" needs this many plays with questions to review in the history
  TIPS_TREND_MIN_PLAYS: 20,      // tips: the good-news trend needs at least this many finished plays ...
  TIPS_TREND_GAIN: 8,            // ... and the recent score at least this many points above the all-plays score
  TIPS_WELCOME_BACK_DAYS: 3,     // tips: "welcome back" after this many days without a play (a "new best" older than this is not shown)
  TIPS_RETRY_MIN_EARLIER: 3,     // tips: "try the same quiz again" needs this many earlier plays of that difficulty ...
  TIPS_RETRY_DROP: 25,           // ... and the last play at least this many points below their average
  TIPS_BALANCE_MIN_PLAYS: 10,    // tips: the difficulty hint needs this many finished plays ...
  TIPS_BALANCE_SHARE: 0.7,       // ... this share of them in one difficulty ...
  TIPS_BALANCE_MIN_AVERAGE: 70,  // ... and an average of at least this much in it
  TIPS_TYPE_MIN_PLAYS: 10,       // tips: the question type hint needs this many finished plays ...
  TIPS_TYPE_SHARE: 0.6,          // ... and this share of them in one question type
  AUDIO_FOLDER: 'audio/',        // the word recordings (pronunciation buttons, js/word-audio.js): the folder, relative to index.html or a full web address; the ONLY place that knows it (docs/GAME_LANGUAGE_AND_LOOK.md "Word audio")
  AUDIO_EXTENSION: '.mp3',       // the file ending of a recording; the file name is made from the word by wordAudioFile()
  LOCKED_LEVELS: [], // levels a normal player can't enter: they ask for the developer password (js/dev-lock.js; owner, 2026-11-24). Empty the list to open them all.
  LOCKED_PARTS: [{ level: 'A1', category: 'grammar' }, { level: 'A2', category: 'grammar' }, { level: 'B1', category: 'grammar' }, { level: 'B2', category: 'grammar' }], // single parts of an open level that are locked the same way (owner, 2026-11-25): the Grammar buttons of A1 to B2 and "Next exercise" into them. Empty the list to open them.
  DEV_PASSWORD_HASH: '289n62pun6a', // the scrambled developer password (not the password itself; made by devHash() in js/dev-lock.js). A curtain against casual players, not real security: the files are public.
  WELCOME_FINISHED_LEVELS: ['A1', 'A2', 'B1', 'B2', 'C1', 'AWL'], // the welcome pop-up's last page: these level codes are shown solid, the others pale ("Vocabulary is ready from A1 to C1"); the sentence itself is a text (welcomeNoteFinished). Change both when another level is finished.
};

