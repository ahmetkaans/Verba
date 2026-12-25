# docs/DESIGN_COMPONENTS.md

How each button, switch, pop-up, toggle and card looks and behaves. Colors, motion and placement are in `docs/DESIGN.md`.

## Components

### Menu and level buttons

- **Menu button** (`.menu-btn`): a card button in a grid, with an optional `<small>` sub-label (seconds on difficulty buttons).
- **Matching after Check** (owner, 2026-12-25; `matchCorrected`): the two columns become one corrected list (word, right partner; green or red stripe; under a wrong one "You chose:" and the choice crossed out). The feedback box below does not repeat the answers.
- **Menu page cards** (owner, 2026-12-25; `js/menu-art.js`, `css/menu-cards.css`): Category = the home level card in the level colour, name and arrow. Topic = one row each (two columns from 700px), a drawing for a vocabulary theme (by name, `THEME_ART_RULES`), a number and a short English example for a grammar topic (`GRAMMAR_EXAMPLES`). Question type = the symbol above the name (True or False is letters: T · F, C · I in grammar, D · Y in Turkish). No short lines of text under the names.
- **Level button** (`.level-btn`; owner's styles 17 for light and 15 for dark, 2026-12-10): one wide row per level (two side by side from 700px on the main menu), in a grid of code, name and arrow.
  - The card is white (light) or charcoal (dark). The level color glows in from the left edge: a radial gradient drawn once from the border box, or it shows again as a thin color on the right edge.
  - The code is 1.45rem bold in the level color (in dark it also glows). The name is smaller and an arrow (›) sits at the right. 16px radius, 1px edge, a soft colored shadow (light only).
  - Hover (mouse only, not with "reduce motion"): the button tilts 1° and grows 2% with a springy overshoot, plus a colored ring (light) or glow (dark).
  - The values are the `--lb-*` variables in `css/colors.css`. In Halloween the dashed locked cards of the theme stay.
  - The buttons sit in three groups (`.level-group`), 28px apart, each with a small muted uppercase heading (`.level-group-title`).
- **Next-quiz mark** (`.menu-btn.is-next`, `.next-tag`): after Next exercise, the suggested difficulty on the Difficulty screen gets an accent outline and a small accent pill "Next" in its top right corner. It disappears when the student leaves the screen.

### The "+" / "-" of a difficulty card and the notification bar

`js/games-list-ui.js`, `css/games-list.css` (owner's mock-ups 1 and 6, 2026-12-09).

- Every Difficulty card sits in a `.menu-btn-wrap` (the wrapper is the grid cell; the card and its button are siblings, because a button cannot hold a button). The dot rows count the wrappers (`#difficulty-buttons > :nth-child(n) > .menu-btn`).
- The round icon button `.add-game`, drawn **36 px** with a 44 px touch area (its `::after`), sits in the top right (8 px from the edges); the card gets 56 px of right padding. "+" at rest; "-" on the accent color once the game is on the list (`.is-added`). A game that cannot be played has no button. At 20 games the other buttons are dimmed (`.is-full`, `aria-disabled`, still pressable: they only say "Your list is full"). The "Next" tag moves left of the button.
- **Notification bar** (`.note-bar`, `role="status"`): dark (`--fg` on `--bg`), centered at the top (12 px), only as wide as its text, 52 px high, above the pop-up backdrop (layer 1000, the backdrop is 900). Slides in from the top; with "reduce motion" it fades. A 3 px line drains over 4 seconds. An Undo button is bold text, no underline, and is only used after a row is removed in the list pop-up (a later step). It is hidden at every screen change.

### The "My playlist" page

`js/games-list-popup.js`, `css/games-list.css` (owner's mock-ups 2 and 9, 2026-12-09).

- Top-bar pill `#games-btn` (list icon, same pill as Word list and Dictionary). A normal page: Back, the title, the count line in muted text; the rows scroll with the page.
- Row: a 4 px left border in the level color, bold title, a muted 0.76 rem line with the level in its color, a 36 px round "-" and a small six-dot handle (touch area 44 px). A dragged row gets a shadow and an accent outline; the others fade a little.
- Top button: a wide primary pill with a play triangle (52 px high). Row: a 36 px play button (outlined; filled in the accent color on the "Up next" row, which also has a soft tint, a 4 px level bar and a small accent tag), the "-", the handle. A finished row: a 24 px green tick in place of the play button, no handle, dimmed text.
- Teacher side: a wide primary pill "Create code"; then the code box (`--ctrl-fill`, the digits at 2 rem, a small underlined link, two 48 px pills side by side). A stale code is shown at 45 % opacity.

### Unfinished buttons

`.menu-btn.is-unfinished`, `.level-btn.is-unfinished`, `.unfinished-tag` (owner): a menu or level button whose part has no real questions yet.

- Softer, **not disabled**: muted text, a flat surface a little closer to the page color, no shadow, a thin neutral border.
- A level button keeps the same card and its own level color, only fainter (**opacity 0.62**, an exception to the rule below, chosen by the owner with the mock-up) with a muted name; the lock tag says it in words.
- **No opacity** on the menu buttons, so the text keeps its contrast (level buttons: see above). The button stays a normal, focusable, clickable button. Hover makes it a little less pale.
- A small neutral pill tag in words ("Not finished" / "Henüz bitmedi", 0.75rem, muted, 1px border) sits in the button's own column under the label. So a long name never runs under it, and color is never the only signal.
- A click opens the "Not finished yet" pop-up (a normal modal; Go back is the primary button).

### Action and icon buttons

- **Primary button** (`button.primary`): accent background. Used for Next, Check, Next exercise and the main modal action. Retry is a normal button.
- **Icon button** (`.icon-btn`): 44px round. Main menu, History, the menu tree and the Settings gear.
- **Switch** (`.switch-row` / `.switch`): a card row with a toggle in the accent color.

### Grammar pop-up and grammar quizzes

- **Grammar pop-up** (`.grammar-pop`; owner): shown in place of the words pop-up for grammar quizzes.
  - The title is the topic name. Small upper-case headings: Use, Form, Examples, Watch out.
  - The pattern table sits on the soft accent. The wrong sentence is red with a cross, the right one green with a check.
  - English only for now. It fits a phone screen without scrolling.
- **Grammar quizzes** (owner):
  - In Grammar the True or False activity is named "Correct or Incorrect" (a name fixed by the owner; Turkish "Doğru veya Yanlış").
  - A muted line sits above a True or False sentence ("Is this sentence right?", buttons Yes / No, English in A1 words).
  - Matching has two equal columns (`.match-columns.halves`).

### Quiz screen parts

- **Quiz header:** Back and the "topic · type" line share one row (under 400px the line sits under Back), then progress, running score, timer text (`.quiz-meta`) and a rounded timer bar (`.timer-bar`, states `.is-low`, `.is-extension`).
- **Quiz size** (owner): from 1000px wide the quiz takes the biggest of `CONFIG.QUIZ_FIT_ZOOMS` that needs no scrolling (`fitQuiz()`; on a new question and on resize, never when the answer appears). Landscape from 800px: the feedback and Next sit beside the question. Short landscape (up to 500px high): answers in two columns. From 900px the corrected Matching pairs are 2 by 2.
- **Phone sentences** (up to 600px): weight 500, size from 1.25rem (up to `CONFIG.PROMPT_SHORT` letters) down to 1.1rem (`PROMPT_LONG`), set before the question shows.
- **Feedback box:** the points sit in its top right corner, on the heading's line.
- **Finished topic** (owner): a round green tick before the arrow on the topic list, once every question type of the topic was done at least once, any difficulty (`achTopicDone()`; kept with the achievements, so "Clear history" does not remove it).
- **Question card** (`#quiz-question.card`): options are full-width 56px buttons. True / False are side by side.
- **Feedback box** (`.feedback.ok` / `.feedback.bad`): a green or red tint.
  - **Each fact is said once** (owner): a line that only repeats another is left out.
  - Example: a correct Fill answer typed in an accepted spelling shows "Correct!", the note `Also correct: "blond".` and the points, without an "Answer: blond" line.
- **Partly right** (a misspelled Fill answer, a Matching question with 1–3 correct pairs): uses the **level color**, never green or red.
  - Feedback box `.feedback.partial` (accent-soft background, accent heading "Almost!" / "Partly correct.").
  - Result card `st-partial` (accent left border).

### Word bank and blanks

- **Word bank and typed blank** (`.word-bank`, `.chip`, `.blank-input`):
  - A row of outlined pill chips (display only) above the sentence; no box around them (owner, 2026-12-25).
  - The blank is a text input inside the sentence: only an accent underline (a light tint while focused), so the sentence reads as one line.
  - Its width is fixed (8.5em, on phones 6em), so it never hints at the word's length; it grows only when the typed word is longer.
  - After Check: see `docs/DESIGN.md`, the Fill answer style. An opening quote and the closing punctuation never part from the blank.
- **SmartBoard Fill** (`.chip` buttons, `.blank-slot`):
  - The bank words are tappable pills. A tap puts the word into the blank at once; the placed one is faded with a dashed border.
  - The blank is a tappable box with the same size and accent underline as the typed blank. Tapping the word in it takes it out.
  - After Check it behaves like the typed blank.

### Matching columns

The selected item (`.is-selected`, either side) is solid accent with light bold text, also under the mouse (the hover and press rules are beaten on purpose); the hint line `.match-hint` above the columns keeps its height so nothing jumps (owner's mock-up, 2026-12-09).

**Matching** (`.match-columns`, `.match-item`) has two columns in one grid: the two boxes of a row are always the same height (owner, 2026-12-25).

- **Phones:** the word column is only as wide as its longest word (words never break in the middle), and the meanings get the rest. The pair number badge sits on the box's top right corner. So long meanings don't wrap into tall, narrow boxes.
- **From 600px:** equal columns, with the badge inside the box on the right.
- A selected item gets an accent outline and tint. Paired items share a round number badge.

### Results screen cards

- A hero card with the big score in the accent color, the summary and the actions.
- Then one card per question with a colored left border: green (correct), red (incorrect), accent (partly right), gray otherwise.
- Actions: **Next exercise** (primary, hidden after the very last quiz), Retry, Main menu. They wrap on phones.
- **See your history** (`.history-link`): a quiet link under the buttons (the History icon and the words, accent color, no box). It opens the History; Back there returns to the results.

### History list cards

The History screens (`#screen-history`, `#screen-history-detail`, `css/history.css`, `js/history-screen.js`; owner's design) use the neutral accent, like the main menu. In the Halloween theme the cards get the 2px orange outline.

The list shows one short card per play, newest first (`.history-row`, a two-column grid):

- the theme in semibold, with the "Teacher" tag beside it; the score at the right (accent color, 1.5rem, without "/ 100");
- one muted line: level · type · difficulty · day ("19 Nov"); a teacher-made test adds the teacher's name;
- a thin (4px) bar of the results, the same as on the results screen.

Kinds of play:

| Play | Card |
|---|---|
| With saved questions | a button (no arrow) |
| Perfect, with nothing saved to open | a plain card |
| Not graded | "Not graded" in small muted text instead of the score |
| Quit | not pressable: see below |

- A **quit play** is a quiz cut short by a reload, a closed tab or a closed browser (owner).
- It is dimmed: the theme, "Quit · level · type · difficulty", and the playlist's round play button (32px to see, 46px to tap; "Play again" read aloud). No bar.
- The button starts the quiz again **from the beginning**, never where it was left.
- "Quit: n" in small muted text under the subtitle counts the quit plays.

Under the cards:

- "Showing x of y", then a **More** button: 10 more rows each press (`CONFIG.HISTORY_PAGE_SIZE`), hidden when all are shown.
- An always visible **"How your history works"** block (owner: always in view): a thin line, a centered muted title and four muted notes.
  - The 500-play note.
  - "a quiz you leave is saved as Quit".
  - "Play again starts the quiz from the beginning".
  - "Quit plays are not counted in your overall result".
- At the very bottom, two **quiet red text buttons**, "Clear history" and "Reset calculation" (owner): plain text in the red of the theme, no box, small, centered, under a thin line.
  - They are far from the More button, so they are not pressed by accident. Each is shown only when there is something to remove.
  - Each opens a pop-up that says what goes, what stays and that it can't be undone. **Cancel is the filled main button**; the action is the plain second button.
- An empty history or blocked storage shows one muted message instead.

### History overall result and tips

**Overall result block** (owner; `#overall`, `.card.overall`), at the top, above the cards:

- a small muted title "Your overall result";
- the **switch** All plays / Recent plays: the same `.segmented` control as the theme choice in Settings, the chosen side filled with the accent color;
- the number out of 100 (accent color, large, whole number);
- one calm comment line, **only from 3 plays on**; with fewer plays there is no comment, only the "few plays" line;
- the small difficulty pills (the same pills as the cards, an en dash where a difficulty has no plays);
- muted small notes: "Your last n plays." in the Recent view, the weights line, and "Play a few more quizzes for a fairer picture." while there are few plays.

On a brand-new History the block is not shown (the list message says it). After a reset of the calculation it shows only a muted empty text. It follows the Halloween 2px outlines through the shared `.card`.

**"Tips for you" card** (owner; `#tips`, `.card.tips`), under the overall block:

- A muted title, then at most two tips, each a **round icon** (28px, a thin line icon inside) and **one sentence**.
- The icon tone says what kind of tip it is. **Never red.**

| Tone | Tips |
|---|---|
| Green | praise and good news (new best, trend, welcome back) |
| Blue | a suggestion (difficulty, question type, retry) |
| Gray | the review pointer |

- The review tip is a sentence only. The retry tip has an outlined accent button "Try this quiz again" (the same look as Play again).
- The card is hidden when no tip applies.
- On the results screen the same row (icon and sentence, no button) sits in a small card under the score card (`#results-tip`). It shows one tip about the play just finished.

### History detail screen

- The path is the title, with the date and type under it.
- Then the results-page hero card (score and counts, no buttons) and the heading "Questions to review" (small, muted, capitals).
- One card per question, in the look of the results page (colored left edge by result):
  - the question number, with a small **tag** on the right; every missed question has one;
  - the question, Your answer, Correct answer, the note, "Extra time: used" and the explanation.
- The points are not shown (owner).
- **Back** returns to the same list with the same rows and the same scroll position.

| Tag | Color |
|---|---|
| Incorrect | red |
| Partly correct, Misspelled | accent |
| Skipped, Not answered, Time ran out | muted gray |

### Settings page cards

The Settings page (`#screen-settings`; owner) is a normal screen: Back button, title "Settings", then three cream cards under small muted capital headings.

| Heading (Turkish) | Rows |
|---|---|
| Language (Dil) | Language |
| Look (Görünüm) | Theme, Trick or Treat |
| Play (Oyun) | Sound, Same duration, SmartBoard mode |

- The text keys are `settingsGroupLanguage`, `settingsGroupLook`, `settingsGroupPlay` (Turkish by Claude, for the owner's review).
- Cards (`.settings-card`): surface color, hairline border, soft shadow, radius 16px, side padding 16px. Rows inside a card are separated by hairlines.
- Back returns to the screen it was opened from. The top bar is the full bar with the gear pressed (it does nothing).
- The accent is the neutral warm ink.

### Language toggle

**Pill switches** (owner, 2026-12-25): every `.segmented` switch (theme, mode, History, My playlist) and the welcome theme tiles look like the Language pill; one accent highlight slides under the choice. In Settings and the welcome pop-up the Language pill is full width, 50px. A browser without `:has` keeps the filled button and the ringed tile.

`.lang-toggle`, `.lang-thumb`, `.lang-lbl` (owner): a calm **sliding pill**, 176 × 44px, fully rounded.

- The track is a faint level-accent tint (11% accent over the surface) with a 1px accent-tinted border.
- **Both names are always visible**, "English" and "Türkçe", in medium weight (the same on both, so nothing shifts): muted on the inactive side, `--on-accent` on the active one.
- The pill has an accent fill, sits 3px inside the track on every side, and has a soft shadow and a 1px light edge on top.
- It glides to the chosen side in 0.3s (`cubic-bezier(.22,.9,.3,1)`, under the 350ms limit) and shrinks to 0.98 while pressed, like the other buttons.
- It is a `div` with `role="switch"`, **not a button**, so there is no hover color change (the owner disliked a gray hover patch).
- Keyboard focus shows the same 3px accent ring as the other switches.
- A tap on the left or right half picks that side. Left / Right pick a side; Space / Enter switch.
- Under "reduce motion" the slide is off. The row wraps (name above, toggle below) if a very narrow screen needs it.

### Halloween walker drawing

`#walker`, `js/halloween-walker.js` (owner; Halloween theme only): a short decoration along the bottom.

**Look:** a **dark silhouette** style.

- Figures are filled `#171009` with a thin orange rim (`#FF8A1F`).
- A faint lantern glow: two thin amber rings and a ring of light on the ground, flat, no blur.
- A hooded, cloaked figure (dark face opening, two small glowing eyes) holds a lantern up in one hand and a rope in the other.
- The rope ties around the wrist of a skeleton that lies on its back and is dragged.
- The skeleton slides with slow bumps, its skull and legs swing loosely, small dust puffs rise behind it and a scratch line trails on the ground.
- The figure's feet lift and land, its cloak sways, the lantern swings and the flame flickers.

**The one pass per visit:**

- It starts a few seconds after the page opens. When the switch was turned on in Settings, it starts a few seconds after the player leaves the Settings page, so it is not hidden behind the page.
- It walks in from the left and eases to a stop in the middle. The rope goes slack and the skeleton slides a little further.
- The face turns back toward the skeleton for a moment. Then it walks on: the skeleton lags and the rope pulls tight.
- Now and then it gives the rope a hard tug (the skeleton jerks forward). It leaves on the right.
- It never returns in the same visit.

**Behavior:**

- It lives behind everything and outside the screens, so changing menus never cuts it.
- It cannot be tapped and is hidden from screen readers.
- With "reduce motion" it does not run. It is not on the quiz screen.

**Sinking:** when a quiz is about to start while the walker is still on screen, this takes about 2.2 s, and then the quiz starts.

1. Everything stops.
2. A hole opens in the ground: a gap in the ground line with glowing orange ends, a flat beam of light shooting up and a pool of light on the ground.
3. The lantern flares. The figure sinks into the hole (clipped at the ground line) while sparks and dirt fly up, and the lantern light goes out.
4. The rope drags the skeleton along the ground into the hole.
5. The hole closes.

### Menu tree panel

`.tree-overlay`, `.tree-panel`, `.tree`, `.tree-step`, `.tree-here`: a panel with the dimmed page behind it. No blur: a blur is recomputed on every animation frame and made the pop-ups choppy.

- **Wide screens (600px and up):** a full-height drawer on the right, about 340px wide.
- **Phones:** a bottom sheet with rounded top corners, at most 75% of the screen height, scrolling inside if needed.
- The five menu steps form a vertical tree, each one level deeper (14px) than the step above, joined by a thin elbow line (level-accent line color) and marked with a dot in the level accent.
- A step is a button of at least 56px: a small muted caption above its bold value.
- The step being chosen has an accent-soft background, a ring around its dot and a small accent pill "You are here".
- Steps not chosen yet are muted, with a hollow dot, and disabled.
- The tree uses the **level accent, not green** (green stays for answers only; owner).

### Modal pop-ups

**Modal** (`.modal-overlay`, `.modal`): a card with a soft shadow over a dimmed page.

- No blur, for smooth animation. The dim fades in over 0.2s, then the card rises.
- It always opens scrolled to its top. The main button is focused without scrolling the card.
- While it is open the page behind is `inert` (keyboard focus stays inside), and focus returns to the opener when it closes.
- A pop-up may have no title (the reload notice, owner: one sentence and one button). The title row is then hidden, and the sentence names the pop-up for screen readers.
- **Every new pop-up must keep this behavior (owner's rule): use `openModal()`.**

### Word cards

The **"Game words" pop-up** (`css/word-cards.css`, `js/word-cards.js`) is a modal before every vocabulary quiz (and Retry). Owner's choice from mock-ups, 2026-12-25; it replaced a list of tinted rows.

- **One card at a time:** the word in a colour gradient (darker on the light theme) with its speaker beside it, the word type, the meaning. A glowing multicolour edge turns slowly. The edge of a second card shows underneath, except on the last word.
- **A real card:** it stays solid, never fades, and leaves straight to the side it is pushed (the arrows: › to the left, ‹ to the right). The next word already lies underneath and comes up. Nothing may cut a sliding card with a straight line, and the card on top is always the one leaving.
- A card's lines **pop in one by one** (the page change style). "+ n more meanings" opens the space smoothly.
- Under the card one long **pill**: two round arrows and "3 of 8". No dots and no instruction line.
- One button, **Start** (primary), always visible; a round **back arrow** (`#modal-back`) left of the title leaves to the Difficulty screen.
- On a screen too short for the pop-up it scrolls as usual. Reduced motion: cards swap with no movement.

### Pronunciation button look

`.audio-btn` (owner): a 24px round speaker button right after the word, in the Word list and on the word cards. The touch area is 44px.

- At rest: a 22% accent tint and a thin accent outline (a plain tint is nearly invisible on the cream light surface).
- While the sound plays, for exactly as long as it lasts: a solid accent fill with a soft halo and the two-wave speaker.
- A word with no recording keeps the button, muted and inactive, with the small muted note "Coming soon" / "Yakında" in italics next to it.
- It plays even when the sound switch is off.

### Dictionary page

`#screen-dictionary` (`css/dictionary.css`; owner's mock-up "tap to open").

- A normal page. The search row stays at the top while the results scroll.
- It belongs to no level: the **neutral accent**. Only the level tags and the word types in the meanings use level colors.
- Search row: a rounded field with a clear button (no search button). Empty page: the last words looked up as one list (`.dict-recent`); new results pop in one after another. Playlist rows are separate cards with a one-line title.
- Results: one rounded list for each group under a small muted heading. A row is 52px or taller; the open row is lightly tinted and its meanings follow. An example sentence is one line under its meaning: a small level-colored label (e.g. / örn.), then muted text (`.dict-ex`).
- The typed letters have a soft highlight. A level tag is small, outlined and tinted in its level color.
- In the Halloween theme the panel has the 2px orange outline.

### Word list notebook page

The Word list screen (`#screen-vocab`, `.vocab-rings`, `.vocab-page`, `.vocab-ribbon`, `.vocab-sub`, `.vocab-topic`, `.vocab-tab`, `.vocab-words`; owner's design) is a **spiral-bound notebook page** with folder tabs.

- It is a normal screen (Back button and the page), not a pop-up, because a long list needs normal scrolling and a Back button.
- It must never look like the main menu, so every step sits on the same notebook page.
- Six round **spiral rings** (muted color, 12 × 20px) sit above a page card (surface color, the normal card border and radius, 34px above and 22px at the sides inside).
- A **ribbon** hangs from the top right corner of the page: 38 × 56px, the level accent with a notched bottom, the level code in medium weight. It shows on the list step only.
- The title is "Word list" (topic step) or the topic's name (list step), the same size as every title, with room for the ribbon.
- Under the title, a small muted line (0.9rem) says what to choose or, on the list, "Word list · 55 words".
- The screen takes the chosen level's accent. There is no menu tree here.
- A part with no questions shows one muted line, "There are no words here yet."
- Everything uses the theme tokens, so it works in light and dark mode. In the Halloween theme the page card gets the 2px orange outline.
- There is no new motion (the screen fades in like the others).

### Word list level tabs and topic rows

The screen opens on the topic step of A1.

- Five **tabs on the page's right edge** (`.vocab-levels`, `.vocab-level-tab`) switch the level: 40 × 46px, 48px wide when chosen, rounded on the outer side.
- The chosen tab is solid in its level color with the on-accent text. The others are pale with a hint of their level color.
- A level with no real vocabulary quizzes is **softly grayed** (no dots).
- The page leaves 46px at its right for the tabs and is at least 340px high.
- The **topic step** is **plain rows**, 56px high, with thin dividers: the topic name on the left, the number of its words on the right in muted small text.
- A gray topic has the "Not finished" tag instead of a number. Hover tints the row with the accent-soft color.

### Word list words and folder tabs

The list step has **four equal folder tabs**, one for each difficulty that has words.

- 44px high, rounded top corners. The open tab has the page color and medium text and joins the word panel; the others are accent-soft with accent text.
- 0.82rem, and 0.75rem under 360px so "Very Hard" never breaks.
- The tabs work with Left, Right, Home and End.
- The **word panel** under them has a thin border and rounded corners except the top left.

A **word row** has 14px above and below and a thin divider.

- The word is 600.
- Then **one line for each meaning:** the type in small italics in the level accent color, a dot, the meaning in the normal text color. So the type and the meaning never look alike (owner). The lines of one word start at the same left edge.
- **No word type is underlined, and nothing is starred or labeled** (owner): the list shows every meaning of the word, in stored order, not the one a game uses.

The "Game words" pop-up has its own card look (see "Word cards").

### "What's new?" button and pop-up

`js/versions.js`, the footer rules in `css/results.css`, the "What's new?" pop-up rules in `css/dialogs.css` (owner). The sparkle icon, the folded older versions, the date format and the missing final period are Claude's defaults to review.

- The footer shows two link buttons side by side, **Credits** and **What's new?** / **Yenilikler neler?**, with a small dot between them. A small sparkle icon in the level accent comes before "What's new?". The footer wraps on a very narrow screen.
- The pop-up (`openModal()`, dismissible) is titled with the same text and holds one card for each version (16px corners, a 1.5px line).
- A card has a badge in the accent color with the version ("v1.0"); the "Latest" / "En yeni" tag in the A1 teal on the newest; and the date at the right in small muted type ("24 November 2026" / "24 Kasım 2026").
- Under them: the tagline in 600 weight (no final period) and the list, with a small teal check in a round tint before each line.
- Older versions are folded rows (`<details>`): a firm row with the number, the tagline, the date and a small arrow that turns when it opens.
- The list area scrolls inside the pop-up (max height 90% of the screen minus 190px), so the main **Close** button (a 52px pill) stays in view.
- Texts: `whatsNew`, `whatsNewLatest` in `I18N`; the versions are in `VERSIONS`.
- v1.1 tagline: "A2 is here" / "A2 geldi" (approved by the owner, 2026-11-30).
- v1.4 tagline: "A fresh new look" / "Yepyeni bir görünüm" (2026-12-25; the Turkish lines are not reviewed yet). Its 9 lines are in `js/versions.js`.
- v1.3 tagline: "B1 and B2 are here" / "B1 ve B2 geldi" (my proposal, 2026-12-22; the Turkish lines are not reviewed yet). Its 7 lines are in `js/versions.js`.
- v1.2 tagline: "Make your own playlist" / "Kendi alıştırma listeni yap" (my proposal, 2026-12-10: the owner has not named it yet; the Turkish lines are not reviewed yet). Its 6 lines are in `js/versions.js`.
- v1.0 tagline: "The first version of Verba" / "Verba'nın ilk sürümü". Its 15 lines are in `js/versions.js`.
- Turkish reviewed by the owner: lowercase feature names inside a sentence, "Telaffuz düğmesi" for the pronunciation button.

### Locked-level pop-up and lock tags

`js/dev-lock.js`, the "Locked-level pop-up" rules in `css/dialogs.css`, `.lock-tag` in `css/layout.css` (owner).

- A locked level button (C1) has the soft look of an unfinished button (`.is-unfinished`, its own level color, paler) and the pill tag "Locked" with a small lock icon in front (`.lock-tag`, 12px icon).
- A single part of an open level can be locked the same way (`CONFIG.LOCKED_PARTS`: A1 Grammar, A2 Grammar).
- A locked Word list level tab is pale like a grayed one (`.is-locked`).
- A tap opens the normal pop-up (`openModal()`, dismissible: Escape, a click outside and Back mean "Go back").

The pop-up holds, in order:

1. a round 48px lock icon, and the text with the level's colored tag;
2. a small muted capital label "DEVELOPER PASSWORD";
3. a 48px password field (a firm 1.5px line, `--ctrl-line`) with a 48px firm eye button that shows or hides the text;
4. a red message line under it (`role="alert"`). A wrong password also turns the field's line red, so color is not the only signal;
5. two 52px pill buttons: **Go back** (the accent main button, the one for normal players) and **Continue** (a firm button: `--ctrl-fill`, `--ctrl-line`, `--shadow-ctrl`).

On a phone the pop-up stays above the keyboard. The keyboard focus starts in the password field, and Enter presses Continue. After a right password the pop-up closes, the lock tags go and the level opens.

### Welcome pop-up frame and buttons

`js/welcome.js`, the "Welcome pop-up" rules in `css/dialogs.css` (owner): the normal pop-up (`openModal()`, 20px corners) used for six pages.

- Top: the small muted line "Step 2 of 6" and a progress bar of six 4px parts (the reached ones in the accent color).
- Each page has a 1.4rem / 600 title and fades in by 6px when the page changes (not after a tap on a control; off under "reduce motion").
- **Buttons are firm controls** (the owner found a pale fill and a faint border invisible at rest): a tinted fill (`--ctrl-fill`), a firmer 1.5px line (`--ctrl-line`) and a soft shadow (`--shadow-ctrl`) on the round Back arrow (52px), the theme tiles and the Language pill.
- The word chips have the same firm line and shadow, on the surface color.
- **Next / Let's go** is a 52px pill in the accent color with a bold label and an arrow.
- The firm look is always visible, not only on hover.
- **No Skip, and no closing by Escape, a click outside or the browser's Back button.** The only way out is "Let's go".
- The pop-up remembers the page reached (`docs/ROADMAP.md`, "Welcome pop-up").

### Welcome pop-up pages

| Page | Holds |
|---|---|
| 1 | the title; the bubbles "Hello!" (level-teal tint) and "Merhaba!" (neutral); a small muted capital label "LANGUAGE"; the Language pill at full width (50px, the thumb with the firm shadow) |
| 2 | three **theme preview tiles**: a mini page in the theme's own colors (Auto half and half) with the name under it |
| 3 | a card with the SmartBoard name, the normal switch, its help text and a dashed **demo box** |
| 4 | four numbered lines, each with a small sample |
| 5 | two cards with a round icon each |

- **Page 2:** the chosen tile has a 2px accent ring and a small check badge at its top right corner. The tiles are grayed out while Trick or Treat is on.
- **Page 3, switch off:** a blank with a blinking caret ("Type the missing word.").
- **Page 3, switch on:** tappable word chips ("Tap a word to put it in the blank."). The placed word turns dashed and muted; tapping it again takes it out.
- **Page 4 samples:** the level codes in their level colors; the four question type names as small outlined tags; the four difficulty names with 1 to 4 dots; a Word list row (the word, the round sound icon, the type in italics and the meaning).
- **Page 5:** the first card has a strip of the level codes with only the finished ones solid (`CONFIG.WELCOME_FINISHED_LEVELS`), the others at 35% strength.

### The opening

`.splash` (`css/layout.css`, `openingPlay()`; owner's mock-up 2, 2026-12-25): "Verba" alone in the middle, its letters popping in one by one, then it fades and grows a little while the page (or the welcome pop-up) pops in. None with reduced motion.
