/* js/page-swap.js - the page change animation: the old page leaves, then the parts of the new one pop in one by one
   Provides: pageSwapLeave, pageSwapArrive
   Needs: CONFIG, $ */
'use strict';
/* =========================================================================
 * PAGE SWAP  (owner's choice "H, tuned", 2026-12-25; docs/DESIGN.md "Page changes")
 * showScreenRaw() calls pageSwapLeave() before it switches and pageSwapArrive() after. The switch itself stays instant,
 * so a tap is never ignored: what fades out is a copy of the old page that can't be touched. Never into or out of a quiz.
 * ========================================================================= */
// Call before the screen changes. Returns what pageSwapArrive() needs, or null when there is nothing to animate.
function pageSwapLeave(name) {
  document.querySelectorAll('.page-ghost').forEach((g) => g.remove());
  const old = document.querySelector('#app > .screen:not([hidden])');
  if (!old || old.id === `screen-${name}` || name === 'quiz' || old.id === 'screen-quiz') return null;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const rect = old.getBoundingClientRect();
  const ghost = old.cloneNode(true);   // it keeps its ids for the CSS; it sits after the real page, so lookups find the real one
  ghost.classList.replace('screen', 'page-ghost');
  ghost.querySelectorAll('[name]').forEach((node) => node.removeAttribute('name')); // a copied radio must not uncheck the real one
  ghost.setAttribute('aria-hidden', 'true');
  ghost.inert = true;
  Object.assign(ghost.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px` });
  ghost.style.setProperty('--accent', getComputedStyle(old).getPropertyValue('--accent'));
  return { ghost, top: rect.top };
}

// Call after the screen changed. The new page's parts are read on the next frame, when its lists are filled.
function pageSwapArrive(swap) {
  if (!swap) return;
  const { OUT_MS, IN_MS, STEP_MS, MAX_STEPS } = CONFIG.PAGE_SWAP;
  const { ghost, top } = swap;
  document.body.classList.add('page-swaps');   // from now on this replaces the plain rise of a screen
  document.body.append(ghost);
  const bar = $('#topbar');
  if (!bar.hidden) ghost.style.clipPath = `inset(${Math.max(0, bar.getBoundingClientRect().bottom - top)}px 0 0 0)`; // never over the top bar
  ghost.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.97)' }], { duration: OUT_MS, easing: 'ease-in', fill: 'forwards' });
  setTimeout(() => ghost.remove(), OUT_MS);
  requestAnimationFrame(() => {
    const screen = document.querySelector('#app > .screen:not([hidden])');
    const parts = [...screen.children]
      .flatMap((c) => (c.matches('#level-buttons, .grid') ? [...c.children] : [c]))
      .filter((c) => c.offsetWidth > 1);
    parts.forEach((part, i) => part.animate(
      [{ opacity: 0, transform: 'translateY(8px) scale(0.94)' }, { opacity: 1, transform: 'none' }],
      { duration: IN_MS, delay: OUT_MS + Math.min(i, MAX_STEPS) * STEP_MS, easing: 'cubic-bezier(.34, 1.3, .64, 1)', fill: 'backwards' }));
  });
}
