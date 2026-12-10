/* js/test-play.js - playing a teacher-made test (roadmap item 10): the start pop-up and the start of the game
   Provides: isTestGame, testTypeName, startTest, openTestStart, isTestData
   Needs: CONFIG, el, t, state, openModal, startQuiz */
'use strict';
/* =========================================================================
 * TEST PLAY  (owner's decisions, 2026-12-10: docs/ROADMAP.md item 10)
 * A test runs as a game of its own kind in the normal quiz: state.nav = { level, category: 'test', topic: 0, type: 'mixed', difficulty } and
 * state.testNow = the test object (js/test-format.js). Everything else (the timer, the scoring, the results, the History, the overall result)
 * is the normal game. Differences: no "Words in this game" pop-up (a start pop-up instead), no "Next exercise", no "+ Add to My playlist",
 * and the History row carries the whole test (p.testData) so "Play again" works without the code.
 * ========================================================================= */
// True for the game that is running (or just finished) as a test. `nav` must be state.nav itself: a History row or a tip is never "the running test".
function isTestGame(nav) {
  return nav === state.nav && nav.category === 'test' && Boolean(state.testNow);
}

// The type shown for a test: the one type all its questions have (a game from the test maker has one), else "Mixed". The game itself still runs as type mixed.
function testTypeName(test) {
  const types = [...new Set(test.questions.map((q) => q.type))];
  return t(types.length === 1 ? `type.${types[0]}` : 'type.mixed');
}

// A saved test (read back from the History) is only used when it has the expected shape: somebody may have edited the saved data.
function isTestData(d) {
  const L = CONFIG.TEST_LIMITS;
  if (!d || typeof d !== 'object' || typeof d.name !== 'string' || typeof d.teacher !== 'string' || !CONFIG.LEVELS.includes(d.level)) return false;
  if (!CONFIG.DIFFICULTIES.some((x) => x.id === d.difficulty) || !(d.seconds === null || Number.isFinite(d.seconds))) return false;
  if (!Array.isArray(d.questions) || d.questions.length < L.minQuestions || d.questions.length > L.maxQuestions) return false;
  return d.questions.every((q) => q && typeof q === 'object' && ['mc', 'tf', 'fill', 'match'].includes(q.type)
    && (q.type === 'match' ? Array.isArray(q.pairs) && q.pairs.length === L.pairs : typeof q.prompt === 'string' || q.type === 'fill')
    && (q.type !== 'mc' || (Array.isArray(q.options) && q.options.length >= L.mcMin && q.options.length <= L.mcMax))
    && (q.type !== 'fill' || (Array.isArray(q.bank) && typeof q.answer === 'string' && typeof q.before === 'string' && typeof q.after === 'string'))
    && (q.type !== 'tf' || typeof q.answer === 'boolean'));
}

// test = the object from parseTestText (or a saved copy). The start pop-up comes first, then the game runs as any quiz.
// tryout: the teacher plays her own game from the test maker: it is not a real quiz (quizIsReal is false), so nothing is saved.
function startTest(test, tryout) {
  state.testNow = test;
  state.testTry = Boolean(tryout);
  Object.assign(state.nav, { level: test.level, category: 'test', topic: 0, type: 'mixed', difficulty: test.difficulty, sameDuration: false });
  startQuiz();
}

// The pop-up before a test: its name, the teacher-made tag, who made it, how many questions, the time for each. `start` runs on Start; `leave` on the arrow or Back.
function openTestStart(start, leave) {
  const test = state.testNow;
  const seconds = test.seconds || CONFIG.DIFFICULTIES.find((d) => d.id === test.difficulty).seconds;
  const body = el('div', { class: 'test-start' }, [
    el('p', { class: 'test-start-tag', text: t('testTag') }),
    el('ul', { class: 'test-start-list' }, [
      el('li', { text: t('testByLine', { name: test.teacher }) }),
      el('li', { text: t('testCountLine', { n: test.questions.length }) }),
      el('li', { text: t('testTimeLine', { n: seconds }) }),
    ]),
    ...(state.testTry ? [el('p', { class: 'test-start-note', text: t('mkTryNote') })] : []),
  ]);
  openModal({ title: test.name, body, buttons: [{ label: t('start'), primary: true, onClick: start }], onBack: leave, onDismiss: leave });
}
