/* js/achievements.js - achievements: the pop-up (Steam style), the page (a link on the History screen) and the hooks the rest of the game calls
   Provides: ACH_PENDING, achAudio, achTimer, achEarnedAt, achSoundPlay, achSecretCard, achToastCard, achGain, achDate, achRow, achEvent, achQuizFinished, achFocusSize, achToast, achFlush, achVisible, achCountText, refreshAchLink, renderAchievements, openAchievements, initAchievements
   Needs: CONFIG, state, sound, $, el, t, ICONS, showScreen, quizIsReal, ACH_LIST, ACH_GROUPS, achLoad, achSave, achPlayFromQuiz, achApplyPlay, achEarnOne */
'use strict';
/* =========================================================================
 * ACHIEVEMENTS SCREEN  (roadmap item 16; the approved mock-up, owner 2026-12-10)
 *  - The pop-up: a dark card slides in at the bottom right of the results screen (never during a quiz), a shine crosses the icon, then it fades.
 *    At most CONFIG.ACH_TOAST_MAX show; the rest is a button "and n more" that adds the next ones UNDER the ones already shown. It never takes
 *    the keyboard focus, never blocks a tap, and plays the achievement sound (not when the game is muted).
 *  - An achievement earned during a quiz (Second Chance) waits in ACH_PENDING until the results screen.
 *  - The page: reached by the "Achievements" row on the History screen; the Teacher mode group shows only in Teacher mode (or once earned).
 * ========================================================================= */
const ACH_PENDING = [];   // ids earned during a quiz, shown when the results screen opens
let achAudio = null;
let achTimer = 0;

const achEarnedAt = (store, a) => store.earned[a.id] || null;

// The achievements this player sees: the Teacher mode ones only in Teacher mode, or once earned.
function achVisible(store) {
  return ACH_LIST.filter((a) => !a.teacher || state.mode === 'teacher' || store.earned[a.id]);
}

function achCountText(store = achLoad()) {
  const list = achVisible(store);
  return t('achLinkCount', { a: list.filter((a) => store.earned[a.id]).length, n: list.length });
}

// ---- the pop-up ----
function achSoundPlay() {
  if (sound.muted) return;
  try {
    if (!achAudio) achAudio = new Audio(CONFIG.ACH_SOUND);
    achAudio.currentTime = 0;
    const p = achAudio.play();
    if (p && p.catch) p.catch(() => {});   // a browser may refuse a sound nobody asked for: no sound, no error
  } catch (e) { /* no sound */ }
}

// A hidden achievement (owner's design A, 2026-12-10): it slides in as "?????" with a "?" icon, then the icon turns into a trophy and the real
// name and tagline fade in. Gold frame and icon, whatever the level. The "?????" copy is hidden from screen readers; they read the real words.
function achSecretCard(id, delay) {
  const words = (name, tag, cls) => el('div', { class: cls }, [
    el('div', { class: 'ach-toast-kicker', text: t('achUnlockedSecret') }),
    el('div', { class: 'ach-toast-name', text: name }),
    el('div', { class: 'ach-toast-tag', text: tag }),
  ]);
  const icon = el('span', { class: 'ach-toast-icon' }, [el('span', { class: 'ach-q' }), el('span', { class: 'ach-tr' })]);
  icon.firstChild.innerHTML = ICONS.questionMark;
  icon.lastChild.innerHTML = ICONS.trophy;
  const mask = words(t('achHidden'), t('achHidden'), 'ach-mask');
  mask.setAttribute('aria-hidden', 'true');
  return el('div', { class: 'ach-toast is-secret', style: `animation-delay:${delay}s;--d:${delay}s` }, [
    icon,
    el('div', { class: 'ach-words' }, [mask, words(t(`ach.${id}.name`), t(`ach.${id}.tag`), 'ach-real')]),
  ]);
}

function achToastCard(id, delay, store) {
  if (ACH_LIST.find((a) => a.id === id).hidden) return achSecretCard(id, delay);
  const lv = store.lv[id];   // the level it was earned in colors the frame and the icon (none: the screen's own color)
  const card = el('div', { class: 'ach-toast', style: `animation-delay:${delay}s${lv ? `;--accent:var(--lvl-${lv})` : ''}` }, [
    el('span', { class: 'ach-toast-icon' }),
    el('div', {}, [
      el('div', { class: 'ach-toast-kicker', text: t('achUnlocked') }),
      el('div', { class: 'ach-toast-name', text: t(`ach.${id}.name`) }),
      el('div', { class: 'ach-toast-tag', text: t(`ach.${id}.tag`) }),
    ]),
  ]);
  card.firstChild.innerHTML = ICONS.trophy;
  return card;
}

// Shows the ids (at most CONFIG.ACH_TOAST_MAX; the rest behind a button that adds them under the ones shown). first: the sound plays.
function achToast(ids, first = true) {
  const box = $('#ach-toasts');
  if (!box || !ids.length) return;
  const old = [...box.querySelectorAll('.ach-toast')];
  const before = old.map((e) => e.getBoundingClientRect().top);
  box.querySelector('.ach-toast-more')?.remove();
  const store = achLoad();
  ids.slice(0, CONFIG.ACH_TOAST_MAX).forEach((id, i) => box.append(achToastCard(id, i * 0.12, store)));
  const rest = ids.slice(CONFIG.ACH_TOAST_MAX);
  if (rest.length) {
    const more = el('button', { type: 'button', class: 'ach-toast-more', text: t('achMore', { n: rest.length }) });
    more.addEventListener('click', () => { achSoundPlay(); achToast(rest, false); });
    box.append(more);
  }
  // the cards already shown glide up to make room (not with "reduce motion")
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    old.forEach((e, i) => {
      const dy = before[i] - e.getBoundingClientRect().top;
      if (dy && e.animate) e.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.8,.3,1)' });
    });
  }
  if (first) achSoundPlay();
  clearTimeout(achTimer);
  const hold = rest.length ? CONFIG.ACH_TOAST_MORE_MS : CONFIG.ACH_TOAST_MS;
  achTimer = setTimeout(() => {
    box.querySelectorAll('.ach-toast, .ach-toast-more').forEach((e) => e.classList.add('is-out'));
    achTimer = setTimeout(() => box.replaceChildren(), CONFIG.ACH_TOAST_OUT_MS);
  }, hold);
}

// Newly earned ids: shown now, or kept until the results screen when a quiz is on.
function achGain(ids) {
  if (!ids.length) return;
  if (state.screen === 'quiz') ACH_PENDING.push(...ids);
  else achToast(ids);
}

function achFlush() {
  if (!ACH_PENDING.length) return;
  const order = (id) => ACH_LIST.findIndex((a) => a.id === id);
  achToast(ACH_PENDING.splice(0).sort((x, y) => order(x) - order(y)));   // in the order of the page
}

// ---- hooks: the rest of the game calls these ----
// A one-time event (Word list opened, credits opened, ...). Never throws: an achievement must not break the game.
function achEvent(id, level = null) {
  try {
    const store = achLoad();
    if (!achEarnOne(store, id, Date.now(), level)) return;
    achSave(store);
    achGain([id]);
  } catch (e) { /* ignore */ }
}

// Called by showResults() once per finished quiz: counts it and shows what it earned (plus what waited during the quiz).
function achQuizFinished() {
  try {
    const quiz = state.quiz;
    if (!quiz || quiz.achDone) return;
    quiz.achDone = true;
    if (state.testTry) {   // a try-out counts for nothing, except Test Pilot (a try-out played to the end)
      if (!quiz.over) achEvent('testPilot', state.nav.level);
      achFlush();
      return;
    }
    let ids = [];
    if (quizIsReal(state.nav)) {
      const store = achLoad();
      ids = achApplyPlay(store, achPlayFromQuiz(quiz, state.nav));
      achSave(store);
    }
    ACH_PENDING.push(...ids);
    achFlush();
  } catch (e) { /* ignore */ }
}

// Words you missed calls this after every save of its list: its biggest size, and Clean Slate (emptied after 10 words).
function achFocusSize(n) {
  try {
    const store = achLoad();
    if (n > store.peak) { store.peak = n; achSave(store); }
    if (n === 0 && store.peak >= CONFIG.ACH_CLEAN_SLATE_WORDS) achEvent('cleanSlate');
  } catch (e) { /* ignore */ }
}

// ---- the page ----
const achDate = (at) => {
  try {
    return new Intl.DateTimeFormat(state.lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(at));
  } catch (e) { return new Date(at).toLocaleDateString(); }
};

function achRow(a, store) {
  const at = achEarnedAt(store, a);
  const masked = a.hidden && !at;
  const lv = at ? store.lv[a.id] : null;   // an earned trophy wears the color of the level it was earned in
  const row = el('li', { class: `ach-row ${at ? 'is-earned' : 'is-locked'}${masked ? ' is-hidden' : ''}`, ...(lv ? { style: `--accent:var(--lvl-${lv})` } : {}) }, [
    el('span', { class: 'ach-icon', 'aria-hidden': 'true' }),
    el('div', {}, [
      el('div', { class: 'ach-name', text: masked ? t('achHidden') : t(`ach.${a.id}.name`) }),
      el('div', { class: 'ach-tag', text: masked ? t('achHidden') : t(`ach.${a.id}.tag`) }),
      ...(at ? [el('div', { class: 'ach-date', text: achDate(at) })] : []),
    ]),
  ]);
  row.firstChild.innerHTML = masked ? ICONS.questionMark : ICONS.trophy;
  return row;
}

function renderAchievements() {
  const store = achLoad();
  const list = achVisible(store);
  const earned = list.filter((a) => store.earned[a.id]).length;
  $('#ach-count').textContent = `${earned} / ${list.length} ${t('achEarned')}`;
  $('#ach-bar-fill').style.width = `${list.length ? (earned / list.length) * 100 : 0}%`;
  const box = $('#ach-list');
  box.replaceChildren();
  ACH_GROUPS.forEach((g) => {
    const rows = list.filter((a) => a.group === g);
    if (!rows.length) return;
    box.append(el('h2', { class: 'ach-group', text: t(`achGroup.${g}`) }), el('ul', { class: 'ach-rows' }, rows.map((a) => achRow(a, store))));
  });
}

function openAchievements() {
  renderAchievements();
  showScreen('achievements');
}

// The "Achievements  8 / 26" row on the History screen.
function refreshAchLink() {
  const link = $('#history-ach-count');
  if (link) link.textContent = achCountText();
}

function initAchievements() {
  $('#history-ach').addEventListener('click', openAchievements);
  $('#ach-back').addEventListener('click', () => { refreshAchLink(); showScreen('history'); });
  $('#history-ach-icon').innerHTML = ICONS.trophy;
  achLoad();   // the first start: trophies for the plays already in the History are given silently (js/achievements-data.js)
}
