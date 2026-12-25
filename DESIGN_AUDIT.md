# Verba design audit

Audit date: 2026-12-25, of v1.4 (47214a9). **This file now holds only the open findings.** #01 to #05 and #16 are built and published
or committed (finding numbers are never reused). What was decided for them: `docs/DECISIONS.md` and `docs/ROADMAP.md`, "Design audit".

## 0. Read this first (for the implementing agent)

- **Treat every finding as a proposal.** Challenge it, then mock it up in `.gitignore/drafts/mockups/` before touching `game/`.
- **Project rules beat this file.** Read `AGENTS.md`, `docs/DECISIONS.md` ("Confirmed decisions") and `docs/DESIGN.md` first. Anything players see (behaviour, scoring, screens) needs the owner's yes (rule 17).
- **Owner's mock-up habits:** clickable, every button works, phones at real size, show worst cases, calm motion, no clutter.
- **Already rejected, do not bring back:** bottom tool bar; round Back buttons on menu pages; "Coming soon" before the password.
- **Owner-approved looks** (change only with a clear reason): level card glow, Halloween theme, Word cards with glow edge, page-change animation "H, tuned", side-by-side feedback on wide screens, Fill answer animation, the question screen's slide and "rise and fade".
- **Phone scale:** `index.html` uses `initial-scale=0.9`, so a 390px phone lays out at 433 CSS px and everything renders at 90%.

## 1. Executive overview

**Strengths**
- One calm visual language: warm paper (light) and charcoal (dark), one accent per level, Inter in three weights.
- Menus are clear, with large targets and a short path. No horizontal overflow at any size tested.
- Right and wrong are marked by shape as well as colour.
- Main text and level colours pass 4.5:1 in both themes (measured).
- Reduced motion is handled in the CSS.

**Core weaknesses still open**
1. Time pressure and outcome are told weakly: a quiet low-time warning, results that look the same for 0 and 100.
2. The same thing is built several ways: breadcrumbs, result summaries, pop-up closing, radii, sizes, durations. There are colour tokens but no type, spacing or motion tokens.
3. Floating messages (toasts, note bar) cover things the player needs.

### Design system snapshot

**Tokens that exist** (`game/css/colors.css`)

| Group | Tokens (light / dark) |
|---|---|
| Surfaces | `--bg` #F8F3EA / #161616, `--surface` #FFFDF8 / #1F1F1F, `--border` #E8DFCF / #303030 |
| Text | `--fg` #2A241C / #EDEBE6, `--muted` #6B6256 / #A3A09A |
| State | `--ok` #1E7B3C / #6CCB8A, `--bad` #B3261E / #F08A80, `--extra` #C2410C / #FB923C |
| Level | A1 #0F7A6C/#5CC9B8, A2 #2F6FB8/#7DB1EC, B1 #6B4FC0/#A894EE, B2 #A8436F/#E89BBB, C1 #946006/#E7B54F, AWL #B4441C/#FF9A76, `--neutral-accent` #3A332A/#D8CFBF |
| Firm controls | `--ctrl-fill`, `--ctrl-line`, `--shadow-ctrl` |
| Shadows | `--shadow`, `--shadow-lg`, `--shadow-lift` |
| Radius | `--radius` 16px, `--radius-sm` 12px |
| Spacing | `--gap` 12px (the only spacing token) |
| Font | `--font` Inter 400/500/600, system fallback |

**Missing tokens:** type scale, spacing scale, pill radius, pop-up radius, durations, easings, z-index layers.

**What the CSS actually uses** (all files in `game/css/`)
- `border-radius`: 2, 3, 4, 6, 8, 10, 11, 12, 14, 16, 18, 19, 20, 21, 22, 23, 24, 25, 26, 40, 99, 999px, 50% and both variables.
- `font-size`: more than 35 values, including 0.72, 0.74, 0.75, 0.76, 0.78, 0.8, 0.82, 0.84, 0.85, 0.86, 0.875, 0.88, 0.9, 0.92, 0.95rem.
- Short durations: 0.1, 0.15, 0.18, 0.2, 0.22, 0.25, 0.28, 0.3, 0.32, 0.34, 0.4, 0.45, 0.5, 0.55, 0.6s.
- Hard-coded colours mainly in `achievements.css` (toasts) and the theme previews in `dialogs.css`.
- Weight 700 is used (`.level-btn`, `.menu-diff .menu-name`, `.menu-ic`, `.note-undo`, `.games-tick`) although `DESIGN.md` says nothing heavier than 600, and only 400/500/600 are loaded.

## 2. Audit coverage

**Viewports:** 1440×900, 1280×720, 390×844 (main), plus 800×360 and 320×568 for Matching. Emulated in the desktop app's browser pane on `localhost:8765`.

| Area | What was inspected | Themes / language |
|---|---|---|
| Home (levels), category, topic (vocabulary and A1 grammar), type, difficulty | Layout, hover, keyboard Tab, double-click | Dark, light; home also Halloween |
| Game words cards, grammar pop-up | First card, buttons | Dark |
| Multiple Choice | Right and wrong answer, Next, double-click Next, Back and quit pop-up | Dark, light, Halloween |
| Fill in the Blanks | Typed wrong and right answer | Dark, light (Turkish) |
| True or False | Right answer | Dark |
| Matching (vocabulary; grammar unanswered) | Selecting, pairing, corrected list | Dark |
| Timer | Last seconds, time-out pop-up, extra time, game over | Light |
| Results | 0, 100 with confetti, game over, mistakes list | Dark, light |
| History, history detail | Overall card, quit rows, perfect play | Dark, light (Turkish) |
| Achievements, toasts | Locked, earned, progress | Dark |
| Settings | All cards | Dark, Halloween (Turkish) |
| My playlist | Empty, 4 and 5 items, teacher mode button, note bar | Dark, light (Turkish) |
| Test maker | First step only | Dark |
| Dictionary | Empty, results, 80-character query with no result | Dark |
| Word list, words of a topic, Words you missed | Tabs, rows | Dark, light (Turkish) |
| Menu tree, Credits, What's new, locked level, reload notice | Open state (tree on phone only partly) | Dark, light |
| Welcome pop-up | Steps 1, 2, 4 (others clicked through) | Light |

**Not tested, and why**

| Not tested | Why |
|---|---|
| Real phone, real smart board, iOS Safari | Only emulation available |
| Sound and word audio | Muted on purpose |
| Reduced motion, offline double-click, offline font fallback | Pane cannot set them or open the file |
| Halloween walker, SmartBoard mode | Not observed / not switched on |
| Test maker steps 2+, teacher list codes, share links | Deeper flow; needs its own pass |
| Clear history, Reset calculation, secret surprise | Destructive or hidden |
| Grammar Fill, True/False, Multiple Choice | Grammar content is placeholder (lorem) |
| Animation frame rate and feel | Screenshots cannot judge smoothness; motion findings come from the CSS and measurements |

Unlocked C1 and Grammar with the owner's developer password (local test). Saved progress of the preview browser was backed up first and restored after.

A clipped-right-edge effect seen after resizing without reload was an emulation artefact and is **not** reported.

## 3. Findings

### High

### Medium

#### #06 — The low-time warning is too quiet
- **Area:** Design / Animation
- **Severity:** Medium | **Effort:** Low
- **Where:** `#quiz-timer-text`, `.timer-bar.is-low .timer-fill` (opacity pulse 1→0.55)
- **How It Was Found:** Light theme, 3 seconds left.
- **What Was Found:** The text "Time: 3s" looks like "Time: 60s". The only change is a fading bar in the level colour, far from the answers.
- **Design Reasoning:** A calm teal bar does not read as urgent, and the number is small (16px, weight 500). The time-out pop-up then feels sudden.
- **What & How to Change:** In the last N seconds add `.is-low` to the text and bar: colour `--extra`, weight 600. One gentle scale on the number per second at most.
- **Trade-offs / Critical Notes:** Orange also means "extra time" (striped bar). Keep the stripes as the difference. Too much alarm raises anxiety for learners.

#### #07 — Results look the same for 0 and for 100
- **Area:** Design
- **Severity:** Medium | **Effort:** Low
- **Where:** `.results-hero`, `.score-num`, `.results-line` (`results.css`)
- **How It Was Found:** 0/100 and 100/100 runs, dark and light.
- **What Was Found:** The same large accent number and layout. 100 adds confetti and a toast. 0 shows "6 wrong · 2 not answered" and "Next exercise" as the main button.
- **Design Reasoning:** No verdict in words, and the main action pushes the player onward even after failing everything.
- **What & How to Change:** Add one short line under the score by band (perfect / good / keep practising). Under a threshold make Retry the filled button and Next exercise the quiet one. Keep the number in the accent colour.
- **Trade-offs / Critical Notes:** New texts need English and Turkish from the owner. Button order is a behaviour decision.

#### #08 — A timed-out game does not say it ended
- **Area:** Design
- **Severity:** Medium | **Effort:** Low
- **Where:** `#results-summary` after "Game over" → "See results"
- **How It Was Found:** Very Hard, let the timer run out twice.
- **What Was Found:** Hero shows "0 / 100 · 8 not answered". "Time ran out — game over" is only inside question 1's card.
- **Design Reasoning:** The player cannot see why seven questions never appeared.
- **What & How to Change:** Start the line with "Time ran out on question 1", or add a small clock tag in the hero.
- **Trade-offs / Critical Notes:** Needs a Turkish text.

#### #09 — Answer options and pairs barely read as buttons at rest
- **Area:** Design
- **Severity:** Medium | **Effort:** Low
- **Where:** `.option`, `.match-item`, `button.chip` borders inside `.card`
- **How It Was Found:** Dark theme screenshots; contrast computed from the tokens.
- **What Was Found:** `--border` against `--surface` is 1.30:1 (light) and 1.25:1 (dark). The fill is the same colour as the card behind it.
- **Design Reasoning:** Non-text control edges should reach about 3:1. On a projector the option boxes disappear and only floating text remains.
- **What & How to Change:** For answer controls only, use `--ctrl-line` for the border and `--ctrl-fill` for the fill (both already exist). Compare on a light and a dark mock-up.
- **Trade-offs / Critical Notes:** Heavier boxes reduce the calm look. Try a fill change first, line second. Keep the right/wrong states much stronger.

#### #10 — Faded text is under the contrast minimum
- **Area:** Design
- **Severity:** Medium | **Effort:** Low
- **Where:** `.history-row.is-quit` text (`opacity: .7`, `history.css`); `.chip.is-used` (`opacity: .4`, `quiz.css`)
- **How It Was Found:** Computed from the token colours.
- **What Was Found:** Quit row secondary text: 3.09:1 light, 3.81:1 dark. Used word chip: 2.38:1 light, 3.36:1 dark.
- **Design Reasoning:** Small text (0.82rem) at this contrast is hard to read, above all outdoors or on a projector.
- **What & How to Change:** Replace opacity with solid colours: quit row text `--muted` at full opacity, dimming only the stripe and background; used chip `--muted` with the dashed border.
- **Trade-offs / Critical Notes:** Quit rows must still look secondary.

#### #11 — Quit plays bury real results in History
- **Area:** Design / Placement
- **Severity:** Medium | **Effort:** Medium
- **Where:** `#history-list`, `.history-row.is-quit`, `#history-quit-count`
- **How It Was Found:** History with the preview's saved data: 7 of the 10 first rows were quits; header "Quit: 101" (test data, not a real player).
- **What Was Found:** Quit rows are nearly as tall as results, repeat the same title, and each has a play button. The "Quit: N" line floats with a negative top margin.
- **Design Reasoning:** The screen is for progress. A player who backs out often sees mostly non-results.
- **What & How to Change:** Group consecutive quits of the same quiz into one row ("Quit ×3"), or make a quit row one line high, or add an "All / Finished" filter.
- **Trade-offs / Critical Notes:** Grouping changes History behaviour: ask. The "Teacher" filter already planned could share the control.

#### #12 — Achievement toasts cover content and sit above pop-ups and drawers
- **Area:** Placement & Layout
- **Severity:** Medium | **Effort:** Low
- **Where:** `#ach-toasts` (`z-index: 1000`, bottom right), `achievements.css`
- **How It Was Found:** First finished quiz at 390×844 (two toasts); opening the menu tree while a toast showed at 1280×720.
- **What Was Found:** Two toasts cover about a quarter of the phone screen, over the answer review. One stays on top of the open menu tree.
- **Design Reasoning:** It hides what the player wants to read right after a quiz.
- **What & How to Change:** On phones show one at a time, compact (icon plus title, one line), then the next. Hide or hold them while the tree or a pop-up is open.
- **Trade-offs / Critical Notes:** The secret reveal animation needs its time and two text lines.

#### #13 — The "Added to your list" bar covers the top bar
- **Area:** Placement & Layout
- **Severity:** Medium | **Effort:** Low
- **Where:** `.note-bar` (`position: fixed; top: 12px`, `games-list.css`)
- **How It Was Found:** Pressing "+" on a difficulty card, 1280×720 and 390×844.
- **What Was Found:** The bar lies over Dictionary (desktop) and over two round buttons (phone).
- **Design Reasoning:** It hides navigation just when the player may want to open the playlist.
- **What & How to Change:** Show it at the bottom centre (`bottom: 16px` plus safe area), above the footer, and above toasts if both exist.
- **Trade-offs / Critical Notes:** Bottom is also where toasts live. Give them one shared stack.

#### #14 — The path line changes what it says from screen to screen
- **Area:** Consistency
- **Severity:** Medium | **Effort:** Low
- **Where:** `.breadcrumb` on category, topic, type, difficulty, quiz, results; `#history-detail-title`
- **How It Was Found:** Walking A1 → Vocabulary → Greetings → Multiple Choice.
- **What Was Found:** "A1" → "A1 · Vocabulary" → "Greetings and Feelings" → "Greetings and Feelings · Multiple Choice" → results add "Easy (60s)". The level vanishes after the topic. History detail writes "A1 Vocabulary › Greetings and Feelings" as a large title.
- **Design Reasoning:** The level is then told only by colour. A teacher looking at a board cannot read which level it is.
- **What & How to Change:** One pattern everywhere, with a small level chip: `[A1] Greetings and Feelings · Multiple Choice`.
- **Trade-offs / Critical Notes:** The quiz header is narrow at 320–375px. The chip is shorter than "A1 ·".

#### #15 — Results and History detail summarise the same play in two styles
- **Area:** Consistency
- **Severity:** Medium | **Effort:** Low
- **Where:** `#screen-results .results-hero` vs `#screen-history-detail .results-hero`
- **How It Was Found:** Opening a finished play from History.
- **What Was Found:** Results: one segmented bar and "8 right", accent colour = level. History detail: four count pills ("Correct: 8, Incorrect: 0, Skipped: 0, Not answered: 0"), neutral accent, no bar.
- **Design Reasoning:** The player has to learn two layouts, and zero-value pills are noise.
- **What & How to Change:** Reuse the bar and line in History detail and use the play's level accent.
- **Trade-offs / Critical Notes:** Pills in history detail were kept on purpose on 2026-12-25 (mock-up "clutter2"). Ask.

#### #17 — Pop-ups are closed and laid out four different ways
- **Area:** Consistency / Placement
- **Severity:** Medium | **Effort:** Medium
- **Where:** `#modal-overlay`, `.actions`, `#tree-close`
- **How It Was Found:** Opening every pop-up.
- **What Was Found:** Game words: round ← at top left, a small left-aligned Start on desktop (full width on phone). Test maker: ✕ top right. Credits, What's new: bottom "Close", left aligned. Tree: bordered "Close" text button. Reload notice: no title. Welcome: full-width buttons.
- **Design Reasoning:** The player hunts for the exit. On desktop the main action of the Game words pop-up sits in the bottom left corner, off the centred eye path under the card.
- **What & How to Change:** One rule: title left, ✕ top right to leave, main action full width (or right aligned) at the bottom. In Game words make Start full width under the card pill.
- **Trade-offs / Critical Notes:** The ← in Game words means "go back", not "close"; the owner may want it. Change Start first.

#### #18 — Two hover languages; level cards tilt
- **Area:** Animation / Consistency
- **Severity:** Medium | **Effort:** Low
- **Where:** `.level-btn:hover { transform: rotate(-1deg) scale(1.02) }` (`layout.css`); other buttons `translateY(-3px)`
- **How It Was Found:** Hover on desktop; the category card shows the same tilt.
- **What Was Found:** Home and category cards rotate with a springy curve; topic, type and difficulty cards lift.
- **Design Reasoning:** A tilted wide card looks misaligned, and the change of behaviour between neighbouring steps feels accidental.
- **What & How to Change:** Use the common lift plus the existing glow shadow.
- **Trade-offs / Critical Notes:** The springy style was chosen by the owner. Show both side by side.

#### #19 — No shared type, radius or motion scale
- **Area:** Consistency
- **Severity:** Medium | **Effort:** High
- **Where:** all of `game/css/`
- **How It Was Found:** Counting declarations (see the snapshot).
- **What Was Found:** Over 20 radius values, over 35 font sizes (many 0.01–0.02rem apart), about 15 short durations.
- **Design Reasoning:** Near-duplicates are invisible one by one, but together they make screens feel slightly unrelated and make every new screen a guess.
- **What & How to Change:** Add tokens: text `--t-xs .75 / --t-sm .85 / --t-md 1 / --t-lg 1.2 / --t-xl 1.4rem`; radius `8 / 12 / 16 / 20 / 999px`; motion `--dur-fast .12s / --dur .22s / --dur-slow .34s` plus one ease-out and one spring. Replace file by file.
- **Trade-offs / Critical Notes:** Big, low visible gain, easy to regress. Do it last, one stylesheet per step, with before/after screenshots.

### Low

#### #20 — Difficulty is drawn as bars in the menu and as dots in the welcome tour
- **Area:** Consistency
- **Severity:** Low | **Effort:** Low
- **Where:** `.menu-diff-bars` vs `.welcome-dots`
- **How It Was Found:** Welcome step 4, then the Difficulty screen.
- **What Was Found:** Two symbols for one idea. The tour also shows chips A1–C1 as all available although C1 is locked.
- **Design Reasoning:** The tour should teach the symbol the player will meet.
- **What & How to Change:** Use mini bars in the tour; show C1 with `.is-pale`.
- **Trade-offs / Critical Notes:** None large.

#### #21 — Empty states explain but do not lead
- **Area:** Design
- **Severity:** Low | **Effort:** Low
- **Where:** `#playlist-body .games-empty`; `.dict-hint`
- **How It Was Found:** Empty playlist and Dictionary.
- **What Was Found:** Playlist: one small left-aligned sentence under the tabs, then a large blank area. Dictionary: the same count twice ("Search 3,078 words" and "Start typing to search 3,078 words.").
- **Design Reasoning:** An empty screen is the best moment to offer the next step.
- **What & How to Change:** Playlist: centred icon, sentence, and a "Choose a quiz" button to Home. Dictionary: keep one of the two lines.
- **Trade-offs / Critical Notes:** New button text needs Turkish.

#### #22 — Word list level tabs push the page off balance; locked tab is subtle
- **Area:** Placement & Layout
- **Severity:** Low | **Effort:** Medium
- **Where:** `.vocab-levels` (`transform: translateX(100%)`), `.vocab-level-tab.is-locked`
- **How It Was Found:** Word list at 1280×720 and 390×844 (dark and Turkish).
- **What Was Found:** The page is narrower than every other screen to make room for tabs hanging on its right. C1's locked state is only a paler colour, while the Home cards also show a lock and the word "Locked".
- **Design Reasoning:** Uneven margins, and colour alone signals "locked".
- **What & How to Change:** Add a tiny lock glyph to the locked tab. Consider horizontal tabs above the page on phones.
- **Trade-offs / Critical Notes:** The notebook design is owner-approved; keep the side tabs on desktop.

#### #23 — Achievements: identical icons and a stray counter
- **Area:** Design
- **Severity:** Low | **Effort:** Low
- **Where:** `.ach-head` (right aligned), `.ach-icon`, `.ach-bar-fill`
- **How It Was Found:** Achievements at 1280×720.
- **What Was Found:** All rows of a group share one icon. "4 / 25 earned" floats at the far right, away from the title. The bar is neutral cream while earned rows are teal, the colour of the last level visited.
- **Design Reasoning:** Trophies feel less collectable, and the accent on this level-free screen is arbitrary.
- **What & How to Change:** Put the counter beside the title; force `--neutral-accent` on this screen as Dictionary does.
- **Trade-offs / Critical Notes:** Per-row icons are more art work.

#### #24 — Very small labels
- **Area:** Design
- **Severity:** Low | **Effort:** Low
- **Where:** `.games-uptag` 0.6rem, `.dict-tag` 0.7rem, `.blank-mine` 0.66em, `.ach-toast-kicker` 0.72rem, `.settings-group` 0.75rem
- **How It Was Found:** CSS review, at the 90% phone scale.
- **What Was Found:** "Up next" renders at about 8.6px on a phone.
- **Design Reasoning:** Below about 11px, text is decoration.
- **What & How to Change:** Set a floor of 0.75rem.
- **Trade-offs / Critical Notes:** The wrong word above a Fill blank must not widen the sentence.

#### #25 — Toasts and note bar ignore the theme
- **Area:** Consistency
- **Severity:** Low | **Effort:** Low
- **Where:** `.ach-toast`, `.ach-toast-more` (hard-coded `#17191c`, `#F4F1EA`); `.note-bar` (inverted `--fg`/`--bg`)
- **How It Was Found:** Light theme and dark theme.
- **What Was Found:** The toast is always a cool near-black, next to warm paper. The note bar is cream in dark mode and dark in light mode.
- **Design Reasoning:** Two different "message" styles, neither using the surfaces.
- **What & How to Change:** One floating-message token pair used by both.
- **Trade-offs / Critical Notes:** A dark toast over light paper gives strong contrast on purpose; decide, then share it.

#### #26 — A correct answer is told three times
- **Area:** Design
- **Severity:** Low | **Effort:** Low
- **Where:** `#quiz-feedback` on True or False and Fill
- **How It Was Found:** Correct answers in light and dark.
- **What Was Found:** Green option or word, "Correct!", then "Answer: True".
- **Design Reasoning:** The owner's own rule is "say each fact once in the feedback box".
- **What & How to Change:** Drop the "Answer:" line when the right answer is already marked on screen.
- **Trade-offs / Critical Notes:** Follow the procedure in `DECISIONS.md` (approval, then record the case).

#### #27 — Missing favicon and missing recordings give console errors
- **Area:** Visual Bug
- **Severity:** Low | **Effort:** Low
- **Where:** `index.html` head; `game/audio/`; `js/word-audio.js`
- **How It Was Found:** Network log.
- **What Was Found:** No `<link rel="icon">`, so the tab shows a generic icon. 404 for `shocking.mp3`, `representative.mp3`, `adjust.mp3` (B1/B2 recordings still missing, already known); those words get the inactive speaker.
- **Design Reasoning:** A tab icon is part of the identity, above all for bookmarks.
- **What & How to Change:** An inline SVG `data:` icon (a "V"). Record the missing words through the audio process.
- **Trade-offs / Critical Notes:** The "no image files" rule: ask whether an inline SVG is allowed. Never generate audio outside the project's audio guide.

#### #28 — Heading sits tight under the top bar on Home
- **Area:** Placement & Layout
- **Severity:** Low | **Effort:** Low
- **Where:** `main { padding: 8px 16px 32px }`, `.level-group-title`
- **How It Was Found:** Home at 1280×720 and 390×844.
- **What Was Found:** About 10–17px between the tool bar and "A – Basic user", against 28px between level groups.
- **Design Reasoning:** The first group looks attached to the toolbar.
- **What & How to Change:** `#screen-level { padding-top: 12px }`.
- **Trade-offs / Critical Notes:** At 1280×720 the home page just fits. Check that it still does.

## 4. Mock-up handoff roadmap

No High finding is left. Suggested order (a suggestion, not the owner's decision):

| Batch | Theme | Findings | Notes |
|---|---|---|---|
| 2 | Quiz feedback and results | #06, #07, #08, #26 | Needs owner decisions and Turkish texts |
| 3 | Readability | #09, #10, #24 | One light and dark comparison sheet |
| 4 | Floating messages and pop-ups | #12, #13, #25, #17 | Design one message stack and one pop-up frame |
| 5 | Consistency across screens | #14, #15, #18, #20, #23 | Check `DECISIONS.md` first |
| 6 | Pages and empty states | #11, #21, #22, #28, #27 | Independent small items |
| 7 | Tokens | #19 | Last, after looks are settled |

Lessons from batch 1, for the next mock-ups:
- A rule made for phones needs a width limit too: a height limit alone also hit short computer screens.
- Check the screen **after** answering as well as before it (the Matching answer list was the long part).
- Animations must not delay the quiz itself: change the screen at once and animate only the look.
