---
name: Tasteproof
description: Live, crowd-reported restaurant notices, posted like placards in a window and re-issued by every report.
colors:
  concrete: "#E6E2DA"
  concrete-deep: "#D6D0C4"
  street: "#F4F1EB"
  card: "#FBFAF6"
  ink: "#15171A"
  ink-hover: "#2E3136"
  ink-2: "#45423D"
  ink-3: "#5F5A52"
  rule-soft: "#C3BDB1"
  good: "#17834A"
  good-ink: "#FFFFFF"
  good-tint: "#DDEEE3"
  good-text: "#126B3B"
  mid: "#F1B807"
  mid-ink: "#15171A"
  mid-tint: "#FBF0C6"
  bad: "#D63A2B"
  bad-ink: "#FFFFFF"
  bad-tint: "#F7DEDA"
  stamp-red: "#A32A1E"
  alert-red: "#B32616"
  none: "#CFC9BE"
  none-ink: "#3A3732"
  you: "#2B6BE0"
  park: "#C4C8AE"
typography:
  status:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "36px"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 68"
  display:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "48px"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 84"
  headline:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "26px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 96"
  title:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1.1
    fontVariation: "'wdth' 92"
  figure:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "30px"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 80"
  wordmark:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "22px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 118"
  stamp:
    fontFamily: "Archivo, Arial Narrow, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.12em"
    fontVariation: "'wdth' 110"
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
  button:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1
rounded:
  hair: "2px"
  tag: "3px"
  base: "4px"
  sheet: "8px"
  full: "9999px"
spacing:
  xxs: "4px"
  xs: "8px"
  sm: "12px"
  md: "14px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
components:
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    typography: "{typography.button}"
    rounded: "{rounded.base}"
    padding: "0 16px"
    height: "44px"
  button-ink-hover:
    backgroundColor: "{colors.ink-hover}"
  button-ink-disabled:
    backgroundColor: "{colors.rule-soft}"
    textColor: "{colors.ink-2}"
  button-ink-wide:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.base}"
    height: "52px"
    width: "100%"
  button-line:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.base}"
    padding: "0 16px"
    height: "44px"
  button-line-hover:
    backgroundColor: "{colors.street}"
  button-line-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
  segmented-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    height: "40px"
  field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "10px 12px"
    height: "44px"
  chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "0 14px"
    height: "36px"
  chip-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
  placard:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
  placard-band-good:
    backgroundColor: "{colors.good}"
    textColor: "{colors.good-ink}"
    typography: "{typography.status}"
    padding: "12px 14px 10px"
  placard-band-mid:
    backgroundColor: "{colors.mid}"
    textColor: "{colors.mid-ink}"
    typography: "{typography.status}"
    padding: "12px 14px 10px"
  placard-band-bad:
    backgroundColor: "{colors.bad}"
    textColor: "{colors.bad-ink}"
    typography: "{typography.status}"
    padding: "12px 14px 10px"
  placard-band-none:
    backgroundColor: "{colors.none}"
    textColor: "{colors.none-ink}"
    typography: "{typography.status}"
    padding: "12px 14px 10px"
  notice-chip:
    rounded: "{rounded.tag}"
    padding: "6px 6px 5px"
    width: "64px"
  sample-stamp:
    textColor: "{colors.stamp-red}"
    typography: "{typography.stamp}"
    rounded: "{rounded.hair}"
    padding: "3px 7px 2px"
  sample-stamp-yours:
    backgroundColor: "{colors.mid}"
    textColor: "{colors.ink}"
  panel:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.base}"
    padding: "16px"
  topbar:
    backgroundColor: "{colors.card}"
    height: "64px"
    padding: "0 16px"
  tabbar:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-3}"
---

<!-- Supersedes the retired "Neighbourhood Field Notes" world described in ideas.md. That file is kept for history only; it is not design authority. -->

# Design System: Tasteproof

## Overview

**Creative North Star: "The Window Placard"**

Every restaurant posts tonight's notice in its window, and every new report re-issues it. The system is a street of posted paper: a sidewalk-concrete ground, card-stock notices with a soft paper shadow, everything ruled in ink, and one loud status band at the top of each notice that you can read from across the room. The map is a wall of those placards in miniature; the selected place gets the full notice.

The map reads at a glance, like Waze. Each pin's colour and face say how the night is going (good, mixed, rough, or a flame for hot), and its size says how busy it is. You should not need to read a word to spot the popular place and the one having a rough night. One obvious Report button sits in the middle of the tab bar, and every report earns points, streaks and badges in the spirit of Foursquare check-ins.

Density is operational, not editorial. Numbers are big and condensed, copy is short and plain, and status colour is reserved for the one job of saying how a place is doing right now. Everything else is ink on paper. The world refuses the category default of round pins, a rounded bottom sheet and star chips: pins are rectangular placards hung off a dot, scores are numbered 1 to 5 strips, and the only rotated, printed element is the rubber SAMPLE stamp.

This file supersedes `ideas.md`, which describes the retired "Neighbourhood Field Notes" world.

**Key Characteristics:**
- Concrete ground, card-stock surfaces, ink text and ink rules.
- Status hue (green, amber, red, grey, plus hot orange) quarantined to placards, pins, status tiles, verdict tiles, swatches and score strips.
- Verdict before data: a face icon and one word (Hot, Good night, Mixed, Rough night) lead every place; size and a 3-bar meter show busyness.
- An address on every place card and row.
- One Report action, always one tap away: the raised disc in the tab bar.
- Archivo across its width axis: condensed caps for status words and figures, wide for the wordmark; Public Sans for operational copy.
- 1px ink rules for structure, 1.5px ink outlines for posted objects, soft offset paper shadows for lift.
- A rubber-stamp SAMPLE mark on every surface showing sample data.
- Re-issue motion: notices and pins stamp in with a short overshoot when the lens, window or a report changes them.

## Colors

Neutral paper-and-ink ground with a three-step traffic-light status scale that lives only inside notices.

### Primary
- **Notice Ink** (`ink`): text, every structural rule, primary buttons, the selected state of segmented controls and chips, the active tab bar and top nav underline, focus outlines. Hover on ink buttons deepens to `ink-hover`.

### Secondary (status scale, quarantined)
- **Flowing Green** (`good`, white `good-ink`, `good-tint`): under 10 min wait, or a score of 4 and up.
- **Filling-up Amber** (`mid`, ink `mid-ink`, `mid-tint`): 10 to 30 min, or a middling score. Amber always carries ink text, never white.
- **Slammed Red** (`bad`, white `bad-ink`, `bad-tint`): 30 min and up, or a poor score. `bad-tint` backs the service alert note inside a placard.
- **No-notice Grey** (`none`, `none-ink`): no reports in the window; unissued placards and empty bands.

- **Hot Orange** (`hot`, white `hot-ink`, `hot-tint`): a place that is both busy and good tonight. Flame icon, pins, band and first verdict tile only.

### Tertiary
- **Stamp Red** (`stamp-red`): the SAMPLE stamp's ink, the "worse" trend, and the destructive text link. Darker than `bad` so it passes as text.
- **Alert Red** (`alert-red`): the service-struggling warning glyph inside its white flag disc.
- **Better Green** (`good-text`): the "better" trend and positive tag lines; the text-safe partner of `good`.
- **You Blue** (`you`): the viewer's location dot on the map, and the keyboard focus ring on map pins. Nothing else.
- **Report Amber on Ink**: the Report button is an ink button with an amber megaphone. Amber here marks the one action, never a status.

### Neutral
- **Sidewalk Concrete** (`concrete`): the page ground and the report sheet ground.
- **Deep Concrete** (`concrete-deep`): map blocks and the map frame.
- **Street** (`street`): map streets, hover fill on ink-ruled controls, the desktop right rail, unreported pin cards.
- **Card Stock** (`card`): every notice, panel, list, field and bar surface.
- **Ink 2 / Ink 3** (`ink-2`, `ink-3`): secondary copy and metadata; `ink-3` is the floor for readable text.
- **Soft Rule** (`rule-soft`): row dividers inside an ink-ruled container, and the disabled ink button.
- **Park** (`park`): map park fill only.

### Named Rules
**The Quarantine Rule.** Status colour (good, mid, bad, none, hot) appears only in placard bands, map pins, status tiles, verdict tiles, swatches and score strips or pips. Navigation, buttons, headings, panels and decoration stay ink on paper. If a surface is not saying how a place is doing, it does not get a status hue.

**The Amber Carries Ink Rule.** Text on `mid` is always `ink`. Text on `good` and `bad` is white. Text-sized status words on paper use `good-text` or `stamp-red`, never the band colours.

## Typography

**Display Font:** Archivo, variable width 62 to 125 and weight 400 to 900 (with Arial Narrow)
**Body Font:** Public Sans 400 to 700 (with system-ui)

**Character:** Archivo is the signwriter: squeezed to 68% width in heavy caps it becomes the status word on a window notice, and stretched to 118% it becomes the wordmark. Public Sans does the plain operational talking.

### Hierarchy
- **Status** (900, 36px, 31px under 600px, line-height 0.86, width 68%, uppercase): the status word in a placard band ("FILLING UP"). Nowhere else.
- **Display** (900, 38px, 48px from 960px, line-height 0.95, width 84%): page titles. The report sheet title uses the same voice at 32px, width 82%.
- **Headline** (800, 26px, 23px under 600px, line-height 1.05, width 96%): the place name on a placard.
- **Title** (800, 20px, line-height 1.1, width 92 to 94%): panel headings, place-row and visit names, empty-state titles. Section and sheet headings step down to 15 to 18px in the same voice.
- **Figure** (900, 30px, line-height 1, width 80%, tabular): wait minutes and Food/Service values in the placard grid; profile stats at 34px. Pin cards use 800 at 12 to 13.5px, width 92%; status chips 800 at 14px, width 88%.
- **Body** (400, 15px, line-height 1.5): operational copy. Long notes cap at 56 to 65ch.
- **Label** (Public Sans 700, 12px, 0.06em tracking, uppercase): data labels that name a value directly below them (WAIT, FOOD, SERVICE, table headers, stat names), and the band's time-window word. Field labels are 13px 700 in sentence case.
- **Stamp** (Archivo 800, 11px, 0.12em tracking, width 110%, uppercase): the SAMPLE stamp only.

### Named Rules
**The Width Axis Rule.** Hierarchy in Archivo is set by width as much as size: condensed (68 to 84%) for status and figures, near-normal (88 to 96%) for names and headings, wide (110 to 118%) for the wordmark and stamp.

**The Label Is Data Rule.** Uppercase tracked labels name the number or cell they sit on. Nothing above a heading: no eyebrows, no kickers.

## Layout

Mobile first. Phone: a 64px sticky top bar (wordmark, neighbourhood and time, report action), a row of two segmented controls (time window and map lens), a 270 to 284px map frame, a one-line legend, then the selected placard and the nearby notice list, with a fixed bottom tab bar. From 600px, labels expand from short ("1h", "Wk") to long, and sheets become centred dialogs. From 960px, the tab bar is replaced by an inline top nav; the map page splits into a sticky full-height map column and a 420px right rail on `street`, separated by a 1px ink rule. Content pages cap at 1180px with a 360px side column when split.

Spacing runs on a tight 4px-based rhythm: 8 to 12px inside rows, 14 to 16px card padding, 16 to 24px page gutters, 32px desktop page padding. Lists are single ink-ruled containers with soft-rule row dividers, not stacks of separate cards.

## Elevation & Depth

Mostly flat paper with ink rules. Lift is reserved for things that are posted or picked up: the placard, the earned proof card and the map pin cards cast a soft offset paper shadow; the desktop dialog sheet casts a deeper one. Panels, lists, fields and bars sit flat with a 1px ink rule.

### Shadow Vocabulary
- **Paper** (`box-shadow: 0 1px 0 rgba(21,23,26,.18), 0 10px 22px -12px rgba(21,23,26,.45)`): placards, the earned Pizza Expert panel, the proof card.
- **Pin** (`box-shadow: 0 1px 0 rgba(21,23,26,.3), 0 6px 12px -6px rgba(21,23,26,.5)`): map pin cards.
- **Sheet** (`box-shadow: 0 24px 60px -20px rgba(21,23,26,.6)`): the dialog sheet from 600px.
- **Scrim** (`rgba(21,23,26,.48)`): the overlay behind sheets.

### Named Rules
**The Paper Shadow Rule.** Structure is drawn with 1px ink rules and soft, blurred, offset paper shadows. Never a hard, unblurred block shadow.

## Shapes

Square-ish. The common corner is 4px (buttons, fields, panels, placards, map frame); tags and posted bits are 3px (pin cards, status chips, filter chips, place-row status blocks, photos); the stamp, swatches, meters and pips are 2px or less. The desktop sheet is the one 8px corner. Circles are reserved for the you-dot, map dots, avatars, the warning flag disc, check-in icon, path steps and the switch. Posted objects (placards, pins, status blocks, stamps, flags, check-in) take a 1.5px ink outline; everything structural takes 1px. Unreported pins use a dashed outline.

## Components

### Buttons
- **Shape:** 4px corners, 44px minimum height (52px for the full-width primary).
- **Ink (primary):** `ink` fill, `card` text, Public Sans 700 15px.
- **Report:** an ink button with an amber megaphone ("Report", "Report from here"). In the phone tab bar it is a 58px raised disc in the centre slot.
- **Line (secondary):** `card` fill with a 1px ink rule; `is-on` inverts to ink (Saved).
- **Icon:** 44px square line button; inverts when on.
- **Hover / Active:** ink deepens to `ink-hover`; line fills to `street`; press scales to 0.97 over 120ms.
- **Text link:** underlined 1px, thickening to 2px on hover.

### Segmented Controls
- One ink-ruled bar with ink dividers; the selected segment is solid ink with card text. Used for the time window, the map lens, wait buckets, and score input.
- **Score strip:** five numbered segments 1 to 5 in Archivo 800 17px; the chosen segment fills with its status colour.

### Chips
- **Filter chips:** card fill, 1px ink rule, 3px corners, 36px tall, Public Sans 700 14px; selected inverts to ink.
- **Status chip:** a 64px-wide block in the lens's status colour carrying the value ("25m", "No wait") in condensed Archivo.
- **Fact pills:** soft-rule outline, 14px radius, for visit facts only.

### Cards / Containers
- **Corner Style:** 4px.
- **Background:** `card` on `concrete`.
- **Shadow Strategy:** flat with 1px ink rule; placards and proof cards use the Paper shadow and a 1.5px ink outline.
- **Internal Padding:** 14 to 16px.

### Inputs / Fields
- **Style:** card fill, 1px ink rule, 4px corners, 44px tall, 16px text, `ink-3` placeholder.
- **Focus:** 2px ink outline at 1px offset. Global focus is a 2px ink outline at 3px offset.
- **Switch:** 44 by 26 ink-ruled track; checked fills ink with a card knob.

### Navigation
- **Top bar:** card, 1px ink bottom rule, wordmark in wide Archivo with the placard mark.
- **Tab bar (phone):** card, 1px ink top rule, five icon-over-label tabs in Public Sans 700 12px `ink-3`; active turns ink with a 3px ink bar on the top edge.
- **Top nav (960px+):** same tabs inline in 15px; active gets a 3px ink underline sitting on the bar's rule.

### Placard (signature)
The full window notice. Top to bottom: a status band in the status colour (status word left, time-window label right, 1.5px ink rule below); the place name and a cuisine, address and walk line; a three-cell Wait / Food / Service grid split by 1px ink rules, each with a swatch, a condensed figure and a trend line; an optional note (an alert note on `bad-tint` with a warning glyph when service is struggling); a footer with posted time, report count and the source stamp; then the actions. When the user's own report lands, the band wipes down (640ms) and the stamp switches to "Your report" on amber. With no notice it becomes an unissued placard with a grey band, which is also the empty-state pattern.

### Map Pin
A rectangular placard hung off a small ink dot, hanging above, below, left or right. A square tile in the vibe colour carries the face icon (flame, smile, meh, frown, dashed circle for no reports); the tile grows with busyness (26, 32, 40px). Beside it, the name and the wait ("25m"). A small heart badge marks a place the viewer recommended. Filters (All, Hot, Short wait, Rough) dim the pins that don't match instead of hiding them. Selected pins scale to 1.16 with a 2px ink outline. Changing filter or window re-issues every pin at once (420ms rotate-and-scale in). A one-line icon key sits under the map: Good, Mixed, Rough, Hot, Bigger = busier.

### Verdict model
`vibeOf` in `client/src/lib/live.ts`: rough if food or service is under 3.5; good if their average is 4.2 or more (hot when also busy); mixed otherwise. `busyness` comes from report count plus wait. Words: Hot, Good night, Mixed, Rough night, No reports. Busy words: Quiet, Steady, Busy.

### Report Sheet
Opens from the tab-bar disc, the top-bar Report button (960px+) or "Report from here" on a placard. Top to bottom: "You're at" place and address with Change; four big verdict tiles (Great, Good, Meh, Rough) in their level colours; a wait segmented control; an "I'd recommend it" toggle; a collapsed "Add a tip, dish or photo" section (tip, your pick dish, kudos, photo). A sticky submit reads "Check in & post +N" with live points. Escape closes it.

### Rewards
Points per report: 10 base, +5 wait, +5 recommend, +5 dish, +10 tip, +10 photo, +3 per kudo. A reward sheet shows the total, a breakdown, the streak and any new badge. Badges (First report, Regular, Explorer, Tipster, Scout, Three-night streak, Pizza Expert) show progress rings on the profile. A points pill with the streak sits in the top bar.

### Tips & Picks
Each placard has a "Tips & picks" block showing the viewer's own tips and recommended dishes for that place. It never shows invented tips from others. Empty state invites the first tip (+10).

### Notice Row
One row of the nearby list: a vibe tile in a fixed 46px slot (size still shows busyness), name with a pick heart, the address and walk time, then the vibe and busy words; the wait sits on the right in a big figure. Rows sit in one ink-ruled container, divided by soft rules; selected gets a `street` fill and an inset 2px ink outline.

### SAMPLE Stamp
A rubber stamp: 1.5px `bad` outline, `stamp-red` Archivo 800 caps, rotated -3deg (the map's "Sample conditions" variant sits at -2deg on translucent card). The viewer's own report swaps it for an ink-outlined amber "Your report" stamp that thumps in with an overshoot.

### Score Pips
Read-only scores: five 14 by 8px ink-outlined cells; filled cells take the score's status colour.

## Do's and Don'ts

### Do:
- **Do** keep status colour inside placard bands, map pins, status chips, swatches and score strips or pips.
- **Do** put a SAMPLE stamp on every surface that shows sample data: the placard footer, the nearby list heading, each place row, and the map frame.
- **Do** show scores as numbered 1 to 5 segmented strips for input and five pips or a numeric value with a swatch for reading.
- **Do** draw structure with 1px ink rules and lift posted objects with the soft offset Paper shadow.
- **Do** set status words and figures in condensed Archivo and operational copy in Public Sans.
- **Do** use the unissued grey placard as the empty state.
- **Do** keep text on amber in ink.
- **Do** lead with the face icon and verdict word, then the numbers.
- **Do** show the street address on every placard and row.
- **Do** keep the Report button one tap away on every screen.

### Don't:
- **Don't** use eyebrows or kickers above headings.
- **Don't** use star ratings, star icons or star chips anywhere.
- **Don't** use hard, unblurred offset block shadows.
- **Don't** colour navigation, headings, buttons or decorative fills with status hues.
- **Don't** use round map pins or a rounded bottom sheet with star chips.
- **Don't** present sample signals without a stamp, or as opinions about the real restaurants.
- **Don't** use status words like PASS or CLOSED; status words are crowd-report words (Hot, Good night, Mixed, Rough night).
- **Don't** show tips or picks from other people until a server provides verified, moderated ones.
