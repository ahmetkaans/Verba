# docs/DESIGN.md

How the game looks and sounds. Components are in `docs/DESIGN_COMPONENTS.md`. The status, the fixed names and the approved texts are in `docs/DESIGN_STATUS.md`.

## Style: "clean study app"

- Calm, focused and minimal, but not boring. For adults, teens and kids.
- Neutral surfaces everywhere. Color comes only from the **level accent** and from the **correct / wrong** states.
- The one exception is the optional **Halloween theme** (Trick or Treat), a whole separate look: see "Light and dark mode".

### Warm paper surfaces

The shared look is "Warm paper" (owner):

- Warm cream cards (`.card`, menu buttons) on a neutral cream page, soft shadows.
- Hairline borders (1.5px on buttons and answer options). Rounded corners: 16px on cards, 12px on controls.
- A level button is one wide row (owner's styles 17 for light and 15 for dark, 2026-12-10): the level color glows in from the left edge of a white (light) or charcoal (dark) card, the code is large and bold in the level color, the name is smaller, and an arrow sits at the right. Details: DESIGN_COMPONENTS, Level button.
- "Verba" has no dot before it (owner removed it, 2026-12-25).
- A marker only ever means the level: the glow on level buttons and the stripe on History rows.
- The round top bar buttons have the soft shadow.

### Menu and results cards

- Category, topic and question type cards are plain cards with a 600 label and no marker.
- Difficulty cards (owner, 2026-12-25): one wide card each in the level's colour, with 1 to 4 rising bars and a glow that grows from Easy to Very Hard; the playlist "+" stays on the right. With one shared time, it is said once above the cards.
- The breadcrumb is 0.85rem.
- Results page: the score is 4rem / 600, and the hero card has a 4px accent line on top.
- Each question card keeps its colored left stripe and has a mark in the top right corner: check = correct, cross = incorrect, dot = partly right. So color is never the only cue.

### Pop-up corners and the plain accent

- Pop-up corners are 20px, titles 600.
- Screens with no level chosen (Settings, pop-ups from the main menu) use the warm ink accent (see "Level colors"). So the selected buttons and the switches are dark brown on cream, and cream on graphite.

### History and Word list numbers

- History: the overall result number is 2.8rem / 600. Its card has the same 4px accent line as the results hero. Each play's score is 1.8rem / 600.
- In a play's row and in the results summary, the **Correct** pill has a light green tint and the **Incorrect** pill a light red tint. Green and red stay for answers only, and the words stay, so color is not the only cue.
- The tint goes by position in CSS: Correct is always first, Incorrect always third from last.
- The difficulty pills of the overall block keep the accent tint.
- Word list: the word itself is 600.
- Each History row (normal, perfect and quit) shows the play's level as a 5px stripe on its left edge, in the level color. Quit rows show it at half strength.
- `js/history-screen.js` sets `data-level`; `css/history.css` maps it to `--lvl-A1` ... `--lvl-C1`.

### Answer options, blanks and pairs

- Multiple Choice options carry letters A to D (CSS counters, not on True or False).
- A right or wrong option also shows a check or a cross drawn in CSS, so color is never the only cue.
- **Fill in the Blanks:** after Check (typed and SmartBoard alike) the blank keeps its width, the right word rises into it over a green line with one band of light, and a wrong word stays above it, small and crossed out (accent color when only misspelled). No tick, no cross, no Check button. With "reduce motion" nothing moves (`revealBlanks()` in `js/fill.js`).
- **Matching:** after Check, a right pair has a solid border and a green number badge, a wrong pair a dashed border and a red badge (shape as well as color). The badge has a 2px ring so it does not eat the border.
- A disabled main button (Check before an answer) is a flat quiet fill with muted text at full opacity, not a half-faded accent.

### Layout and tap targets

- Works on phones and computers: a single centered column (`max-width: 760px`, 16px side gutter).
- Tap targets are at least 44–48px tall. Three smaller secondary buttons are 40px on purpose (owner): the results view pill, "Play again" in History and the welcome pop-up's word chips.
- Menu grids are 2 columns on phones and auto-fill on wider screens.
- Primary actions are full width on phones.

### Phone page scale

- The viewport tag of `index.html` says `initial-scale=0.9` (owner): menus looked a bit zoomed in on a real phone.
- A phone shows the page at 90%. That gives a layout about 11% wider than the screen (a 375px phone lays out at about 417px), with everything shrunk evenly.
- Computers are not changed, and players can still pinch-zoom.
- Touch buttons are 44px in the layout and about 40px on the screen; the owner accepted this.
- To change the scale, change the number in the viewport tag.

### Smaller pop-ups on phones

Under 600px wide, pop-ups and the menu tree have about 10% smaller text and tighter spacing (owner). Computers are not changed.

| What | On phones |
|---|---|
| Pop-up text | 0.92rem |
| Pop-up titles | 1.2rem (1.35rem on computers) |
| Pop-up side padding | 18px (24px on computers) |
| Menu tree panel padding | 16px |
| Buttons | the same height (touch size) |

The rules are in one `@media (max-width: 599px)` block in `css/dialogs.css`.

### Visible scroll bars on touch screens

On touch screens (`@media (pointer: coarse)`, in `css/colors.css`) the scroll bar stays visible, for pages, pop-ups and the menu tree (owner). A new player may not know that a page or pop-up scrolls.

- **Look (owner):** 10px wide, a plain rounded thumb in the level color on a faint rounded track, no stripes.
- The bars inside pop-ups and the menu tree follow the level color. The bar of the whole page cannot see the level (`--accent` is set on `body`), so it uses the neutral warm ink (`--neutral-accent`).
- Moving stripes work only by swapping ten pre-shifted patterns with a script (CSS animation and changed variables do not repaint a scroll bar). The owner chose not to build them.
- It works in Chrome-type browsers on Android (Chrome, Brave, Edge, Samsung) and, with the standard properties, in Firefox. Firefox gets a plain visible bar.
- **iPhone browsers ignore it: their bar always fades.** An iPhone hint (for example a soft shadow at the bottom of a pop-up that goes on) would need JavaScript and is not built.
- Computers keep their own bars.
- To check it without a touch screen, apply the same rules on a desktop view: the preview pane cannot show touch bars.

## Level colors

Each level's color is the accent (`--accent`) on **every screen inside that level** (category, topic, type, difficulty, quiz, results). It is set by `document.body.dataset.level`, which `showScreen()` updates.

| Level | Light mode | Dark mode |
|---|---|---|
| A1 teal | `#0F7A6C` | `#5CC9B8` |
| A2 blue | `#2F6FB8` | `#7DB1EC` |
| B1 violet | `#6B4FC0` | `#A894EE` |
| B2 rose | `#A8436F` | `#E89BBB` |
| C1 gold | `#946006` | `#E7B54F` |
| Academic Word List coral | `#B4441C` | `#FF9A76` |

- **Level selection screen** (no level chosen yet): a neutral warm ink accent (`--neutral-accent`: `#3A332A` / `#D8CFBF`, owner). Its contrast is 12.2 on the cream card and 10.7 on the graphite card.
- Each level button glows in its own level color as a preview (`.level-btn`, `--chip`).
- **Backgrounds:** the page is a neutral cream (`--tint: 0%`, so `--page-bg` equals `--bg`). The level color shows on the bar and code of its card, on buttons, timer and focus, not on the page.
- `--accent-soft` (hover, selection; ~12% light, ~18% dark) is a `color-mix()` tint.
- Text on accent-colored buttons (`--on-accent`): white in light mode, near-black in dark mode, because the dark-mode level colors are light.

## Other colors

| Token | Light | Dark | Use |
|---|---|---|---|
| `--ok` | `#1E7B3C` | `#6CCB8A` | correct answers only |
| `--bad` | `#B3261E` | `#F08A80` | wrong answers only |
| `--extra` | `#C2410C` | `#FB923C` | timer during the +10 s extra time |
| `--bg` / `--surface` | `#F8F3EA` / `#FFFDF8` | `#161616` / `#1F1F1F` (graphite, owner) | page base / cards |
| `--fg` / `--muted` / `--border` | `#2A241C` / `#6B6256` / `#E8DFCF` | `#EDEBE6` / `#A3A09A` / `#303030` | text / secondary text / lines |
| `--overlay` | `rgba(30,22,12,.5)` | `rgba(0,0,0,.66)` | the dim behind pop-ups and the menu tree (no blur, so their animations stay smooth) |
| `--ctrl-fill` / `--ctrl-line` | `#F1E9D8` / `#BCAE93` | `#2C2C2C` / `#5C5C5C` | firm controls (below) |
| `--shadow-ctrl` | `0 1px 2px rgba(42,36,28,.18), 0 2px 6px rgba(42,36,28,.10)` | `0 1px 2px rgba(0,0,0,.5), 0 2px 6px rgba(0,0,0,.35)` | the soft shadow of a firm control |

- **Firm controls** (owner; made for the welcome pop-up): a button's tinted fill and a firmer 1.5px line, so a button is seen at rest and not only on hover. In Halloween they are `#000000` / `#8A5A1E`, with no shadow.
- Green and red are used **only** for correct and wrong answers (buttons, feedback box, results cards). Partly right answers use the level color.
- **Timer:** normal and low time use the level accent. Low time (< 25%) is shown with a gentle pulse, not with red. The ticking sound plays in the last 5 seconds (see "Sound").
- Extra time uses deep orange **plus a diagonal stripe pattern** and an "Extra time" label, so it is clearly different from C1 gold (also in dark mode).

## Light and dark mode

- Follows the device setting by default (`prefers-color-scheme`).
- The theme is chosen in **Settings** with three buttons, **Auto / Light / Dark** (a segmented control).
- The choice is remembered in `localStorage` (`lg-theme`). A tiny script in `<head>` applies it before the first paint to avoid a flash.
- Tokens are defined on `:root` (light), redefined under `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) }` and under `:root[data-theme="dark"]`.
- Only token values change between modes. Layout, spacing and motion stay the same, so the calm feel is identical.

### Trick or Treat colors and outlines

The **Halloween theme** (Trick or Treat in Settings; owner; `css/halloween.css`) is a whole third look: **AMOLED black with thin orange lines**.

- It **replaces Auto / Light / Dark while it is on**; Auto / Light / Dark are grayed out in Settings with a note.
- Off by default, remembered as `lg-halloween`.
- The look is made only in code (CSS and inline SVG).
- Only token values and outlines change; layout, spacing and motion are the same.

| What | Value |
|---|---|
| Page and cards | `#000000` |
| Text / secondary text | `#F2F2F2` / `#B8B8B8` |
| Accent | **one pumpkin orange `#FF8A1F` for every accent** |
| Five level colors | `#FF8A1F #FF9A3C #FF7A00 #FFA94D #FFB347`, close orange shades, only so the confetti has some variety |
| Ordinary borders | dim amber `#5A3A14` |
| Right / wrong answers | `#4ADE80` / `#F87171` |
| Shadows | none |
| Pop-up dim | `rgba(0,0,0,.82)` |

- **2px orange outline** (the token `--line`): cards, menu buttons, level buttons, the Word list page, Settings cards, History rows, pop-ups, the menu tree panel, the round top bar buttons, the Word list and Dictionary pills and the Dictionary panel.
- It is 2px because a 1px ring looked jagged on the round buttons. The dim `#5A3A14` dividers inside cards stay 1px.
- **Unfinished buttons:** a dashed 2px amber outline (`#5A3A14`), gray text (`#8A8A8A`) and an amber tag.
- Primary buttons are filled orange with black text.
- The ghost (thin orange line) sits in the top bar's left corner, next to the Main menu button (see "Top bar buttons").

## Typography

- **Inter**, hosted with the game (`game/fonts/`), `display=swap`, in weights **400 (regular)**, **500 (medium)** and **600 (semibold)**.
- Fallback: the device's system font (`system-ui, -apple-system, "Segoe UI", Roboto, …`), used automatically while Inter loads or if it cannot load.
- Body text uses 400. Buttons use 500.
- Page titles (h1), the level code and the quiz question use 600. Nothing heavier (no 700).
- Numbers in the timer and score use tabular figures.

## Motion

Transitions are short (≤ 350ms) and soft (ease-out, tiny distances). The longer motions are exceptions:

- confetti (~2.8s);
- the ripple (0.6s);
- the low-time pulse and the welcome caret (1s loops).

Everyday motion:

- A page change uses "Page changes" below. The quiz screen and the feedback box fade/rise in by 4–6px.
- **Correct answer:** the correct element(s) do a gentle "pop" (scale to 1.035 and back, 320ms).
- Buttons press down slightly (`scale(.98)`).
- The low-time timer bar pulses softly.

### Page changes

(owner, 2026-12-25; `js/page-swap.js`, `CONFIG.PAGE_SWAP`)

- **The idea:** the old content leaves, then the new content arrives. One style everywhere, so the game moves consistently.
- **Leaving:** all together and quickly (100ms), fading and shrinking a little (`scale(.97)`).
- **Arriving:** the parts pop in one by one (260ms each, 28ms apart, at most 6 steps), from 8px lower and `scale(.94)`, with one soft bounce.
- **Easy on the eyes:** small movement, about half a second in all, only opacity and size or place. "Reduce motion" turns it off.
- **Never ignore a tap:** the screen switches at once; only a copy of the old page fades.
- **Not in a quiz** (into it, inside it, or out to the results): movement would distract from reading and the timer.
- **Reuse:** for another menu or list, build on `js/page-swap.js`; don't invent a new animation.

### Lift and ripple on computers

(owner)

- With a mouse (`hover: hover` and `pointer: fine`), a button rises 3px with a deeper shadow (`--shadow-lift`) when the pointer is over it, and sinks on press.
- A soft level-color circle spreads from the click point (0.6s, `js/ui-effects.js`).
- It applies to a fixed list of buttons: menu cards, quiz answers, matching items, chips, pop-up buttons, main buttons, round top bar buttons, the Word list pill, History rows and view pills.
- Never to disabled or already answered ones, and never to tabs, switch rows or text links.
- Phones and tablets show neither. "Reduce motion" turns both off.
- Halloween has no shadows, so only the movement shows there.

### Confetti and menu tree motion

- **Confetti** on the results screen of a graded quiz with a high score: final score **≥ 80** (Multiple Choice, Fill in the Blanks, True or False) or **≥ 75** (Matching, which has partial points).
- It is drawn on a temporary `<canvas>` in the five level colors, and removed when done or when leaving the screen.
- **Menu tree:** the backdrop fades in (0.25s). On wide screens the drawer slides in from the right (0.28s, ease-out); on phones the sheet slides up (0.22s).
- Then the steps fade and slide in one after another (0.06s apart, starting 0.12s in).
- Closing reverses it (`CONFIG.TREE_CLOSE_MS` = 280).

## Sound

Generated with the Web Audio API in `game/js/sound.js` (no audio files):

- **Correct:** a soft two-note sine chime (E5 → B5).
- **Partly right:** one soft sine note (D5), between the chime and the low tone.
- **Wrong:** a gentle low triangle tone gliding down (A3 → F3).
- **Tick:** a very quiet short sine blip once per second in the last 5 seconds of the normal timer and of the extra time.
- Sound is **on by default**. The Sound switch in **Settings** remembers the choice in `localStorage` (`lg-muted`).

## Controls placement

### Browser Back and Forward buttons

They work like the game's own Back buttons (owner; `docs/ROADMAP.md`, item 15). No new visible text, no CSS.

- A pop-up or the menu tree is a step, so Back closes it first. The "Time out" and "Game over" pop-ups stay: the player must choose.
- Back during a quiz asks "Quit quiz?" (Cancel resumes the timer).
- Forward onto a quiz that is gone stays where it is.
- The web address never changes.

### Top bar buttons

The top bar (`.topbar`) is shown on every screen **except the quiz screen**, to keep the quiz focused.

- **Every button is always shown** and **the bar looks the same on every screen** (owner).
- Order: **Main menu**, (Word list pill), (Dictionary pill), **Achievements**, **History**, **menu tree**, **Settings**.
- The round buttons stay in one row on every width (owner; `docs/GAME_SCREENS.md`, "Top bar").
- The Main menu button is **alone in the upper left corner**; the other buttons are right-aligned (owner).
- The button of the page you are on is `.is-current`: a pressed look (accent outline, accent-soft tint, a small inset shadow, full strength). It does nothing, with no hover or ripple.
- The menu tree is never current: it always opens.

The five round buttons have inline SVG icons:

| Button | Icon | Does |
|---|---|---|
| Main menu | a house, in the level accent | goes there at once (no question); on the level screen it is "current" and does nothing |
| Achievements | a trophy, in the accent color | opens the Achievements page |
| History | a clock with a back arrow, in the accent color (owner) | opens the History screen |
| Menu tree | a minimal pine tree, in the level accent | opens the menu tree panel |
| Settings | a gear | opens the **Settings page** |

- The Settings page is a page of its own, not a pop-up: Language, Theme, Trick or Treat, Sound, Same duration, SmartBoard mode.
- The Same duration switch also stays on the Difficulty screen, always showing the same value.
- On the screens with no quiz path, the tree works as in the game menus and shows two steps: "Main menu" (a click goes there) and then the page you are on, marked "You are here" (Word list, Settings, History or Achievements). Nobody should have to learn a different tree for each page (owner).
- In the Halloween theme a small **ghost** (thin orange line, 30px) sits right next to the Main menu button, opposite the round buttons on the right. It is decoration only (hidden from screen readers). Under 440px it hides, to keep the buttons in one row.

### Word list pill

The **Word list button** (`#vocab-btn`, `.pill-btn`; owner; "Word list" / "Kelime Listesi") is a long pill in the top bar.

- Style of the round buttons: 44px high, fully rounded, the same cream surface, border and soft shadow.
- Inside: the book icon (inline SVG, 20px, accent color) and the words "Word list" in 0.9rem medium weight.
- **Computers (600px and wider):** the first button of the right-hand group. From the left: Main menu alone at the edge; then on the right Word list, Dictionary, History, Menu tree, Settings.
- **Phones (design F, 2026-12-10):** the three tools are ONE rounded bar of three cells with thin dividers (`#topbar-tools`), alone on a second row at the full width. On the home screen, Word list, Settings and History "Verba" sits right of the Main menu button in the first row (`.topbar-brand`).
- Shown on every screen that has the top bar, the Word list itself included (there it looks pressed and does nothing).
- It is not a level color, because it does not belong to one level.

### Dictionary pill

The **Dictionary button** (`#dict-btn`, `.pill-btn`; owner; "Dictionary" / "Sözlük") looks like the Word list pill, with a magnifier icon.

- Computers: right after Word list.
- Phones: on a third row under Word list; the two pills are equally wide (170px at least).

### Back button and footer

- **Back button:** a top-left text button on every screen except the level screen.
- **Footer:** the Credits link and "What's new?" on every screen except the quiz screen.

### About the voice pop-up

"About voice" (`openVoiceCredit()`, `.voice-credit`) is a text link among the notices at the end of the Credits pop-up (`.credit-notices`). It opens a second pop-up, "About the voice":

- three short paragraphs;
- a wrapping row of underlined licence links in the accent color;
- Close. Its back arrow returns to Credits.

### Dialogue question lines

For dialogue questions (`questionNodes()` in `js/core.js`, `.speaker` in `css/quiz.css`), each speaker starts on a new line and the name is 600. The spoken words are 500 in a prompt, so the name stays clearly bolder.

## Making a mock-up

A mock-up is a private HTML page in `.gitignore/drafts/mockups/` (never published). Its job is to show the owner what a change will really look like, so it must look like the game.

- **Look at the real screen first**, then start from `.gitignore/drafts/mockups/_template_frame.html`.
- **Frames show the real game** (owner, 2026-12-25): "Before" and "After" are iframes of `game/index.html`, and "After" only adds the change. No screen, top bar or button is copied by hand: a copy goes out of date. A part that does not exist yet is built from the game's own class names, variables and icons.
- **Show phone layouts in a 375 px wide frame**, opened through the preview server (`verba-static`), so the game's phone rules apply. The address must end in `index.html`: the preview server does not open a folder's page. The starter's comments list the browser tool tips.
  - **Open (2026-12-25, owner to decide):** with `initial-scale=0.9` a real 375 px phone lays the game out 417 px wide, so a 375 px frame is narrower than the phone. Suggested: a 417 px frame, shown at 90%.
- **Leave the preview on the mock-up**, never on a test page, when handing it over.
- **Use real texts, the real date format and the longest names** (question types, difficulties, months), in light and dark and with "reduce motion".
- **Make it fully clickable** (owner, 2026-12-25): every button shown, main menu ones too, does what it would do in the game, Back included. Press each one before showing it.
- **A change inside a flow must survive the game redrawing it** (owner, 2026-12-30): a mock-up that adds a page or a state to a pop-up or screen is redrawn by the game on Back, Next, a language or theme change. Redraw with it, change a shared button only while the new part is on screen, and never open a second pop-up over one (it replaces it).
- **Walk it before showing** (owner, 2026-12-30), with clicks, not by calling functions: every page forward AND back to the first; every state on and off again; then the language and theme switched on the first page, the new part and after going back; each button's label and place read every time; the starter's `mockCheck` check must return nothing at 375, 360 and 320 px. Say in the hand-over what was walked.
- **Show two or three variants** when a placement or wording is open, so the owner can compare.
- **Check phones at 375, 360 and 320 px wide, in English and Turkish** (owner, 2026-12-25): a top bar that fits at 375 can wrap at 360. For a top bar change, sweep 280 to 1280 px, also with the Halloween theme (its ghost takes room) and with a scrollbar (a narrow computer window).
- **Skip the opening animation and the welcome pop-up** (owner, 2026-12-25): every frame opens straight on the screen being compared, without saving anything. The script at the end of `_template_frame.html` does it, hides the frames' scrollbars and gives each frame a temporary copy of the saved data. A mock-up about one of the two shows it.
- **Say what was not tested** (for example a real mouse drag), and **write each approval into `docs/ROADMAP.md` at once**.

## Open design work

- Topic names for B2–C1, and B1 grammar (still lorem placeholders; A2 and B1 vocabulary are named).
- Illustrations or icons for topics / question types (if wanted).
