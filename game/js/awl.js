/* js/awl.js - the Academic Word List section: its Rounds, the Stage and Round pages, the Back way, the menu tree steps and the next quiz
   Provides: isAwl, AWL_ROUNDS, initAwl, awlTopicName, difficultiesFor, questionsPerQuiz, renderAwlTopic, openAwl, awlBack, awlCrumb,
             awlTreeSteps, awlNext
   Needs: GAME_DATA, QUESTION_BANK, GLOSSARY, CONFIG, el, state, $, t, renderButtons, showScreen */
'use strict';
/* =========================================================================
 * ACADEMIC WORD LIST  (owner, 2026-12-29: Stage = sublist, Round = set; a Round is one mixed quiz of 10, Easy or Hard)
 * The section is the level "AWL", which is not in CONFIG.LEVELS: the level lists (Word list, Dictionary, Test maker) stay as they are.
 * state.nav.topic is the Round's place in AWL_ROUNDS; state.awlStage is the Stage whose Rounds are shown (null = the Stage page).
 * ========================================================================= */
const isAwl = (nav) => nav.level === CONFIG.AWL.level;
const AWL_ROUNDS = [];   // [{ stage, round }] in order, filled by initAwl()

// The Round's name in the History and the playlist (not translated, like the theme names).
function awlTopicName(r) {
  return `Stage ${r.stage} · Round ${r.round}`;
}

// Puts the Rounds into the question bank and the meanings into the glossary, under the level "AWL".
function initAwl() {
  const keys = Object.keys(GAME_DATA.awl.rounds).map((k) => k.split('.').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  keys.forEach(([stage, round], i) => {
    AWL_ROUNDS.push({ stage, round });
    const data = GAME_DATA.awl.rounds[`${stage}.${round}`];
    Object.keys(CONFIG.AWL.seconds).forEach((d) => { QUESTION_BANK[`${CONFIG.AWL.level}|${CONFIG.AWL.category}|${i}|${CONFIG.AWL.type}|${d}`] = data[d]; });
  });
  GLOSSARY[CONFIG.AWL.level] = GAME_DATA.awl.meanings;
}

// The difficulties of a quiz: AWL has only its own two, with its own times.
function difficultiesFor(nav) {
  if (!isAwl(nav)) return CONFIG.DIFFICULTIES;
  return CONFIG.DIFFICULTIES.filter((d) => d.id in CONFIG.AWL.seconds).map((d) => ({ ...d, seconds: CONFIG.AWL.seconds[d.id] }));
}

function questionsPerQuiz(nav) {
  return isAwl(nav) ? CONFIG.AWL.questions : CONFIG.QUESTIONS_PER_QUIZ;
}

// The topic screen inside AWL: the Stages, or the Rounds of the chosen Stage. The title keeps data-i18n, so a language change follows.
function renderAwlTopic() {
  const screen = $('#screen-topic');
  const title = screen.querySelector('h1');
  const grid = $('#topic-buttons');
  screen.querySelector('.awl-note')?.remove();
  const stage = isAwl(state.nav) ? state.awlStage : null;
  title.dataset.i18n = !isAwl(state.nav) ? 'topicTitle' : stage ? 'awlChooseRound' : 'awlChooseStage';
  title.textContent = t(title.dataset.i18n);
  if (!isAwl(state.nav)) return false;
  if (!stage) {
    grid.before(el('p', { class: 'awl-note', text: t('awlNote') }));
    const stages = [...new Set(AWL_ROUNDS.map((r) => r.stage))];
    renderButtons(grid, stages.map((n) => ({ id: n, label: t('awlStage', { n }), look: 'topic' })), (item) => {
      state.awlStage = item.id;
      showScreen('topic');
    });
  } else {
    const rounds = AWL_ROUNDS.map((r, i) => ({ ...r, id: i })).filter((r) => r.stage === stage);
    renderButtons(grid, rounds.map((r) => ({ id: r.id, label: t('awlRound', { n: r.round }), look: 'topic' })), (item) => {
      state.nav.topic = item.id;
      state.nav.type = CONFIG.AWL.type;
      showScreen('difficulty');
    });
  }
  return true;
}

// The AWL button of the main menu.
function openAwl() {
  state.awlStage = null;
  Object.assign(state.nav, { level: CONFIG.AWL.level, category: CONFIG.AWL.category, topic: null, type: null, difficulty: null });
  showScreen('topic');
}

// The Back arrow inside AWL; true when it was handled here (there is no Category and no Question type page).
function awlBack(target) {
  if (!isAwl(state.nav)) return false;
  if (target === 'type') {                               // Difficulty -> the Rounds of this Round's Stage
    state.awlStage = AWL_ROUNDS[state.nav.topic].stage;
    showScreen('topic');
  } else if (target === 'category') {                    // Rounds -> Stages -> main menu
    if (state.awlStage) { state.awlStage = null; showScreen('topic'); } else showScreen('level');
  } else return false;
  return true;
}

// The path line: AWL · Stage · Round · Difficulty, as far as it is chosen.
function awlCrumb() {
  const nav = state.nav;
  const round = state.screen === 'topic' ? null : AWL_ROUNDS[nav.topic];
  const stage = state.screen === 'topic' ? state.awlStage : round.stage;
  const parts = [state.screen === 'quiz' ? null : CONFIG.AWL.level, stage ? t('awlStage', { n: stage }) : null, round ? t('awlRound', { n: round.round }) : null,
    state.screen === 'results' && nav.difficulty ? t(`difficulty.${nav.difficulty}`) : null];
  return parts.filter(Boolean).join(' · ');
}

// The menu tree inside AWL: Level, Stage, Round, Difficulty.
function awlTreeSteps() {
  const screen = state.screen;
  const round = screen === 'topic' ? null : AWL_ROUNDS[state.nav.topic];
  const stage = round ? round.stage : state.awlStage;
  const toStages = () => { state.awlStage = null; showScreen('topic'); };
  const toRounds = () => { state.awlStage = stage; showScreen('topic'); };
  const difficulty = ['quiz', 'results'].includes(screen) && state.nav.difficulty ? t(`difficulty.${state.nav.difficulty}`) : null;
  const current = screen === 'topic' ? (state.awlStage ? 2 : 1) : 3;
  return [
    { cap: t('step.level'), value: CONFIG.AWL.level, onClick: () => showScreen('level') },
    { cap: t('awlStageStep'), value: stage ? t('awlStage', { n: stage }) : null, onClick: toStages },
    { cap: t('awlRoundStep'), value: round ? t('awlRound', { n: round.round }) : null, onClick: toRounds },
    { cap: t('step.difficulty'), value: difficulty, onClick: () => { if (screen !== 'difficulty') showScreen('difficulty'); } },
  ].map((s, i) => ({ ...s, chosen: i < current || Boolean(s.value), current: i === current }));
}

// The quiz after `nav`: Easy -> Hard -> the next Round (into the next Stage); null after the very last one.
function awlNext(nav) {
  const [first, second] = Object.keys(CONFIG.AWL.seconds);
  if (nav.difficulty === first) return { nav: { ...nav, difficulty: second } };
  return nav.topic < AWL_ROUNDS.length - 1 ? { nav: { ...nav, topic: nav.topic + 1, difficulty: first } } : null;
}
