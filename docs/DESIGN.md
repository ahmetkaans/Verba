# docs/DESIGN.md

Components are in `docs/DESIGN_COMPONENTS.md`. The status, the fixed names and the approved texts are in `docs/DESIGN_STATUS.md`.

## Style: "clean study app"

- Calm, focused and minimal, but not boring. For adults, teens and kids.
- Neutral surfaces everywhere; color comes only from the **level accent** and from the **correct / wrong** states. The one exception is the optional **Halloween theme** (Trick or Treat), a whole separate look: see "Light and dark mode".
- **Visible scroll bars on touch screens (owner's request, 2026-11-21: a new player may not know a page or pop-up scrolls):** on touch screens (`@media (pointer: coarse)`, in `css/colors.css`) the scroll bar stays visible, for pages, pop-ups and the menu tree. **Final look (owner, 2026-11-21): 10px wide, a plain rounded thumb in the level color on a faint rounded track, no stripes.** The owner first chose "Stripes" from mock-ups (16px, still diagonal stripes in a 20px tile) but the stripes did not show on their phone, so they asked to forget them and to use a thickness between the stripes' 16px and the thin standard bar. The bars inside pop-ups and the menu tree follow the level color; the bar of the whole page cannot see the level (`--accent` is set on `body`), so it uses the neutral warm ink (`--neutral-accent`). Moving stripes were tested and work only by swapping ten pre-shifted patterns with a script (CSS animation and changed variables do not repaint a scroll bar); the owner chose not to build them. Firefox gets a plain visible bar (no stripes). It works in Chrome-type browsers on Android (Chrome, Brave, Edge, Samsung) and, with the standard properties, in Firefox. **iPhone browsers ignore it: their bar always fades**; an iPhone hint (for example a soft shadow at the bottom of a pop-up that goes on) would need JavaScript and is not built. Computers keep their own bars. The pane cannot show touch bars, so this was checked by applying the same rules on a desktop view.
- **Smaller pop-ups on phones (owner's request, 2026-11-21, after the page scale; the Settings pop-up still looked too zoomed in on a real phone):** under 600px wide, pop-ups and the menu tree have about 10% smaller text and tighter spacing: pop-up text 0.92rem, titles 1.2rem (was 1.35rem), side padding 18px (was 24px), the tree panel 16px. Buttons keep their height (touch size). Computers are not changed. In `css/dialogs.css`, one `@media (max-width: 599px)` block.
- **Phone page scale (owner's request, 2026-11-21):** on a real phone the menus looked a bit zoomed in, so the viewport tag says `initial-scale=0.9`: a phone shows the page at 90%, which gives it a layout about 11% wider than the screen (a 375px phone lays out at about 417px) with everything shrunk evenly. Computers are not changed and players can still pinch-zoom. Touch buttons are 44px in the layout and about 40px on the screen; the owner accepted this (chosen from 90%, 85% and 95%). To change it, change the number in the viewport tag of `index.html`.
- **"Warm paper" redesign (owner chose it from three directions, 2026-11-19; first round = shared style, level screen, quiz screen; other pages follow in their own plans):** warm cream cards (`.card`, menu buttons) on a neutral cream page, hairline borders (1.5px on buttons and answer options), soft shadows, rounded corners (16px cards, 12px controls). A level card has a 5px stripe on its left edge in its level color (owner chose the stripe from five mock-ups, 2026-11-19; the first idea, a short bar, was dropped), the code in 600 and the name small and muted; a small teal dot sits before "Verba" on the level screen. Multiple Choice options carry letters A to D (CSS counters, not on True or False); a right or wrong option also shows a check or a cross drawn in CSS, so color is never the only cue.
- **Menu screens and results (second round of the redesign, 2026-11-19):** category, topic and question type cards are plain cards with a 600 label and no marker (a marker only ever means the level: the stripe on level cards and History rows); the Difficulty cards show 1 to 4 small dots (Easy to Very Hard, by position, drawn with CSS gradients, no extra element). The breadcrumb is 0.85rem. The round top bar buttons have the soft shadow. On the results page the score is 4rem / 600, the hero card has a 4px accent line on top, and each question card keeps its colored left stripe and adds a mark in the top right corner (check = correct, cross = incorrect, dot = partly right), so color is never the only cue.
- **Pop-ups, Settings and the menu tree (third round, 2026-11-19):** pop-up corners 20px, titles 600. The accent on screens with no level chosen (Settings, pop-ups from the main menu) is the warm ink above, so the selected buttons and the switches are dark brown on cream and cream on graphite.
- **History and Word list (fourth round, 2026-11-19):** the overall result number is 2.8rem / 600 and its card has the same 4px accent line as the results hero; each play's score is 1.8rem / 600. In a play's row and in the results summary the **Correct** pill has a light green tint and the **Incorrect** pill a light red tint (CSS by position: Correct is always first, Incorrect always third from last; the words stay, so color is not the only cue; still only for answers). The difficulty pills of the overall block keep the accent tint. Word list: the word itself is 600. Each History row (normal, perfect and quit) also shows the play's level as a 5px stripe on its left edge, in the level color (`js/history-screen.js` sets `data-level`, `css/history.css` maps it to `--lvl-A1` ... `--lvl-C1`; quit rows at half strength; owner approved the small JavaScript change, 2026-11-19).
- **Fill in the Blanks, Matching and disabled buttons (fifth round, 2026-11-19):** after Check, the typed blank (and the SmartBoard blank) carries a mark at its right end: a check (right), a cross (wrong) or a dot (partly right), drawn with CSS gradients from the theme colors (no image, no data address), with right padding so text never goes under it. The word bank is a quiet tint with a 1px line. In Matching, after Check a right pair has a solid border and a green number badge, a wrong pair a dashed border and a red badge (shape as well as color); the badge has a 2px ring so it no longer eats the border. A disabled main button (Check before an answer) is a flat quiet fill with muted text at full opacity instead of a half-faded accent.
- Works on phones and computers: single centered column (`max-width: 760px`, 16px side gutter), all tap targets at least 44–48px tall, menu grids are 2 columns on phones and auto-fill on wider screens, primary actions are full width on phones.

## Level colors

Each level's color is the accent (`--accent`) on **every screen inside that level** (category, topic, type, difficulty, quiz, results). It is set by `document.body.dataset.level`, which `showScreen()` updates.

| Level | Light mode | Dark mode |
|---|---|---|
| A1 teal | `#0F7A6C` | `#5CC9B8` |
| A2 blue | `#2F6FB8` | `#7DB1EC` |
| B1 violet | `#6B4FC0` | `#A894EE` |
| B2 rose | `#A8436F` | `#E89BBB` |
| C1 gold | `#946006` | `#E7B54F` |

- **Level selection screen** (no level chosen yet): neutral warm-ink accent (`--neutral-accent`: `#3A332A` / `#D8CFBF`, owner's choice 2026-11-19, replacing the cool slate `#44505C` / `#B4BEC9`; contrast 12.2 on the cream card, 10.7 on the graphite card). Each level button is tinted in its own level color as a preview (`.level-btn`, `--chip`).
- **Backgrounds** (redesign "Warm paper", owner, 2026-11-19): the page is a neutral cream (`--tint: 0%`, so `--page-bg` equals `--bg`); the level color shows on the bar and code of its card, buttons, timer and focus, not on the page. `--accent-soft` (hover, selection, word bank; ~12% / ~18%) is still a `color-mix()` tint. C1 light was darkened from `#A0670B` to `#946006` (4.3 on the cream page was under AA). The old plan (page tinted 7% / 10%) is replaced.
- Text on accent-colored buttons: white in light mode, near-black in dark mode (`--on-accent`), because the dark-mode level colors are light.

## Other colors

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ok` | `#1E7B3C` | `#6CCB8A` | correct answers only |
| `--bad` | `#B3261E` | `#F08A80` | wrong answers only |
| `--extra` | `#C2410C` | `#FB923C` | timer during the +10 s extra time |
| `--bg` / `--surface` | `#F8F3EA` / `#FFFDF8` | `#161616` / `#1F1F1F` (graphite, owner's pick 2026-11-19) | page base / cards |
| `--fg` / `--muted` / `--border` | `#2A241C` / `#6B6256` / `#E8DFCF` | `#EDEBE6` / `#A3A09A` / `#303030` | text / secondary text / lines |
| `--overlay` | `rgba(30,22,12,.5)` | `rgba(0,0,0,.66)` | the dim behind pop-ups and the menu tree (no blur, so their animations stay smooth) |
| `--ctrl-fill` / `--ctrl-line` | `#F1E9D8` / `#BCAE93` | `#2C2C2C` / `#5C5C5C` | firm controls (owner, 2026-11-24, for the welcome pop-up): a button's tinted fill and its firmer 1.5px line, so a button is seen at rest and not only on hover (Halloween: `#000000` / `#8A5A1E`) |
| `--shadow-ctrl` | `0 1px 2px rgba(42,36,28,.18), 0 2px 6px rgba(42,36,28,.10)` | `0 1px 2px rgba(0,0,0,.5), 0 2px 6px rgba(0,0,0,.35)` | the soft shadow of a firm control (none in Halloween) |

- Green and red are used **only** for correct and wrong answers (buttons, feedback box, results cards). Partly right answers use the level color.
- **Timer**: normal and low time use the level accent. Low time (< 25%) is shown with a gentle pulse and the ticking sound, not with red. Extra time uses deep orange **plus a diagonal stripe pattern** and an "Extra time" label, so it is clearly different from C1 gold (also in dark mode).

## Light and dark mode

- Follows the device setting by default (`prefers-color-scheme`).
- Theme is chosen in **Settings** with three buttons, **Auto / Light / Dark** (a segmented control). The choice is remembered in `localStorage` (`lg-theme`); a tiny script in `<head>` applies it before the first paint to avoid a flash.
- **Halloween theme** (Trick or Treat in Settings; owner's request, 2026-11-03; `css/halloween.css`): a whole third look that **replaces Auto / Light / Dark while it is on** (off by default, remembered as `lg-halloween`; Auto / Light / Dark are grayed out in Settings with a note). Chosen by the owner from sketches: **AMOLED black with thin orange lines**. Page and cards `#000000`; text `#F2F2F2` / `#B8B8B8`; **one pumpkin orange `#FF8A1F` for every accent** (the five level colors are five close orange shades, `#FF8A1F #FF9A3C #FF7A00 #FFA94D #FFB347`, only so the confetti has some variety); dim amber lines `#5A3A14` for ordinary borders; green `#4ADE80` and red `#F87171` for right and wrong answers; no shadows; pop-up dim `rgba(0,0,0,.82)`. Cards, menu buttons, level buttons, pop-ups, the menu tree panel and the round top bar buttons get a **2px orange outline** (the token `--line`; changed from 1px on 2026-11-03 at the owner's choice, because a 1px ring looked jagged on the round buttons; the dim `#5A3A14` dividers inside cards stay 1px); **unfinished buttons** get a dashed amber outline (`#5A3A14`, also 2px), gray text (`#8A8A8A`) and an amber tag. Primary buttons are filled orange with black text. The ghost (thin orange line) sits in the top bar's left corner, next to the Main menu button. Only token values and outlines change; layout, spacing and motion are the same. The look is made only in code (CSS and inline SVG).
- Tokens are defined on `:root` (light), redefined under `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }` and under `:root[data-theme="dark"]`. Only token values change between modes; layout, spacing and motion stay the same so the calm feel is identical.

## Typography

- **Inter** from Google Fonts, weights **400 (regular)**, **500 (medium)** and **600 (semibold, since the 2026-11-19 redesign: titles, level codes, the question, the Word list button)**, `display=swap`.
- Fallback: the device's system font (`system-ui, -apple-system, "Segoe UI", Roboto, …`) — used automatically when offline or while Inter loads.
- Buttons use 500; body text uses 400; page titles (h1), the level code, the quiz question and the Word list button use 600. Nothing heavier (no 700). Numbers in the timer and score use tabular figures.

## Motion

Transitions are short (≤ 350ms) and soft (ease-out, tiny distances). The longer motions are exceptions: confetti (~2.8s), the ripple (0.6s), the low-time pulse and the welcome caret (1s loops), and **the Halloween walker** (Halloween theme only, see `docs/DESIGN_COMPONENTS.md`, "Components"): a calm decoration that lasts much longer (one pass of about 25 s on a phone and about 57 s on a wide screen, then the 2.2 s sinking when a quiz starts).

- Screens and the feedback box fade/rise in by 4–6px.
- **Correct answer**: the correct element(s) do a gentle "pop" (scale to 1.035 and back, 320ms).
- Buttons press down slightly (`scale(.98)`).
- **Lift and ripple (computers only, owner's choice 2026-11-21):** with a mouse (`hover: hover` and `pointer: fine`) a button rises 3px with a deeper shadow (`--shadow-lift`) when the pointer is over it, sinks on press, and a soft level-colour circle spreads from the click point (0.6s, `js/ui-effects.js`). It applies to a fixed list of buttons (menu cards, quiz answers, matching items, chips, pop-up buttons, main buttons, round top-bar buttons, the Word list pill, History rows, view pills), never to disabled or already answered ones, and never to tabs, rows or text links. Phones and tablets show neither; "reduce motion" turns both off. Halloween has no shadows, so only the movement shows there.
- Low-time timer bar pulses softly.
- **Confetti** on the results screen for a high score: final score **≥ 80** (Multiple Choice, Fill in the Blanks, True or False) or **≥ 75** (Matching, which has partial points). Drawn on a temporary `<canvas>` in the five level colors, removed when done or when leaving the screen.
- **Menu tree**: the backdrop fades in (0.25s); on wide screens the drawer slides in from the right (0.28s, ease-out), on phones the sheet slides up (0.22s); then the steps fade and slide in one after another (0.06s apart, starting 0.12s in). Closing reverses it (`CONFIG.TREE_CLOSE_MS` = 280).
- **Halloween walker** (Trick or Treat only): one slow pass along the bottom per visit, drawn frame by frame by a script (not CSS); the feet, bumps, tugs, look-back, rope and the 2.2 s sinking into the ground are described in `docs/DESIGN_COMPONENTS.md`, "Components". It never moves faster than a calm walk (28 px per second), it lives behind everything, and it never blocks a tap.

## Sound

Generated with the Web Audio API in `game/js/sound.js` (no audio files):

- **Correct**: soft two-note sine chime (E5 → B5).
- **Partly right**: one soft sine note (D5), between the chime and the low tone.
- **Wrong**: gentle low triangle tone gliding down (A3 → F3).
- **Tick**: very quiet short sine blip once per second in the last 5 seconds of the normal timer and of the extra time.
- Sound is **on by default**. The Sound switch in **Settings** remembers the choice in `localStorage` (`lg-muted`).

## Controls placement

- **Browser Back and Forward (owner's answers, 2026-11-21; `docs/ROADMAP.md`, item 15):** they work like the game's own Back buttons. A pop-up or the menu tree is a step, so Back closes it first (the "Time out" and "Game over" pop-ups stay: the player must choose); Back during a quiz asks "Quit quiz?" (Cancel resumes the timer); Forward onto a quiz that is gone stays where it is; the web address never changes. No new visible text, no css.
- Top bar (`.topbar`): **every button is always shown** on every screen that has the top bar (owner, 2026-11-21): the button of the page you are on is `.is-current` (a pressed look: accent outline, accent-soft tint, a small inset shadow, full strength; it does nothing, no hover or ripple), and the menu tree is never current: it always opens. **The bar looks the same on every screen** (owner, 2026-11-21): on the screens with no quiz path the tree works the same as in the game menus and shows two steps: "Main menu" (a click goes there) and then the page you are on, marked "You are here" (Word list, Settings or History). Nobody should have to learn a different tree for each page (owner, 2026-11-22). The **Main menu** button is **alone in the upper left corner** (the first button; owner, 2026-11-21) and the other buttons are right-aligned; four round icon buttons (inline SVG), **Main menu** (a house, in the level accent; on the level screen it is the "current" button and does nothing; asks "Go to the main menu?" with No / Yes), **History** (a clock with a back arrow, in the accent color, opens the History screen; the owner chose the icon from four mock-ups, 2026-11-07), the **menu tree** (a minimal pine tree, in the level accent) and **Settings** (a gear), in this order: Main menu, (Word list pill), History, menu tree, Settings. Shown on every screen **except the quiz screen**, to keep the quiz focused. The tree opens the menu tree panel; the gear opens the **Settings page** (since 2026-11-21 a page of its own, not a pop-up; Language, Theme, Trick or Treat, Sound, Same duration, SmartBoard mode, "Work in Progress"). The Same duration switch also stays on the Difficulty screen, always showing the same value.
- In the Halloween theme a small **ghost** (thin orange line, 30px) sits at the left end of the top bar, **right next to the Main menu button** (since 2026-11-21 the Main menu button is the first one on the left), opposite the round buttons on the right; it is decoration only (hidden from screen readers).
- **Word list button** (`#vocab-btn`, `.pill-btn`; owner's choice, 2026-11-16; named "Word list" / "Kelime Listesi" on 2026-11-17; **moved to the top bar on 2026-11-19, from a mock-up**): a long pill in the top bar, in the style of the round buttons (44px high, fully rounded, the same cream surface, border and soft shadow): the book icon (inline SVG, 20px, accent color) and the words "Word list" in 0.9rem medium weight inside it. **Computers (600px and wider): the first button of the right-hand group, left of the round buttons** (order from the left: Main menu alone at the left edge; then on the right Word list, History, Menu tree, Settings). **Phones: always alone on a second row under the round buttons, at the right** (`.topbar-break` starts the row; it fits on one row even at 360px in Turkish, but the owner chose the second row for all phones). Shown on every screen that has the top bar, the Word list itself included (where the pill looks pressed and does nothing); hidden only on the quiz (no top bar). It is not a level color, because it does not belong to one level. The old card under the level groups on the main menu was removed.
- Back button: top-left text button on every screen except the level screen.
- **"About voice"** (`openVoiceCredit()`, `.voice-credit`): a button in the Credits pop-up opens a second pop-up, "About the voice": three short paragraphs and a wrapping row of underlined licence links in the accent color, then Close; its back arrow returns to Credits.
- **Dialogue questions** (`questionNodes()` in `js/core.js`, `.speaker` in `css/quiz.css`): each speaker starts on a new line and the name is 600; the spoken words are 500 in a prompt, so the name stays clearly bolder.
- Footer: the Credits link and "What's new?" on every screen except the quiz screen.

## Open design work

- Topic names for B1–C1 (still lorem placeholders; A2 is named).
- Illustrations or icons for topics / question types (if wanted).
