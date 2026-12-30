/* js/quiz-flow.js - starting a quiz, the words pop-up (grammar quizzes: the grammar pop-up), one question, answering, quitting
   Provides: startQuiz, questionTargets, quizTargetWords, glossarySenses, testedSenseIndex, openWordPreview, currentQuestion, currentRecord,
             renderQuestion, sizePrompt, fitQuiz, updateScoreDisplay, submitAnswer, spokenAnswer, goNext, skipQuestion, requestQuit, quizKeyDown
   Needs: CONFIG, sound, sayWord, wordAudioButton, wordAudioUrl, wordCards, el, fmt, englishText, noteText, hashString, mulberry32, makeLorem, state, $, playSound, t, GLOSSARY,
          quizKey, getQuestions, prepareQuiz, correctAnswerText, answerNode, showScreen, getQuestionSeconds, openModal,
          closeModal, startTimer, resumeTimer, pauseTimer, stopTimer, renderFillTap, RENDERERS, showResults, saveQuizRun, newPlayId,
          openGrammarPopup, isTestGame, openTestStart, makerAfterTry, focusAnswered, focusMissed, quizCardPlace, quizAnswerArrives, quizLeaving, offlineStopsStart */
'use strict';
/* =========================================================================
 * QUIZ FLOW
 * ========================================================================= */
function startQuiz() {
  if (offlineStopsStart()) return;    // offline on the website: nothing new starts (js/web-app.js)
  stopTimer();
  closeModal();
  state.fromList = state.pendingList;   // a game started in the "My playlist" pop-up (js/games-list-popup.js); null for a Retry or a menu start
  state.pendingList = null;
  const seed = Math.floor(Math.random() * 4294967296);   // a new random question order for every play (owner, 2026-11-12)
  const questions = prepareQuiz(isTestGame(state.nav) ? state.testNow.questions : getQuestions(state.nav), quizKey(state.nav), seed);
  state.quiz = {
    seed,
    playId: newPlayId(),                        // the game's identity: on its note, its quit row and its finished record (js/history.js)
    questions,
    index: 0,
    score: 0,                                   // running score, never below CONFIG.SCORE_MIN
    graded: !CONFIG.UNGRADED_TYPES.includes(state.nav.type),
    records: questions.map(() => ({
      status: 'unanswered',                     // correct | partial | incorrect | skipped | unanswered
      userAnswer: null,
      note: null,                               // { key, params } of a text (spellingWarning / pairsCorrect / alsoCorrect), shown by noteText()
      points: 0,                                // points from answering
      penalty: 0,                               // points lost to the time extension
      extensionUsed: false,
      timedOut: false,                          // true if this question ended the game
    })),
    timer: { totalMs: 0, remainingMs: 0, intervalId: null, lastTs: 0, extension: false, lastTickSecond: null },
    answered: false,                            // current question locked?
    over: false,
    recorded: false,                            // true once recordPlay() has saved this play in the history
    playAt: null,                               // the time of the play recordPlay() saved (the results screen shows a tip only for this play)
    ui: {},                                     // per-question renderer state
    startedAt: null,                            // the time the first question began (Speed Reader, js/achievements-data.js)
    lastSecond: false,                          // a right answer came with less than CONFIG.ACH_LAST_SECOND_MS left (Last Second)
    achDone: false,                             // js/achievements.js has counted this quiz
  };
  showScreen('quiz');
  // The pop-up comes first (also on Retry): "Words in this game", or the grammar pop-up. The timer starts when it closes.
  $('#quiz-question').replaceChildren();
  $('#quiz-feedback').hidden = true;
  $('#quiz-next').hidden = true;
  openWordPreview(() => { closeModal(); state.quiz.startedAt = Date.now(); renderQuestion(); });
}

// The words ONE question tests: [{ word, type }]. type = the word type the question names (q.targetType / pair.type; needed
// when a word has several types), or undefined. q.target (optional on mc / fill) = the dictionary form when the answer is
// another form ("laughs" -> "laugh"). It works on a prepared question (mc: q.answer is the position of the right option) and
// on a question as stored in the bank (mc: the right option is options[0]), so a list can read the bank without shuffling it.
// This is the ONE rule for "which word does this question test": the words pop-up and the Vocabulary lists both use it.
function questionTargets(q) {
  if (q.type === 'mc') return [{ word: q.target || q.options[q.answer === undefined ? 0 : q.answer], type: q.targetType }];
  if (q.type === 'fill') return [{ word: q.target || q.answer, type: q.targetType }];
  if (q.type === 'tf') return [{ word: q.target, type: q.targetType }];
  if (q.type === 'match') return q.pairs.map((p) => ({ word: p.left, type: p.type }));
  return [];
}

// The words a quiz tests, in alphabetical order (not the order of the questions), without repeats: [{ word, type }].
// type = the word type used in this quiz, or null.
function quizTargetWords(questions) {
  const words = new Map();
  questions.forEach((q) => questionTargets(q).forEach(({ word, type }) => {
    if (word && !words.has(word)) words.set(word, { word, type: type || null });
  }));
  // Alphabetical, English rules, case ignored: the list must not follow the order of the questions (owner, 2026-11-12).
  return [...words.values()].sort((a, b) => a.word.localeCompare(b.word, 'en', { sensitivity: 'base' }));
}

// All senses of a word from GLOSSARY[level]: [{ type, meaning }]. An entry is one sense (object) or several
// (array, one per word type). Lorem quizzes get a lorem placeholder.
function glossarySenses(level, word) {
  const meanings = GLOSSARY[level] || {};
  const entry = meanings[word] || meanings[word.toLowerCase()];   // as written first: IT, Wi-Fi
  if (entry) return [].concat(entry);
  const L = makeLorem(mulberry32(hashString(`glossary|${word}`)));
  return [{ type: L.words(1)[0], meaning: L.sentence(3, 6, '') }];
}

// The meaning of a word that THIS quiz tests (owner, 2026-11-21; docs/DECISIONS.md "Confirmed decisions"): among the senses of the used word type, the one
// whose "for" tag matches the quiz key most exactly. A tag is a key prefix after "<LEVEL>|vocabulary|" ("3" = a theme, "3|tf" = its True or False
// quizzes, "3|tf|easy" = one quiz); a sense without a tag fits every quiz. Returns the index in senses (the first sense of that type when no tag
// matches; the check script reports such a quiz as an error). used = the word type the question names, or null.
function testedSenseIndex(senses, used, key) {
  const parts = key.split('|');
  const rest = parts.slice(2).join('|');
  let best = -1;
  let bestLength = -1;
  senses.forEach((s, i) => {
    if (used && s.type !== used) return;
    const tags = Array.isArray(s.for) ? s.for.filter(Boolean) : [];
    let length = -1;
    if (!tags.length || parts[1] !== 'vocabulary') length = 0;
    else tags.forEach((tag) => { if (rest === tag || rest.startsWith(`${tag}|`)) length = Math.max(length, tag.split('|').length); });
    if (length > bestLength) { bestLength = length; best = i; }
  });
  if (best < 0) best = senses.findIndex((s) => !used || s.type === used);
  return best;
}

function openWordPreview(start) {
  // The arrow leaves before the quiz begins: same place as Quit, the Difficulty screen (nothing was answered yet).
  // The browser's Back button does the same.
  const leave = () => { closeModal(); state.quiz = null; showScreen(isTestGame(state.nav) ? 'level' : 'difficulty'); if (state.testTry) makerAfterTry(); };
  if (isTestGame(state.nav)) {   // a teacher-made test: its own start pop-up (js/test-play.js)
    openTestStart(start, leave);
    return;
  }
  if (state.nav.category === 'grammar') {   // grammar topics have no word list
    openGrammarPopup(start, leave);
    return;
  }
  const level = state.nav.level;
  const key = quizKey(state.nav);
  // One card per tested word. The meaning this quiz tests comes first: it is the only one shown until the player asks for the others.
  const cards = quizTargetWords(state.quiz.questions).map(({ word, type }) => {
    const senses = glossarySenses(level, word);
    const tested = senses.length > 1 ? testedSenseIndex(senses, type || senses[0].type, key) : -1;
    return { word, senses: tested > 0 ? [senses[tested], ...senses.filter((s, i) => i !== tested)] : senses };
  });
  openModal({
    title: t('wordsTitle'),
    body: wordCards(cards),
    buttons: [{ label: t('start'), primary: true, onClick: start }],
    onBack: leave,
    onDismiss: leave,
  });
}

function currentQuestion() {
  return state.quiz.questions[state.quiz.index];
}

function currentRecord() {
  return state.quiz.records[state.quiz.index];
}

function renderQuestion() {
  const quiz = state.quiz;
  const q = currentQuestion();
  quiz.answered = false;
  quiz.ui = {};
  $('#quiz-progress').textContent = t('questionOf', { n: quiz.index + 1, total: quiz.questions.length });
  updateScoreDisplay();
  $('#quiz-feedback').hidden = true;
  $('#quiz-next').hidden = true;
  const area = $('#quiz-question');
  area.replaceChildren();
  (q.type === 'fill' && (state.smartBoard || state.child) ? renderFillTap : RENDERERS[q.type])(q, area);
  sizePrompt(area);
  fitQuiz();
  startTimer(getQuestionSeconds(), false);
  // The keyboard and a screen reader go on from the question (a typed Fill has already focused its own box)
  if (!area.contains(document.activeElement)) area.focus({ preventScroll: true });
  saveQuizRun(); // a reload from here on is recorded as a quit in the history
}

// Phones: the sentence gets a tiny bit smaller for every extra letter: 1.25rem up to CONFIG.PROMPT_SHORT letters, then in a straight line
// down to 1.1rem at CONFIG.PROMPT_LONG, never smaller. Set before the question shows (css/quiz.css uses it up to 600px wide).
function sizePrompt(area) {
  const prompt = area.querySelector('.prompt');
  if (!prompt) return;
  const share = Math.min(1, Math.max(0, (prompt.textContent.length - CONFIG.PROMPT_SHORT) / (CONFIG.PROMPT_LONG - CONFIG.PROMPT_SHORT)));
  prompt.style.setProperty('--prompt-size', `${(1.25 - 0.15 * share).toFixed(3)}rem`);
}

// Wide screens: the quiz takes the biggest size at which the whole page does not scroll, else its normal size. Run on each new question
// and when the window changes size; not when the answer appears (the question must not shrink under the player's eyes).
function fitQuiz() {
  const quiz = $('#screen-quiz');
  quiz.style.zoom = '';
  if (quiz.hidden || window.innerWidth < CONFIG.QUIZ_FIT_MIN_WIDTH) return;
  const page = document.documentElement;
  for (const zoom of CONFIG.QUIZ_FIT_ZOOMS) {
    quiz.style.zoom = zoom;
    if (page.scrollHeight <= page.clientHeight) return;
  }
  quiz.style.zoom = '';
}

function updateScoreDisplay() {
  const quiz = state.quiz;
  $('#quiz-score').textContent = quiz.graded ? `${t('score')}: ${fmt(quiz.score)}` : t('scoreNotGraded');
}

/*
 * outcome: 'correct' | 'partial' | 'incorrect'. points: what the answer earns (renderers compute it,
 * see questionPoints()). note: { key, params } of a text (spelling warning and pairs count for partial answers;
 * "Also correct" for a correct Fill answer typed in an accepted form).
 */
function submitAnswer(outcome, userAnswer, points, note = null) {
  const quiz = state.quiz;
  if (!quiz || quiz.answered) return;
  quiz.answered = true;
  if (outcome === 'correct' && quiz.timer.remainingMs > 0 && quiz.timer.remainingMs < CONFIG.ACH_LAST_SECOND_MS) quiz.lastSecond = true;   // Last Second (achievements)
  stopTimer();

  const q = currentQuestion();
  const rec = currentRecord();
  rec.status = outcome;
  rec.userAnswer = userAnswer;
  rec.note = note;
  if (quiz.graded) {
    rec.points = points;
    quiz.score = Math.max(CONFIG.SCORE_MIN, quiz.score + rec.points);   // never below 0, also during play
  }
  focusAnswered(q, outcome, quiz.ui);   // Words you missed (js/focus-words.js)
  updateScoreDisplay();
  playSound({ correct: 'correct', partial: 'partial', incorrect: 'wrong' }[outcome]);

  const area = $('#quiz-question');
  area.querySelectorAll('button, input').forEach((b) => { b.disabled = true; });
  // Renderers mark the right element(s) with .is-correct before calling submitAnswer.
  if (outcome === 'correct') area.querySelectorAll('.is-correct').forEach((node) => node.classList.add('pop'));

  const place = quizCardPlace();   // before the explanation changes the layout (js/quiz-motion.js)
  const fb = $('#quiz-feedback');
  fb.className = `feedback ${{ correct: 'ok', partial: 'partial', incorrect: 'bad' }[outcome]}`;
  const heading = t({ correct: 'feedback.correct', partial: q.type === 'fill' ? 'feedback.almost' : 'feedback.partial', incorrect: 'feedback.incorrect' }[outcome]);
  const lines = [el('p', {}, [el('strong', { text: heading })])];
  if (note) lines.push(el('p', { text: noteText(note) }));
  // The answer and the explanation are English content: they carry lang="en" inside the (maybe Turkish) line.
  const labelled = (key, value) => el('p', {}, [`${t(key)}: `, key === 'explanation' ? englishText(value) : answerNode(value)]);
  let answerLine = null;
  if (outcome === 'correct' && q.type !== 'match') {
    // Say each fact once (docs/DECISIONS.md "Confirmed decisions", owner 2026-11-11): the note "Also correct: ..." already names
    // the answer, so a correct answer with that note has no "Answer" line.
    if (!(note && note.key === 'alsoCorrect')) lines.push(answerLine = labelled('answer', correctAnswerText(q)));
  } else if (outcome !== 'correct') {
    // Matching shows its answers in the question card itself (js/match.js matchCorrected), so they are not repeated here
    if (q.type !== 'match') lines.push(answerLine = labelled('correctAnswer', correctAnswerText(q)));
    if (q.explanation) lines.push(labelled('explanation', q.explanation));   // a teacher-made question may have none: then no line
  }
  if (quiz.graded) lines.push(el('p', { class: 'points', text: `${t('points')}: ${points > 0 ? '+' : ''}${fmt(points)}` }));
  const spoken = spokenAnswer(q);
  const say = spoken && wordAudioButton(spoken.word, spoken.file);
  if (say) {
    // the button stands after the answer; a right answer typed another way has no "Answer" line, so it gets the word itself
    if (answerLine) answerLine.append(say);
    else lines.splice(2, 0, el('p', {}, [el('span', { lang: 'en', text: spoken.word }), say]));
  }
  fb.replaceChildren(...lines);
  fb.hidden = false;
  if (say && sound.say && !sound.muted) {
    sayWord(say, wordAudioUrl(spoken.word, spoken.file), () => state.screen === 'quiz' && state.quiz === quiz && currentRecord() === rec);
  }

  const next = $('#quiz-next');
  next.textContent = t(quiz.index === quiz.questions.length - 1 ? 'seeResults' : 'next');
  next.hidden = false;
  next.focus({ preventScroll: true });
  quizAnswerArrives(place);
}

// The word an answer says and offers to hear again: the right option of a Multiple Choice or the word of a Fill in the Blanks, in a
// vocabulary quiz (not True or False or Matching; owner, 2026-12-30). Exactly the form on screen, so "books" never plays "book".
// file: the recording of the tested meaning, when that meaning has its own.
function spokenAnswer(q) {
  if (state.nav.category !== 'vocabulary' || isTestGame(state.nav) || (q.type !== 'mc' && q.type !== 'fill') || Array.isArray(q.answer)) return null;
  const word = q.type === 'mc' ? q.options[q.answer] : q.answer;
  const { type } = questionTargets(q)[0];
  const senses = glossarySenses(state.nav.level, word);
  const sense = senses[Math.max(0, testedSenseIndex(senses, type || senses[0].type, quizKey(state.nav)))];
  return { word, file: sense && sense.audio };
}

function goNext() {
  const quiz = state.quiz;
  if (quiz.index < quiz.questions.length - 1) {
    quiz.index++;
    const arrive = quizLeaving();
    renderQuestion();
    arrive();
  } else {
    showResults();
  }
}

function skipQuestion() {
  const quiz = state.quiz;
  quiz.answered = true;
  currentRecord().status = 'skipped';
  focusMissed(currentQuestion(), 'skipped');   // Words you missed (js/focus-words.js)
  goNext();
}

// Answering with a key: A to D or 1 to 4 on Multiple Choice; on True or False the first letter of the button (T / F, or Y / N) or 1 / 2.
// Never while typing, after the answer, or while a pop-up or the menu tree is open (they make the page inert).
function quizKeyDown(e) {
  const quiz = state.quiz;
  if (state.screen !== 'quiz' || !quiz || quiz.answered || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if ($('#quiz-question').closest('[inert]') || (e.target.closest && e.target.closest('input, textarea, select'))) return;
  const options = [...document.querySelectorAll('#quiz-question .option')];
  if (!options.length) return;
  const key = e.key.toLowerCase();
  let i = currentQuestion().type === 'tf' ? options.findIndex((o) => o.textContent.charAt(0).toLowerCase() === key) : 'abcd'.indexOf(key);
  if (i < 0) i = '1234'.indexOf(key);
  if (key.length !== 1 || !options[i]) return;
  e.preventDefault();
  options[i].click();
}

function requestQuit() {
  const quiz = state.quiz;
  const wasRunning = quiz.timer.intervalId !== null;
  pauseTimer();
  openModal({
    title: t('quitTitle'),
    body: t('quitBody'),
    buttons: [
      { label: t('cancel'), primary: true, onClick: () => { closeModal(); if (wasRunning) resumeTimer(); } },
      { label: t('quit'), onClick: () => { closeModal(); stopTimer(); state.quiz = null; showScreen(isTestGame(state.nav) ? 'level' : 'difficulty'); if (state.testTry) makerAfterTry(); } },
    ],
    // The browser's Back button does the same as Cancel (the timer goes on)
    onDismiss: () => { closeModal(); if (wasRunning) resumeTimer(); },
  });
}

