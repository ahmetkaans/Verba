/* js/choice.js - the question screens, part 1: Multiple Choice and True or False (the RENDERERS section continues in fill.js and match.js)
   Provides: renderChoiceButtons, pointsRight, pointsWrong, choicePoints, submitChoice, renderMC, renderTF
   Needs: CONFIG, el, questionNodes, state, submitAnswer, tfLabels, isTestGame */
'use strict';
/* =========================================================================
 * RENDERERS (one per question type)
 * ========================================================================= */
function renderChoiceButtons(area, labels, correctIndex, onPick, extraClass = '') {
  const wrap = el('div', { class: `options ${extraClass}`.trim() });
  labels.forEach((label, i) => {
    const btn = el('button', { class: 'option', text: label });
    btn.addEventListener('click', () => {
      if (state.quiz.answered) return;
      const correct = i === correctIndex;
      btn.classList.add(correct ? 'is-correct' : 'is-wrong');
      wrap.children[correctIndex].classList.add('is-correct');
      onPick(correct, label);
    });
    wrap.append(btn);
  });
  area.append(wrap);
}

// What a right answer earns: CONFIG.POINTS_CORRECT (8 questions make 100). In a teacher-made test (any number of questions, 3 to 20) every question is worth
// SCORE_MAX / questions, so a perfect test is always 100 (js/test-play.js). A wrong answer costs the same share of POINTS_INCORRECT.
function pointsRight() {
  return isTestGame(state.nav) ? CONFIG.SCORE_MAX / state.quiz.questions.length : CONFIG.POINTS_CORRECT;
}

function pointsWrong() {
  return (CONFIG.POINTS_INCORRECT * pointsRight()) / CONFIG.POINTS_CORRECT;
}

// Points for multiple choice / true or false / fill: +pointsRight() or −pointsWrong().
function choicePoints(correct) {
  return correct ? pointsRight() : -pointsWrong();
}

function submitChoice(correct, label) {
  submitAnswer(correct ? 'correct' : 'incorrect', label, choicePoints(correct));
}

function renderMC(q, area) {
  area.append(el('p', { class: 'prompt' }, questionNodes(q.prompt)));
  renderChoiceButtons(area, q.options, q.answer, submitChoice);
}

function renderTF(q, area) {
  // Grammar: the sentence alone is not a question, so a line says what to decide. English, like the two buttons.
  if (q.grammar) area.append(el('p', { class: 'instructions', lang: 'en', text: 'Is this sentence right?' }));
  area.append(el('p', { class: 'prompt' }, questionNodes(q.prompt)));
  renderChoiceButtons(area, tfLabels(q), q.answer ? 0 : 1, submitChoice, 'two');
}

