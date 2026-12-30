/* js/visit-count.js - counts a visit to the website with GoatCounter (no cookies, nothing kept in the browser, no script of
   theirs): one small request when the game starts. Off until CONFIG.GOATCOUNTER_URL holds the address.
   Provides: visitUrl, countVisit
   Needs: CONFIG, state */
'use strict';
/* =========================================================================
 * VISIT COUNT  (owner, 2026-12-30; the Privacy Notice says what is counted: keep them in step)
 * Sent: always the page "/" (never the address, so a teacher's #code stays here), the screen size, and only the site name
 * of the page the player came from. Not counted: the folder copy, localhost, Child Mode, automated browsers.
 * ========================================================================= */
// The address to ask for, or '' when this visit is not counted. env: { base, protocol, hostname, child, robot, referrer, screen }.
function visitUrl(env) {
  if (!env.base || !/^https?:$/.test(env.protocol) || ['localhost', '127.0.0.1'].includes(env.hostname) || env.child || env.robot) return '';
  let from = '';
  try {
    const referrer = new URL(env.referrer);
    if (referrer.hostname !== env.hostname) from = referrer.hostname;
  } catch (e) { /* no referrer */ }
  return `${env.base}?${new URLSearchParams({ p: '/', t: 'Verba', r: from, s: env.screen, rnd: String(Math.random()).slice(2, 8) })}`;
}

// Called once at start-up. A blocked or failed request changes nothing.
function countVisit() {
  const url = visitUrl({
    base: CONFIG.GOATCOUNTER_URL, protocol: location.protocol, hostname: location.hostname, child: state.child, robot: Boolean(navigator.webdriver),
    referrer: document.referrer, screen: `${window.screen.width},${window.screen.height},${window.devicePixelRatio || 1}`,
  });
  if (!url) return;
  const pixel = new Image();
  pixel.referrerPolicy = 'origin';
  pixel.src = url;
}
