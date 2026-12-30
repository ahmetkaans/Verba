/* js/init.js - start-up: the order in which the parts are started
   Provides: (none)
   Needs: initLanguage, recordInterruptedQuiz, wasReloaded, openReloadNotice, welcomeNeeded, openWelcome, openWelcomeNotice, refreshWelcome, initWhatsNew, applyStaticTexts, initSound, initTheme, showScreen, initMenus, initTree,
          initHistory, initVocab, initAchievements, initDictionary, initGamesList, takeLinkCode, openPendingLinkCode, openMakerResume, $, WELCOME, state, initSettings, initViewPills, initModal, initBrowserHistory, initButtonRipple, openingPlay, initWebApp, initAccount, countVisit */
'use strict';
/* =========================================================================
 * INIT
 * ========================================================================= */
initLanguage();
state.pendingLinkCode = takeLinkCode(); // a teacher's link (page address + #482913): read once, the address is cleaned (js/games-teacher.js)
recordInterruptedQuiz(); // every leftover "quiz in progress" note (a reload, a closed tab or browser) becomes a quit play in the history
// The welcome pop-up (first visit, or not finished yet) comes before the reload notice and instead of it. Both open before initTheme.
if (welcomeNeeded()) { if (state.pendingLinkCode) openWelcomeNotice(); else openWelcome(); } // a link on the first visit: a two-language note comes first
else if (wasReloaded()) openReloadNotice();
initTheme();
initSound();
initMenus();
initModal();
initTree();
initHistory();
initVocab();
initAchievements();
initDictionary();
initGamesList();
initSettings(); // the Settings page is built once
refreshWelcome(); // the saved theme and SmartBoard choice are loaded now: the open welcome pop-up shows them
initViewPills();
initWhatsNew(); // the "What's new?" button next to Credits (js/versions.js)
applyStaticTexts();
showScreen('level');
openingPlay();   // the name, then the page pops in (js/page-swap.js)
initButtonRipple(); // the ripple on buttons for mouse users (js/ui-effects.js)
initBrowserHistory(); // the browser's Back and Forward buttons (js/browser-history.js); after the first screen is shown
initAccount(); // Google sign-in (js/account-ui.js): adds its card to Settings, and finds who is signed in
countVisit(); // visit counting, the website only (js/visit-count.js)
initWebApp(); // offline rules and "Add to Home Screen" (js/web-app.js): the website only
if (!WELCOME.open && !WELCOME.notice) openPendingLinkCode(); // with the welcome pop-up open, the link waits for its end (finishWelcome)
if (!WELCOME.open && !WELCOME.notice && state.mode === 'teacher' && $('#modal-overlay').hidden) openMakerResume(); // a game that was being made when the page closed: "Continue / Remove that game" (js/test-maker.js)
