/* js/move.js - bringing saved data from the old web address to verbagame.org
   Provides: MOVE_HOST, MOVE_HELPER, MOVE_KEY, MOVE_ASKED_KEY, takeMovedData, moveHopNeeded, moveOffered, startMove, moveButton
   Needs: el */
'use strict';
/* =========================================================================
 * MOVE  (owner, 2026-12-30; docs/DECISIONS.md "Moving data from the old address")
 * A browser keeps saved data for one web address only. A small page at the old address (MOVE_HELPER, its own repository "verba-move")
 * reads the "lg-" entries there and comes back with them after "#move=". They are taken only when THIS tab asked for them.
 * The first visit makes that trip by itself, before anything is shown (once); Settings has a button for a second try.
 * The data stays in the address after "#", which is never sent to a server.
 * ========================================================================= */
const MOVE_HOST = 'verbagame.org';                                  // only here is the old data fetched
const MOVE_HELPER = 'https://ahmetkaans.github.io/verba-move/';     // on the old address's origin, so it can read the old data
const MOVE_KEY = 'lg-move';                                         // 'tried': went once; 'done': the data came; 'none': there was none
const MOVE_ASKED_KEY = 'lg-move-asked';                             // sessionStorage: this tab went to fetch

// Run as soon as this file loads, BEFORE any file reads a saved setting.
function takeMovedData() {
  if (!location.hash.startsWith('#move=')) return;
  const value = location.hash.slice('#move='.length);
  history.replaceState(history.state, '', location.pathname + location.search);
  try {
    if (sessionStorage.getItem(MOVE_ASKED_KEY) !== '1') return;   // a link made by someone else changes nothing
    sessionStorage.removeItem(MOVE_ASKED_KEY);
    if (value === 'none') {
      localStorage.setItem(MOVE_KEY, 'none');
    } else {
      Object.entries(JSON.parse(decodeURIComponent(value))).forEach(([key, text]) => {
        if (key.startsWith('lg-') && typeof text === 'string') localStorage.setItem(key, text);
      });
      localStorage.setItem(MOVE_KEY, 'done');
    }
  } catch (e) { /* broken data or no storage: the Settings button can try again */ }
}

// The trip made by itself: on the new address, never tried and nothing played here. Not with "#..." in the address (a teacher's
// link would lose its code). False when nothing can be saved, so it can never go round and round.
function moveHopNeeded(host = location.hostname) {
  if (host !== MOVE_HOST || location.hash) return false;
  try {
    return !localStorage.getItem(MOVE_KEY) && !localStorage.getItem('lg-history');
  } catch (e) {
    return false;
  }
}

// "replace": Back never returns to the trip. Nothing goes if the two notes cannot be written.
function startMove() {
  try {
    sessionStorage.setItem(MOVE_ASKED_KEY, '1');
    localStorage.setItem(MOVE_KEY, 'tried');
  } catch (e) { return; }
  location.replace(MOVE_HELPER);
}

takeMovedData();
if (moveHopNeeded()) startMove();

// The second try, on the Settings page: offered on the new address until the data has come.
function moveOffered() {
  return location.hostname === MOVE_HOST && localStorage.getItem(MOVE_KEY) !== 'done';
}

// The button of the Settings card.
function moveButton(label) {
  const button = el('button', { type: 'button', class: 'pill firm', text: label });
  button.addEventListener('click', startMove);
  return el('div', { class: 'actions' }, [button]);
}
