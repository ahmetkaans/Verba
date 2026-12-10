# docs/ROADMAP_TEACHER_MODE.md

## Roadmap: teacher mode and the games list

The agreed design of **item 10 and item 23** (the games list, the Student / Teacher switch, shared codes). Moved here from `docs/ROADMAP.md` on 2026-12-09, because the roadmap file got too big. The list of all items stays in `docs/ROADMAP.md`.

**Planned with the owner in chat on 2026-12-09. Nothing is built; no game file is touched. Start here for the planning window:** read this section, then "Item 10: the two modes" and "Item 23" above; make mock-ups first; ask before every change of what students see or what is saved (AGENTS.md rules 1 and 17).

**A "game"** is one quiz: a level, a topic, a question type and a difficulty (item 23).

### Agreed (owner)

- **Mode switch:** Student (default) and Teacher sides. On the welcome pop-up for new visitors, and in Settings as the same switch. Someone who already saw the welcome pop-up (`lg-welcome-seen`) never sees it again because of this feature and starts in Student mode; they find the switch in Settings. A browser that cannot save settings stays in Student mode. Switching mode never deletes a list (item 10).
- **The "+" button:** a small button on **each difficulty button** (it adds exactly that game). When the game is on the list it shows "−", which takes it off again. Same in both modes. **No "+" inside a quiz** (owner, 2026-12-09: a tap during a timed question is a risk, and nothing new is learned there).
  Instead, **in Teacher mode only**, the results screen has a button to add (or remove) the game just played; Student mode does not show it.
- **The list pop-up:** every game in a clear, uncluttered row (level, topic, question type, difficulty) with a "−" button; it scrolls when long. Teacher mode has a **"Create link" button** (owner, 2026-12-09; replaces the link that updated after every add or remove): it makes a frozen copy of the list as a link; the link then shows with a Copy button. Changing the list later needs a new link.
  (Mock-up 2 E still shows the old automatic link: redraw it when this is built.)
- **Notification:** a short message slides in from the top ("added to your list", "removed from your list").
- **Student mode:** the same button opens **"My playlist"**, the student's own list.
- **A teacher's link opened by a student:** the menu gets a second button, **"Games from the Teacher"**. It is hidden until the first link is opened, and it is saved in the browser. The student's own "My playlist" is never changed by a link.
  - A **new link replaces** the old teacher list. The first link: no pop-up. A later link: a pop-up says the old teacher list will be gone, with the games finished on it, and that the student's own list stays saved, with two buttons (open the new list / keep the old one). The same list again: no pop-up.
- **History:** a short tag "Teacher" (changed by the owner on 2026-12-09, mock-up 7 frame X) on every play started from "Games from the Teacher". Plays started any other way get no tag. Old rows get no tag; the tag stays after a replace. Score and counts are unchanged. One shared tag style with the later "Teacher-made" tests (item 10).
- Both lists are saved in the browser. Teacher mode says that the game has no server and a browser may lose its storage (item 10).

### Also agreed, second round (owner, 2026-12-09)

- Limit of **20 games** per list (item 23 suggested the same). When it is full the "+" says so.
- The notification has an **Undo** button (no "Are you sure?" question, item 10). With "reduce motion" it fades instead of sliding (README "Testing").
- The "+" is a separate button with space around it, so a phone tap does not add a game by accident (size: see the mock-ups below). Unfinished (gray) games get no "+".
- **Order:** each row has a drag handle (six dots, vertical) on the right; the teacher holds it to move the game up or down. Same in the student's own lists.
- **No copying** from the teacher's list into the student's own list (owner: not needed).
- **Placement:** ONE menu button, "My playlist" (a pill like Word list and Dictionary), next to them on a wide screen and **under** them on a phone (owner, 2026-12-09; replaces separate "My list" and "Games from the Teacher" buttons). Its pop-up shows the list at once; once a teacher link has been opened, a two-part switch "My games | Teacher's games" appears at the top (before that, no switch).
  A teacher link opens the pop-up on the teacher side. The teacher side has a quiet "Clear the teacher's list" link. Teacher mode may name the button "My list" (not mocked yet).
- Start on a list row, and "Next game on your list" offered at the end of a game (never started by itself, so no timer runs by surprise). The next game comes from the list the student started from.
- The link only carries the games. A link already sent does not change when the teacher edits the list afterwards: the teacher sends the new link. From a folder (offline) the button copies only the code; if the browser blocks copying, the code is shown in a box to copy by hand (item 23).

### Mock-ups approved (owner, 2026-12-09)

- **Mock-up 1 approved (owner, 2026-12-09):** the switch on its own new, sixth welcome page ("Who is playing?"); the round "+" in the top right of each difficulty card, 44 px. The "+" in the quiz corner was dropped (see "The + button"); a teacher-only add button on the results screen replaces it (to be shown in mock-up 3).
- **Mock-up 2 approved (owner, 2026-12-09), the list pop-up:** one row layout in both modes. A bold topic title; under it "level · question type · difficulty" (same font and size, level in its color); on the right a play button, a small flat "−" button and a smaller six-dot move handle (touch areas stay about 44 px).
  A "Play all in order" button above the rows, starting at the top; "Next game" is offered after each game (never started by itself). Only a ✕ closes the pop-up (no bottom Close button). Teacher mode adds the link and Copy above the rows. No Start button and no tap-on-row to start.
  Dragging: the row follows the finger or mouse, the others slide aside, it stays where it is dropped; the row cannot leave the list area (no scroll bars).
- **Mock-up 3 approved (owner, 2026-12-09), the results page:** after a game from a list, the list pop-up opens on the results page. The finished game's play and move buttons fade out and a green tick takes the play button's place (no "Finished" text; the "−" button never moves or fades).
  The row then glides to the **end of the list** and stays there dimmed with the tick (the count reads "4 of 20 games · 1 finished"). With "Play all in order" the next row is highlighted (soft tint, thicker level bar, filled play button, "Up next" tag) and the top button becomes "Start next game". About 2 seconds in all; with "reduce motion" fades only.
  Mock-ups: `.gitignore/drafts/mockups/teacher_mode/teacher_mockup_1.html` to `_7.html` (frames: `teacher_frame_*.html`).
- **Mock-up 4 and 5 approved (owner, 2026-12-09):** built with the game's own CSS (`teacher_frame_menu.html`, `teacher_frame_games.html`, shown through the local preview server).
  The replace pop-up: title "Open the new list from your teacher?", "Your old teacher list will be gone.", two boxes (old list: games and how many finished; new list), a main "Open new list" pill and a flat "Keep my old list" pill, and "Your own "My playlist" list stays saved." (suggested texts, English only).
  Row design in the list pop-up: the title and the "level · question type · difficulty" line are one tight block on the left; the round icon buttons of the game (36 px: play, "−") and the small six-dot handle on the right; the finished tick takes the play button's place. Switch inside the list chosen over a choice pop-up.
- **Mock-ups 1 to 3 rebuilt with the game's real CSS (owner approved, 2026-12-09):** frames `teacher_frame_welcome.html`, `teacher_frame_plus.html`, `teacher_frame_list.html`, `teacher_frame_results.html`.
  Teacher mode only: on the results screen a plain link-style line "+ Add to My playlist" (turns into "− Remove from My playlist") sits under the buttons, above "See your history" (variant J; the full-width pill I was not chosen).
- **Mock-up 6 approved (owner, 2026-12-09), the notification:** a small dark bar centered at the top, only as wide as its text, sliding in from the top (fade with "reduce motion"), with a thin line that drains over 4 seconds. Texts: "Added to your list", "Removed from your list", "Your list is full (20 games)" (the "+" buttons are dimmed then; no Undo).
  **Undo only when a row is removed inside the list pop-up** (it puts the row back in its place); the "+" and "−" on the difficulty cards show the note with no Undo, because pressing the button again reverses it. The note must sit **above** the pop-up's dark backdrop (the game's backdrop is layer 900; the mock-up used 9999). The Undo button is bold text with no underline.
- **Mock-up 7 approved (owner, 2026-12-09), the History tag:** frame X. The tag "Teacher" (the game's outlined pill, same style as the "Quit" tag) sits right after the date and time; the score stays at the top right, level with the time. The date line spans the row so both fit. Check long dates and Turkish in the real build (a longer month name can push the tag onto its own line).
  The later "Teacher-made" tag uses the same style and place. A History filter for teacher games stays a reminder for later.
- **Mock-up 9 approved (owner, 2026-12-09), ONE clickable mock-up of the code flow** (`teacher_mockup_9.html`, frame `teacher_frame_all.html`; replaces the link texts and the earlier mock-up 8). Teacher side of "My playlist": a wide "Create code" button with a note; nothing is made until it is pressed.
  After it, a code box: the six digits large and centred ("482 913"), a small "Create a new code" link right under the code, then two buttons side by side, a dark "Copy the link" and an outlined "Copy the code" (both show "Copied"). If the list changes later the code turns grey with a note ("The code still opens the old list").
  **Same ordered games = the same code** (owner): pressing "Create a new code" on an unchanged list, or after putting the list back, returns the existing code; another order, another game or another length gets a new code. A code is never reused for a different list.
  Student side: the tabs "My games | Teacher's games"; the teacher tab has the code field with "Open" (the link opens the same screen without typing; the field stays for the folder copy, the board and broken links); after six digits "Open this list?" (or the replace pop-up when an old teacher list exists); errors "Code not found" and "no internet". Settings has the Mode switch (Student / Teacher).
  **The home screen's "Verba" title and tagline move to the top-left corner**, level with the buttons (a change of the real home screen as well; where the level cards start is still to be designed). Draft texts 34 to 46: English approved by looking, Turkish still under the owner's review.

### Decisions, texts and the Google Sheets code

- ~~English and Turkish texts for every new message~~ DONE: all 33 texts approved by the owner on 2026-12-09, in `.gitignore/drafts/mockups/teacher_mode/teacher_texts.md` (copy them into `game/js/texts.js` when building).
- **Decided (owner, 2026-12-09):** a finished game is **moved to the end and marked with a tick** (not removed), so no Undo is needed for it; the play button opens "Words in this game" first.
- **Finished games (owner, 2026-12-09, option A):** "Play all in order" skips finished games; when all are finished the top button reads "Play all again" (starts from the top, changes no ticks). A game counts as finished only when started from the list (play button or Play all), never from the menus, and never on a teacher's own "My playlist" list (a teacher only tries a game there).
  A finished row keeps its tick and has no play button; there is no un-tick and no new button. To practise a finished game again a student uses the normal menus.
  The same link opened again changes nothing (the ticks stay); a different link replaces the list, clears the ticks, and the replace pop-up says so (owner, 2026-12-09; suggested text: "Your old teacher list will be gone, and so will the games you finished on it.").
- **Button name (owner, 2026-12-09):** both modes use the same menu button and pop-up title, **"My playlist"** (the list is the same one in both modes). Turkish: "Alıştırma listem" in both modes (owner, 2026-12-09; "Paylaşım Listem" is dropped).
  All other new texts, English and Turkish, are drafted in `.gitignore/drafts/mockups/teacher_mode/teacher_texts.md` and still under the owner's review.
- **Google Sheets idea (owner, 2026-12-09, order decided, details being planned):** one central Google Sheet, behind a small Apps Script web app, saves a teacher's frozen list under a six-digit code; the link ends with the code (e.g. `#123456`) and a student's game fetches the list from the sheet. Student lists stay in the browser.
  Owner accepted: the script must check game keys, cap the length and rate-limit writes, and **never give out a code that already exists**; the same code space must carry **teacher-made tests** later (item 10 "the test maker": a row has a kind and a format version, so a six-digit code can name a whole test); owner accepted (2026-12-09):
  after typing a code the game shows what it found and asks "Open it?"; abuse of free text is handled by a "made by a teacher, not by Verba" note, plain text only, limits and hand deletion (sign-in later) (it draws a random code, checks the sheet, and draws again if taken); if the Google account or script goes, those links die (a self-contained link never dies); a sent link stays frozen;
  one "Create link" button, not a write on every tap.
  **Order decided (owner, 2026-12-09): start with the sheet code** (the self-contained link may come later as a fallback). Decided: games in a code that cannot be played are skipped and the student is told how many; a code never expires (the owner deletes old rows by hand). Answered (mock-up 9): a student can open a link or type the code in a field on the "Teacher's games" tab. Still open: the Turkish texts for the code flow (34 to 46).
  See `.gitignore/plans/PLAN_teacher_mode.md`.
- Mock-ups and texts: all done and approved (2026-12-09). Nothing is built. Before any code: the owner's go-ahead (AGENTS.md rules 1 and 17), then `docs/DECISIONS.md` and the file map rows for welcome, menu, results, History, Settings.

### When it is built, and a reminder

- The limit goes in `CONFIG` and the README Configuration table (AGENTS.md rule 5). New storage keys, `I18N` texts, `docs/GAME_SCREENS.md`, README, `docs/FILE_MAP*.md` and `docs/DECISIONS.md` change together (rule 11). The History gets one more saved field; check it with the play-through tests. AGENTS.md rules 2, 3 and 11 may need an extra line (item 10).
- Test all of README "Testing" (phone width, light and dark, "reduce motion", the website and the double-click offline).

*Reminder (owner asked on 2026-12-09)*: when the History tag exists, remind the owner about a History filter that shows only the teacher's games.

- **Matching tap feedback approved (owner, 2026-12-09; found while testing the list pop-up):** mock-up `.gitignore/drafts/mockups/matching_tap/`.
  - A tapped item turns solid accent with light bold text, also under the mouse; a hint line says what to tap next. **Either side can come first.** Built in `js/match.js` and `css/quiz.css`.
  - Texts: "Now choose its meaning." / "Şimdi anlamını seç.", "Now choose its word." / "Şimdi kelimesini seç.", "Now choose its match." / "Şimdi eşini seç." (grammar halves; Turkish still to be reviewed).
- **Home top bar, design F (owner approved by looking, 2026-12-10; built):** "Verba" with its dot sits right next to the home button, the line "Choose your level." is dropped, and Word list, Dictionary and My playlist become one rounded bar of three cells with thin dividers, in one row on phones (the round buttons stay on the first row) and in one row with everything else on computers and tablets.
  - The cards start about 60 px higher on a phone. The earlier title ideas (A to E) and the tile variants (G, H) were not chosen.
  - Still open: the Turkish name "Alıştırma listem" fits at 375 px, but at 320 px the first row (home, Verba, three round buttons) wraps; a rule for that and a look at dark mode, "reduce motion" and the Halloween ghost spot are needed before building. Mock-up: `.gitignore/drafts/mockups/home_history/mockup.html` (add `?show=home`).
- **History filter for the teacher's games, design A (owner chose 2026-12-10; built):** a two-button switch "All plays | Teacher" (Turkish "Tüm oyunlar | Öğretmen") above the list. It shows only when at least one play has the Teacher tag; it changes the list only (the overall result still counts every play); it starts on "All plays" every time the History opens. Built in `js/history-screen.js`.
- **Loading state for a teacher's code (owner asked 2026-12-10; built):** while a code is looked up (typed or from a link) the playlist pop-up shows a spinner and "Looking for the list…" / "Liste aranıyor…"; a link opens the pop-up at once, the answer then replaces the spinner. "Reduce motion": the ring stands still. Checked in the owner's browser: opening a code from a double-clicked copy works, and the Turkish and light-mode screens look good.
