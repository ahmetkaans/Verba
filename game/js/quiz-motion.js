/* js/quiz-motion.js - how the question screen moves when an answer appears and when the next question comes
   Provides: QUIZ_EASE, quizSideBySide, quizCardPlace, quizSlideCard, quizAnswerArrives, quizLeaving
   Needs: CONFIG, $, prefersReducedMotion */
'use strict';
/* =========================================================================
 * QUIZ MOTION
 * ========================================================================= */
// Only the looks: the quiz itself never waits for an animation. With "reduce motion" nothing moves (the scroll is instant).
const QUIZ_EASE = 'cubic-bezier(0.22, 0.8, 0.24, 1)';

// Wide screens put the explanation beside the question: the same rule as in css/quiz.css
function quizSideBySide() {
  return window.matchMedia('(min-width: 800px) and (orientation: landscape)').matches;
}

// Where the question card is now (call before the screen changes)
function quizCardPlace() {
  const card = $('#quiz-question');
  return { rect: card.getBoundingClientRect(), width: card.offsetWidth };
}

// The card glides from where it was to where it is now. Rects are screen pixels; inside the zoomed quiz (fitQuiz) CSS pixels differ.
function quizSlideCard(from, delay = 0) {
  const card = $('#quiz-question');
  const to = card.getBoundingClientRect();
  const zoom = Number($('#screen-quiz').style.zoom) || 1;
  if (Math.abs(from.left - to.left) < 1 && Math.abs(from.width - to.width) < 1) return;
  card.animate([
    { transform: `translateX(${(from.left - to.left) / zoom}px)`, width: `${from.width / zoom}px` },
    { transform: 'none', width: `${to.width / zoom}px` },
  ], { duration: CONFIG.QUIZ_MOTION.SLIDE_MS, delay, easing: QUIZ_EASE, fill: 'backwards' });
}

// The explanation and Next have just been shown. place = quizCardPlace() from before. Wide screens: the card slides to the left and they
// come in from the right. Elsewhere they rise from below, and the page scrolls to them.
function quizAnswerArrives(place) {
  const m = CONFIG.QUIZ_MOTION;
  const fb = $('#quiz-feedback');
  const next = $('#quiz-next');
  $('#screen-quiz').style.setProperty('--card-w', `${place.width}px`);   // the card keeps this width beside the explanation
  const still = prefersReducedMotion();
  if (!quizSideBySide()) next.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'nearest' });
  if (still) return;
  const side = quizSideBySide();
  if (side) quizSlideCard(place.rect);
  const from = side ? `translateX(${m.SIDE_PX}px)` : `translateY(${m.RISE_PX}px)`;
  const delay = side ? m.IN_DELAY_MS : m.PHONE_IN_DELAY_MS;
  [fb, next].forEach((node, i) => node.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }],
    { duration: m.IN_MS, delay: delay + i * m.NEXT_DELAY_MS, easing: QUIZ_EASE, fill: 'backwards' }));
}

// Call before the next question is drawn, while the explanation still shows; it returns what to call after drawing. The new question is
// there at once: a copy of the old explanation and Next fades away over it, the card slides back, and the new text fades in.
function quizLeaving() {
  const fb = $('#quiz-feedback');
  if (fb.hidden || prefersReducedMotion()) return () => {};
  const m = CONFIG.QUIZ_MOTION;
  const side = quizSideBySide();
  const card = quizCardPlace();
  const old = [fb, $('#quiz-next')].map((node) => {
    const rect = node.getBoundingClientRect();
    const copy = node.cloneNode(true);
    copy.removeAttribute('id');
    return { copy, x: rect.left + window.scrollX, y: rect.top + window.scrollY, width: node.offsetWidth };
  });
  return () => {
    const screen = $('#screen-quiz');
    const base = screen.getBoundingClientRect();
    const zoom = Number(screen.style.zoom) || 1;
    old.forEach(({ copy, x, y, width }) => {
      copy.classList.add('quiz-leaving');
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      copy.style.left = `${(x - base.left - window.scrollX) / zoom}px`;
      copy.style.top = `${(y - base.top - window.scrollY) / zoom}px`;
      copy.style.width = `${width}px`;
      screen.append(copy);
      copy.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: side ? 'none' : `translateY(${m.SINK_PX}px)` }],
        { duration: m.OUT_MS, easing: 'ease-in', fill: 'forwards' });
      setTimeout(() => copy.remove(), m.OUT_MS);
    });
    if (side) quizSlideCard(card.rect, m.OUT_MS / 2);
    else if (window.scrollY) window.scrollTo({ top: 0, behavior: 'smooth' });
    [...$('#quiz-question').children].forEach((node) => node.animate([{ opacity: 0 }, { opacity: 1 }],
      { duration: m.TEXT_MS, delay: m.TEXT_DELAY_MS, fill: 'backwards' }));
  };
}
