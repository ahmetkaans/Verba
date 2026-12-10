/* js/games-list-ui.js - the "+" / "-" button of a difficulty card and the notification bar (teacher mode, build plan step 3)
   Provides: NOTE_MS, noteTimer, gameInList, gameAddButton, refreshGameAddButton, toggleGameInList, refreshResultsAdd, initResultsAdd, showNote, hideNote
   Needs: CONFIG, ICONS, el, $, t, state, gameKey, gameStatus, addGame, removeGame, saveGameLists */
'use strict';
/* =========================================================================
 * GAMES LIST SCREENS  (owner's mock-ups 1 and 6, 2026-12-09: docs/ROADMAP_TEACHER_MODE.md)
 * The round "+" in the top right of a difficulty card adds exactly that game to "My playlist" (state.lists.mine); a game on the list shows "-",
 * which takes it off again. Cards of a game that cannot be played (no real questions yet, a locked part) have no button. A full list (20 games)
 * keeps the button visible but dimmed (aria-disabled); pressing it only says so. Every change is saved at once and tells the player in the
 * notification bar: a small dark bar at the top, 4 seconds, with a thin line that drains; with "reduce motion" it fades instead of sliding.
 * The bar sits above the pop-up backdrop (css/games-list.css). Undo is only offered after a row is removed inside the list pop-up (a later step).
 * ========================================================================= */
const NOTE_MS = 4000;
let noteTimer = null;

function gameInList(key) {
  return state.lists.mine.keys.includes(key);
}

// The "+" / "-" button of one difficulty card (nav: the quiz the card starts). null when that game cannot be played.
function gameAddButton(nav) {
  const key = gameKey(nav);
  if (!key || gameStatus(key) !== 'ok') return null;
  const btn = el('button', { type: 'button', class: 'icon-btn add-game', 'data-game-key': key });
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleGameInList(key);
    document.querySelectorAll('.add-game').forEach(refreshGameAddButton);   // every card: the 20th game dims the other "+" buttons
  });
  refreshGameAddButton(btn);
  return btn;
}

// Sets the look and the label from the real list (also used for every card after a change elsewhere).
function refreshGameAddButton(btn) {
  const key = btn.dataset.gameKey;
  const on = gameInList(key);
  const full = !on && state.lists.mine.keys.length >= CONFIG.GAMES_LIST_MAX;
  btn.classList.toggle('is-added', on);
  btn.classList.toggle('is-full', full);
  btn.setAttribute('aria-disabled', String(full));
  btn.setAttribute('aria-label', t(on ? 'gameRemoveLabel' : 'gameAddLabel'));
  btn.title = btn.getAttribute('aria-label');
  btn.innerHTML = ICONS[on ? 'minus' : 'plus'];
}

// Adds the game, or takes it off when it is on the list; saves; tells the player. Returns 'added', 'removed' or 'full'.
function toggleGameInList(key) {
  const list = state.lists.mine;
  if (gameInList(key)) {
    state.lists.mine = removeGame(list, key).list;
    saveGameLists(state.lists);
    showNote(t('noteRemoved'));
    return 'removed';
  }
  const r = addGame(list, key);
  if (r.result === 'added') {
    state.lists.mine = r.list;
    saveGameLists(state.lists);
    showNote(t('noteAdded'));
    return 'added';
  }
  showNote(t('noteFull', { n: CONFIG.GAMES_LIST_MAX }));
  return 'full';
}

// Teacher mode only: the plain line on the results screen under the buttons, "+ Add to My playlist" / "- Remove from My playlist", for the game
// just played (owner's mock-up 3, variant J). A student never sees it; a game that cannot be played again has none.
function refreshResultsAdd() {
  const btn = $('#results-add');
  const key = gameKey(state.nav);
  btn.hidden = state.mode !== 'teacher' || !key || gameStatus(key) !== 'ok';
  if (!btn.hidden) btn.textContent = t(gameInList(key) ? 'resultsRemove' : 'resultsAdd');
}

function initResultsAdd() {
  $('#results-add').addEventListener('click', () => {
    toggleGameInList(gameKey(state.nav));
    refreshResultsAdd();
  });
}

// The notification bar. onUndo (optional) adds an Undo button. A new message replaces the old one.
function showNote(text, onUndo) {
  hideNote();
  const bar = el('div', { class: 'note-bar', role: 'status', id: 'note-bar' }, [el('span', { text })]);
  if (onUndo) {
    const undo = el('button', { type: 'button', class: 'note-undo', text: t('noteUndo') });
    undo.addEventListener('click', () => { hideNote(); onUndo(); });
    bar.append(undo);
  }
  bar.append(el('i', { class: 'note-drain', style: `animation-duration: ${NOTE_MS}ms` }));
  document.body.append(bar);
  noteTimer = setTimeout(hideNote, NOTE_MS);
}

function hideNote() {
  clearTimeout(noteTimer);
  const bar = document.getElementById('note-bar');
  if (bar) bar.remove();
}
