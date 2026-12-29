/* js/menu-buttons.js - the topic, level, category and type buttons (with the gray "not finished" ones); menu start-up
   Provides: renderTopicButtons, renderCategoryButtons, renderTypeButtons, renderLevelGroups, appendAwlGroup, renderMenus, initMenus
   Needs: typeName, CONFIG, el, loadPref, state, $, t, getTopics, ICONS, hasRealQuizzes, showScreen, renderButtons,
          setSameDuration, openNextExercise, openCredits, setSmartBoard, openSettings, setMode, loadGameMode, loadGameLists, startQuiz, goNext,
          requestQuit, quizKeyDown, fitQuiz, achLoad, achTopicDone, isLevelLocked, isPartLocked, isTestGame, makerAfterTry, initAwl, renderAwlTopic, openAwl, awlBack, childBack, loadChild, childTopics, childPath */
'use strict';
/* =========================================================================
 * MENU BUTTONS (topic, level, category and question type buttons; the menus' start-up)
 * ========================================================================= */
// "Not finished" (grayed) buttons: a button is gray when the part behind it has no real questions yet AND the part it
// sits in has some. So only the FIRST button that leads to lorem ipsum is gray (a level like A2, A1 Grammar, an A1
// vocabulary theme without questions); inside such a part nothing is gray. See hasRealQuizzes() in questions.js.

// Topics depend on level + category: built each time the topic screen is shown (showScreen).
function renderTopicButtons() {
  if (renderAwlTopic()) return;   // the Academic Word List: its Stages and Rounds (js/awl.js)
  const { level, category } = state.nav;
  const categoryFinished = hasRealQuizzes(level, category);
  const store = achLoad();
  renderButtons($('#topic-buttons'), getTopics(state.nav).map((name, i) => ({
    id: i, label: name, lang: 'en', look: 'topic', done: achTopicDone(store, level, category, i), unfinished: categoryFinished && !hasRealQuizzes(level, category, i),
  })), (item) => {
    state.nav.topic = item.id;
    showScreen('type');
  });
  if (childPath(state.nav)) childTopics();
}

// Categories depend on the level: built each time the category screen is shown (showScreen) and when the language changes.
function renderCategoryButtons() {
  const level = state.nav.level;
  const levelFinished = !!level && hasRealQuizzes(level);
  renderButtons($('#category-buttons'), CONFIG.CATEGORIES.map((c) => ({
    ...c, label: t(`category.${c.id}`), look: 'category', unfinished: levelFinished && !hasRealQuizzes(level, c.id),
    locked: isPartLocked(level, c.id), lockLevel: level,   // a locked part (CONFIG.LOCKED_PARTS, js/dev-lock.js)
  })), (item) => {
    state.nav.category = item.id;
    showScreen('topic');
  });
}

// The question type names depend on the category (grammar): built each time the type screen is shown (showScreen) and when the language changes.
function renderTypeButtons() {
  renderButtons($('#type-buttons'), CONFIG.TYPES.map((x) => ({ ...x, label: typeName(x.id, state.nav.category), look: 'type' })), (item) => {
    state.nav.type = item.id;
    showScreen('difficulty');
  });
}

// The level buttons in their three groups (A, B, C), put into container; onPick(item) runs when a level is chosen (item.id = the level).
// Used by the main menu and by the Vocabulary screen (js/vocab-list.js).
function renderLevelGroups(container, onPick) {
  container.replaceChildren(...CONFIG.LEVEL_GROUPS.map((group) => {
    const grid = el('div', { class: 'grid' });
    renderButtons(grid, group.levels.map((l) => ({ id: l, label: l, sub: t(`levelName.${l}`), unfinished: !hasRealQuizzes(l), locked: isLevelLocked(l) })), onPick);
    // Each level button previews its own level color.
    [...grid.children].forEach((btn, i) => {
      btn.classList.add('level-btn');
      btn.style.setProperty('--chip', `var(--lvl-${group.levels[i]})`);
    });
    return el('div', { class: 'level-group' }, [el('h2', { class: 'level-group-title', text: t(`levelGroup.${group.id}`) }), grid]);
  }));
}

// The Academic Word List button in its own group under the levels (main menu only). Locked like a level (CONFIG.LOCKED_LEVELS).
function appendAwlGroup(container) {
  const grid = el('div', { class: 'grid' });
  renderButtons(grid, [{ id: CONFIG.AWL.level, label: CONFIG.AWL.level, sub: 'Academic Word List', lang: 'en', locked: isLevelLocked(CONFIG.AWL.level) }], openAwl);
  const btn = grid.firstChild;
  btn.classList.add('level-btn');
  btn.style.setProperty('--chip', 'var(--lvl-AWL)');
  btn.querySelector('small').append(el('em', { class: 'level-source', text: 'Coxhead (2000)' }));
  container.append(el('div', { class: 'level-group' }, [el('h2', { class: 'level-group-title', text: t('levelGroup.academic') }), grid]));
}

// The level and question type buttons (and the category buttons); built again when the language changes.
function renderMenus() {
  renderLevelGroups($('#level-buttons'), (item) => {
    state.nav.level = item.id;
    showScreen('category');
  });
  appendAwlGroup($('#level-buttons'));
  renderCategoryButtons();
  renderTypeButtons();
}

function initMenus() {
  initAwl();
  renderMenus();

  const sw = $('#same-duration-switch');
  setSameDuration(loadPref('lg-same-duration', '0') === '1', false);
  sw.addEventListener('change', () => setSameDuration(sw.checked));
  setSmartBoard(loadPref('lg-smartboard', '0') === '1', false);
  setMode(loadGameMode(), false);
  state.lists = loadGameLists();
  loadChild();

  const settingsBtn = $('#settings-btn');
  settingsBtn.innerHTML = ICONS.settings;
  settingsBtn.addEventListener('click', openSettings);

  document.querySelectorAll('[data-back]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (awlBack(btn.dataset.back) || childBack(btn.dataset.back)) return;
      showScreen(btn.dataset.back === 'difficulty' && isTestGame(state.nav) ? 'level' : btn.dataset.back);   // a test has no Difficulty screen
      if (state.testTry && btn.dataset.back === 'difficulty') makerAfterTry();   // the arrow of a try-out's results: back to the test maker
    });
  });

  $('#credits-btn').addEventListener('click', openCredits);
  $('#quiz-quit').addEventListener('click', requestQuit);
  $('#quiz-next').addEventListener('click', goNext);
  document.addEventListener('keydown', quizKeyDown);
  // the quiz size follows the window; not while typing (a tablet's keyboard also resizes the page)
  window.addEventListener('resize', () => { if (state.screen === 'quiz' && !(document.activeElement && document.activeElement.matches('input'))) fitQuiz(); });
  $('#results-next').addEventListener('click', openNextExercise);
  $('#results-retry').addEventListener('click', startQuiz);
  $('#results-tryback').addEventListener('click', () => { showScreen('level'); makerAfterTry(); });
}

