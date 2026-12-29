---
name: Tasteproof
description: Tonight in the Mission as a sticker map. Every restaurant is a glossy verdict sticker, re-issued by every report.
colors:
  oat: "#F3ECE1"
  oat-2: "#EADFCF"
  oat-3: "#E0D2BE"
  cream: "#FFFBF5"
  white: "#FFFFFF"
  ink: "#241B17"
  ink-hover: "#3A2E28"
  ink-2: "#57473F"
  ink-3: "#6E5E55"
  line: "rgba(36, 27, 23, .09)"
  line-2: "rgba(36, 27, 23, .16)"
  glass: "rgba(255, 251, 245, .74)"
  wine: "#7B1E3A"
  wine-2: "#A12F55"
  wine-ink: "#FFF6EC"
  wine-tint: "#F6E1E6"
  wine-glint: "#FFD0A8"
  hot-1: "#FFB43C"
  hot-2: "#FF5A1F"
  hot-text: "#B8430F"
  hot-tint: "#FFE8D6"
  good-1: "#43CE85"
  good-2: "#138A4E"
  good-text: "#12703F"
  good-tint: "#DDF2E4"
  mid-1: "#FFD95E"
  mid-2: "#EFA414"
  mid-text: "#8A5A00"
  mid-tint: "#FFF1CC"
  bad-1: "#FF6E62"
  bad-2: "#C62B3A"
  bad-text: "#AE2331"
  bad-tint: "#FBE1DE"
  none-1: "#EDE4D6"
  none-2: "#D2C3AF"
  none-text: "#6E5E55"
  none-tint: "#F0E8DC"
  you: "#2F6FE4"
  sample-wash: "#FCECE8"
  sample-line: "#E3A097"
  map-frame: "#E9DFCF"
  map-ground: "#E6DAC7"
  map-block: "#F5EEE3"
  map-park: "#C9DDB5"
  map-tree: "#A9C894"
  park-ink: "#4F6B3C"
  bart: "#2F5DA8"
typography:
  display:
    fontFamily: "Instrument Serif, Iowan Old Style, Georgia, serif"
    fontSize: "46px"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.015em"
  celebration:
    fontFamily: "Instrument Serif, Iowan Old Style, Georgia, serif"
    fontSize: "52px"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Instrument Serif, Iowan Old Style, Georgia, serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Instrument Serif, Iowan Old Style, Georgia, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.05
  peek-name:
    fontFamily: "Instrument Serif, Iowan Old Style, Georgia, serif"
    fontSize: "23px"
    fontWeight: 400
    lineHeight: 1
  figure:
    fontFamily: "Instrument Serif, Iowan Old Style, Georgia, serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: 1
    fontFeature: "'tnum'"
  quote:
    fontFamily: "Instrument Serif, Iowan Old Style, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.3
  wordmark:
    fontFamily: "Instrument Serif, Iowan Old Style, Georgia, serif"
    fontSize: "27px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum'"
  control:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1
  chip:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "13.5px"
    fontWeight: 700
    lineHeight: 1
  meta:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "12.5px"
    fontWeight: 600
    lineHeight: 1.35
  label:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.09em"
  stamp:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "10px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.12em"
  tab:
    fontFamily: "Figtree, system-ui, -apple-system, sans-serif"
    fontSize: "11.5px"
    fontWeight: 700
    lineHeight: 1
rounded:
  pill: "999px"
  hero: "30px"
  card: "26px"
  peek: "24px"
  tile-lg: "22px"
  md: "18px"
  row: "16px"
  tile: "14px"
  sm: "13px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
components:
  button-report:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.wine-ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  button-report-wide:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.wine-ink}"
    rounded: "{rounded.pill}"
    height: "54px"
    width: "100%"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  button-ink-hover:
    backgroundColor: "{colors.ink-hover}"
  button-line:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  button-line-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  button-icon:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "44px"
  tile-button:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "0 10px"
    height: "44px"
  filter-chip:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    typography: "{typography.chip}"
    rounded: "{rounded.pill}"
    padding: "0 13px"
    height: "40px"
  filter-chip-on:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  segmented:
    backgroundColor: "{colors.oat-2}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "4px"
  segmented-on:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "11px 14px"
    height: "46px"
  map-pin-label:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "24px"
  map-pin-label-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
  peek-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.peek}"
    padding: "10px 10px 10px 12px"
  place-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.hero}"
    padding: "20px"
  notice-list:
    backgroundColor: "{colors.cream}"
    rounded: "{rounded.card}"
    padding: "6px"
  source-stamp:
    backgroundColor: "{colors.sample-wash}"
    textColor: "{colors.bad-text}"
    typography: "{typography.stamp}"
    rounded: "{rounded.pill}"
    padding: "0 9px"
    height: "22px"
  source-stamp-yours:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.wine-ink}"
  points-pill:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 12px 0 5px"
    height: "38px"
  tab-bar:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink-3}"
    typography: "{typography.tab}"
    rounded: "{rounded.card}"
    height: "68px"
  tab-active:
    backgroundColor: "{colors.wine-tint}"
    textColor: "{colors.wine}"
  tab-report-disc:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.wine-glint}"
    rounded: "{rounded.pill}"
    size: "60px"
  verdict-tile:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile-lg}"
    padding: "14px 4px 12px"
  sheet:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.hero}"
    padding: "26px 18px 22px"
---

<!-- Replaces the retired "Window Placard" world (concrete ground, ink rules, Archivo, boxy placards). The user rejected it as too boxy. ideas.md and its "Neighbourhood Field Notes" world are history only, not design authority. -->

# Design System: Tasteproof

## Overview

**Creative North Star: "Sticker Night"**

Tonight in the Mission is a sticker map you want to play with. Every restaurant is a glossy round sticker with a white rim. Its colour and icon say how the night is going: a flame for hot, a check for a good night, a so-so wave on a split amber sticker for mixed, an alert mark for a rough night, a question mark for no reports. Each state reads from the icon alone. Small driver badges say why: a service bell (service down or slow), an hourglass (long wait), a plate with a down arrow (food slipping), people (slammed). Waits show against usual, like "15 min, +5"; a bump of 10 minutes or less is normal and never makes a place Rough. Its size says how busy it is. Friends show up as small avatar bubbles on the pins. You should be able to spot the biggest flame and the red alert marks without reading a word.

The ground is warm oat, the cards are soft cream, the ink is espresso, and one deep wine colour belongs to Report and the brand. Controls float over the map as frosted glass pills. Names, titles and big figures are set in Instrument Serif, which gives the app a dressed-up evening feel without turning serious. Everything you operate is set in Figtree. The mood is a nice night out, not a luxury menu and not a review site.

The world refuses two things. It refuses the boxy ruled-card grid of the previous build: there are no ink rules and no boxes inside boxes, only hairline warm dividers. It refuses the white card with red stars of the category review app: there are no star ratings anywhere. Reporting is a game. Each report slaps a sticker onto the place and lands a reward sticker with points, a streak and badges.

**Key Characteristics:**
- Warm oat ground, cream surfaces, espresso ink, one wine accent.
- Verdict stickers carry the night: hue and icon for the verdict, size for busyness.
- Verdict colour lives only in stickers, verdict chips, stat dots and tints.
- Instrument Serif for names, titles and figures; Figtree for controls and copy.
- Frosted glass pills float over the map; cards sit on soft ambient shadows.
- Generous radii everywhere: pills, 26px cards, 30px hero surfaces.
- Hairline warm dividers (9% ink) instead of rules or nested boxes.
- A dashed, slightly tilted SAMPLE stamp on every surface that shows sample data.
- Pop motion: stickers slap in with an overshoot and settle.

## Colors

A warm paper-and-espresso neutral set, one wine accent, and a four-hue verdict set that stays inside stickers.

### Primary
- **Wine** (#7B1E3A): the Report action everywhere, the brand mark, focus rings, active tab, checked switches, progress meters, your picks, and the address pin icon. Gradients run from **Wine Bright** (#A12F55) to Wine at 160 degrees. Text on wine is **Wine Cream** (#FFF6EC); the Report icon is **Wine Glint** (#FFD0A8). **Wine Tint** (#F6E1E6) is the selected wash for tabs, choices and the pick tag.

### Secondary (verdict set)
Each verdict has a sticker gradient (light to deep), a text colour for words on light grounds, and a tint for washes.
- **Hot** (#FFB43C to #FF5A1F; text #B8430F; tint #FFE8D6): the flame sticker, the points and streak, rewards and confetti.
- **Good night** (#43CE85 to #138A4E; text #12703F; tint #DDF2E4): the check sticker, better trends, earned badges.
- **Mixed** (#FFD95E to #EFA414; text #8A5A00; tint #FFF1CC): the split amber sticker with an inked so-so wave.
- **Rough night** (#FF6E62 to #C62B3A; text #AE2331; tint #FBE1DE): the alert sticker, worse trends, the service alert.
- **No reports** (#EDE4D6 to #D2C3AF; text #6E5E55; tint #F0E8DC): the dashed-circle sticker for places with nothing yet.

### Tertiary
- **You Blue** (#2F6FE4): your location dot and its pulse, the locate button, Directions and Copy address icons, and the keyboard focus ring on map pins. Nothing else.
- **Sample Wash** (#FCECE8) with **Sample Line** (#E3A097, dashed) and Rough text: the SAMPLE stamp only.
- **Map set**: frame #E9DFCF, ground #E6DAC7, blocks #F5EEE3, park #C9DDB5, trees #A9C894, park name #4F6B3C, BART #2F5DA8. These colours live inside the map and nowhere else.

### Neutral
- **Oat** (#F3ECE1): the page ground, the top bar wash, tile buttons, selected rows. **Oat 2** (#EADFCF) is the segmented track and quiet chip fill. **Oat 3** (#E0D2BE) is the off switch, dashed unearned seals and disabled fills.
- **Cream** (#FFFBF5): cards, lists, sheets, the peek card and the tab bar. **White** (#FFFFFF) is for fields, line buttons, the points pill and sticker rims.
- **Espresso Ink** (#241B17): all primary text, ink buttons, selected chips and pin labels. Hover deepens to #3A2E28. **Ink 2** (#57473F) is secondary copy; **Ink 3** (#6E5E55) is meta text and labels.
- **Hairline** (rgba 36, 27, 23 at 9%) divides rows and card sections; **Hairline 2** (16%) outlines fields and line buttons.
- **Glass** (rgba 255, 251, 245 at 74%) with a 14px blur is the floating map chrome.

### Named Rules
**The Sticker Owns Colour Rule.** Verdict hues appear only in stickers, verdict chips, stat dots, row state words and card tints. A button, heading or panel is never green, amber or red to decorate.

**The One Wine Rule.** Wine means Report, the brand, or your own choice. It never colours a verdict, and nothing else is wine.

## Typography

**Display Font:** Instrument Serif (with Iowan Old Style, Georgia), regular weight only, italic for quotes and the park name. It carries every place name, every heading and every big number.
**Body Font:** Figtree (with system-ui), 400 to 800, with tabular figures on by default. It carries every control, label and line of operational copy.

### Hierarchy
- **Display** (serif 400, 46px, 0.95, -0.015em; 60px from 960px): page titles.
- **Celebration** (serif 400, 52px, 1): the reward sheet headline.
- **Headline** (serif 400, 36px, 1, -0.01em; 30px under 360px): the place name on the place card.
- **Title** (serif 400, 24 to 32px, about 1.05): section heads such as "Best bets tonight", panels, sheets, the report groups and Tips & picks.
- **Peek name** (serif 400, 23px): the selected place in the map peek card.
- **Figure** (serif 400, 36px on the card, 30px in rows, 42px on profile stats): waits, scores, points.
- **Quote** (serif italic 400, 19px, 1.3): tips and visit notes.
- **Wordmark** (serif 400, 27px, -0.01em): "Tasteproof" beside the mark.
- **Body** (Figtree 400, 15px, 1.5): copy and help text, at most about 58ch.
- **Control** (Figtree 700, 15px, 1): buttons; 16px on wide buttons.
- **Chip** (Figtree 700, 13.5px): filter chips; 12 to 13px in segmented controls and pin labels.
- **Meta** (Figtree 600, 12.5px): addresses under names, row state words, the map key.
- **Label** (Figtree 800, 11px, 0.09em, uppercase): data labels such as Wait, Food, Service and table heads. They sit beside or above the figure they name, never above a heading.
- **Stamp** (Figtree 800, 10px, 0.12em, uppercase): the SAMPLE and Your report stamps, and map street names.

### Named Rules
**The Serif Speaks, The Sans Works Rule.** If it is a name, a heading or a number you read from across the table, it is Instrument Serif. If you tap it or scan it as meta, it is Figtree.

**The No Eyebrow Rule.** No small label sits above a heading. The verdict line sits under the place name, and data labels name figures, not sections.

## Layout

Mobile first, with three breakpoints: under 360px tightens padding and figures, 600px turns sheets into centred dialogs and widens grids, and 960px moves to desktop.

On a phone the map fills most of the screen (68svh, at least 480px, inset 10px, 30px corners). Filter chips with counts float 12px from the top, a glass time switch and locate button sit below them, and a floating peek card rests 10px above the bottom of the map. Below the map come the map key, then the full place card and the Best bets list. A slim sticky top bar (60px) holds the wordmark and the points pill. A floating tab bar (68px, inset 12px from the sides and bottom) holds six columns with the raised wine Report disc in the centre. Content leaves 116px of bottom padding for it.

From 960px the top bar grows to 68px and gains the pill nav, the place and clock, and a wine Report button. The tab bar and peek card disappear. The map becomes a sticky left column at full viewport height, and a 440px right rail holds the place card and the list. Other pages use a 1180px max width with 28px by 32px padding and a 360px side column.

Spacing runs on a 4px base. The common steps are 8, 12, 16 and 20px. Cards pad 20px (16px under 360px), sheets pad 26px by 18px (24px from 600px), and card sections are separated by 16px of space above a hairline.

## Elevation & Depth

Soft, warm and lifted. Surfaces float on ambient espresso-tinted shadows with a negative spread so the shadow pools under the object. There are no hard offset shadows and no ink outlines.

### Shadow Vocabulary
- **Card** (`0 1px 2px rgba(36,27,23,.06), 0 14px 34px -16px rgba(36,27,23,.28)`): cards, lists, panels, the points pill, the search field.
- **Float** (`0 2px 6px rgba(36,27,23,.08), 0 18px 40px -14px rgba(36,27,23,.38)`): the tab bar and the peek card.
- **Wine** (`0 2px 4px rgba(123,30,58,.2), 0 12px 24px -10px rgba(123,30,58,.6)`): every Report button and disc, and the profile avatar.
- **Sticker** (`0 0 0 3px #fff, 0 7px 12px -5px rgba(36,27,23,.5), inset 0 -3px 6px rgba(0,0,0,.14)`): the white rim, drop and inner shade of a sticker. The rim is 2px on the smallest size and 4px on the largest.
- **Glass chip** (`0 6px 16px -8px rgba(36,27,23,.4), inset 0 0 0 1px rgba(255,255,255,.6)`): floating map chips, the time switch and the locate button.
- **Hairline inset** (`inset 0 0 0 1px` Hairline): quiet tiles inside sheets, such as verdict tiles and choice rows.
- **Dialog** (`0 30px 70px -24px rgba(36,27,23,.6)`): sheets from 600px. On phones the sheet rises from the bottom with `0 -10px 40px -12px rgba(36,27,23,.4)`.

### Named Rules
**The Gloss Rule.** Only stickers, the Report disc and button, earned badge seals, streak steps and the brand mark get the glossy treatment: a radial highlight at 32% 24% over a 160 degree gradient. Cards and controls stay matte.

**The Flat Card Rule.** The place card is one surface. Its sections are separated by hairlines and space, never by nested white boxes. Only the service alert keeps its own tinted, rounded panel.

## Shapes

Everything is round or generously rounded. Pills (999px) for buttons, chips, segmented controls, pin labels, stamps and the points pill. Hero surfaces (the map frame, the place card and sheets) are 30px. Cards and lists are 26px, the tab bar is 26px, the peek card is 24px, verdict tiles 22px, rows and inner tiles 14 to 18px, fields 13px. Stickers, avatars, the you dot and badge seals are circles. The only rotated objects are stamps, tilted -2 degrees, and stickers that tilt a few degrees on hover.

## Components

### Verdict Sticker (signature)
Glossy, round and tappable-looking. Four sizes: 20px (quiet), 32px (steady), 44px (busy) and 58px (the place card hero). The face icon is white with a faint drop shadow, except on Mixed, where it is ink. Hot pins also pulse a 2px hot ring outward every 2.2 seconds. On hover a pin sticker scales to 1.08 and tilts -4 degrees; the selected pin scales to 1.16.

### Map Pin
A sticker plus a frosted name pill (24px, glass, Figtree 700 12px) with a small wait chip (oat, or hot or rough tint). Pins hang above, below, left or right of their point with no anchor dot. The selected pin's label turns ink with cream text. A wine heart marks your pick and sample friend avatars sit on the pin. Dimmed pins drop to 38% opacity and 20% saturation. On phones, unselected pins show only the sticker and the wait unless they are hot or your pick.

### Peek Card
A frosted cream card floating over the bottom of the map on phones. It holds a size 2 sticker, the serif place name, the address with a pin icon, verdict and wait chips, then two 42px round buttons stacked on the right: Directions (white, blue icon) and Report (wine gradient, glint icon).

### Place Card
One flat cream surface, 30px corners, 20px padding, with a verdict tint washing down from the top 170px. The hero row pairs the 58px sticker with the serif name, a verdict line (a white 70% pill with the verdict word, then the busy meter and Quiet, Steady or Busy) and the cuisine. Below, separated by hairlines: the address block with Directions and Copy address tile buttons, the three stats (Wait, Food, Service) split by vertical hairlines with a coloured dot and a trend line, the note or service alert, sample friends, the posted time and stamps, Tips & picks, and finally a wide Report button with Details and Save beneath it.

### Notice Row
Lives in a cream list with 6px padding. A 50px slot holds a sticker sized by busyness, then the name (Figtree 700 15.5px), the address and walk time, a state line in verdict text colour, and the wait as a 30px serif figure on the right. Hover adds a 3.5% ink wash; selected rows sit on oat.

### Buttons
- **Report** (wine gradient, cream text, wine shadow): the only coloured button. Hover deepens the gradient. Disabled turns oat 3 with no shadow.
- **Ink** (espresso, cream text): primary non-report actions. Hover #3A2E28.
- **Line** (white, Hairline 2 border): secondary actions. Hover goes cream. The pressed or on state turns ink.
- **Icon** (44px circle, white, Hairline 2): close and small tools.
- **Tile** (oat, 14px corners, 44px): Directions and Copy address inside the place card, with blue icons.
- All buttons press to 0.96 scale. Minimum target is 44px.

### Chips and Segmented Controls
Filter chips are 40px glass pills with a coloured icon and a count bubble; on is ink with cream text. Page chips are white pills with a hairline. Segmented controls sit on an oat 2 track; the active segment is white with a small lift. Score segments use 20px serif numbers and fill with the verdict deep colour when chosen.

### Inputs
White fields, 46px tall, 13px corners, Hairline 2 border, 16px text. Focus swaps the border to wine and adds a 4px wine halo at 14%. The search field is a pill with the card shadow. Switches are 46 by 28px oat 3 tracks that turn wine, with a white knob that pops across.

### Navigation
The top bar is oat at 82% with a 16px blur. From 960px the nav is a white pill group whose active item turns ink. On phones the tab bar is a 26px cream pill floating 12px from the edges, six columns, with Figtree 700 11.5px labels. The active tab is wine on wine tint. The centre column is the Report disc: a 60px glossy wine circle raised 30px above the bar, ringed with 4px of cream, which tilts -6 degrees on hover.

### Report Sheet and Verdict Tiles
The report sheet rises from the bottom on phones and centres from 600px. Four verdict tiles (white, 22px corners, hairline) each hold a 50px sticker and the verdict word. The chosen tile fills with its verdict tint and a 2.5px verdict ring, and its sticker slaps in; the others desaturate. A sticky submit bar fades up from cream and holds the wide Report button with its points total.

### Rewards
The celebration sheet drops confetti dots in verdict colours, slaps a 96px hot sticker (wine when a badge is earned), and lists points line by line with hairlines between. Badge seals are dashed oat 3 circles until earned, then glossy hue gradients that slap in. Streak steps fill as hot stickers.

### SAMPLE Stamp
A 22px pill in Sample Wash with a dashed Sample Line border, Rough text, Stamp type, tilted -2 degrees. It reads "Sample" for sample data and sample friends. Your own report swaps it for a wine "Your report" stamp that slaps in. The map shows a "Sample conditions" stamp in its corner whenever sample data is on.

### Brand Mark
A 32px round wine sticker with a white rim, a gloss highlight and a cream check-in tick, with a soft wine drop shadow. The same mark is the favicon.

## Suburb mode

- An area switch (Mission, SF | Alpharetta, GA) sits above the map. The lead strip under it says "Hot now" in the city and "Your spots tonight" in the suburb.
- Lead cards are cream pills with a size-1 sticker, the short name and the status words. A slipped spot gets a red ring.
- Spot alerts are a rounded bad-tint banner with a bell, one sentence on what slipped against its usual, "See it" and a dismiss button.
- Recent history is never drawn like live data: the sticker is faded with a dashed ink rim and a small history badge, words read "Usually good", and the note box has a dashed border with "Recent history" and "not live".
- Invented places carry a "Sample place" stamp next to the cuisine.
- Dish photos sit at the top of the placard, 16:9 with a 22px radius, and as a 56px thumb in Places rows. The caption always names the dish, says "Example photo, not taken here", and credits the author and license.

## Photo-first redesign

The app shell now uses the FoodPulse handoff tokens: brand #E64E31, primary button #C43C24, canvas #FFFDF9, text #211F1C, secondary #6F685F, surface #F3EFE9, border #EAE4DC. Live chips: quiet #257342 on #E3F2E6, lively #996217 on #FFF0D4, packed #A53C2A on #FBE2DB, unknown #625E58 on #EEECE8. Each chip also has a shape (dot, diamond, bar, dashed ring) and words, so colour is never the only signal. System sans-serif; titles 28 to 30px bold, sections 20px, body 15 to 16px, metadata 12 to 13px. 16px gutters, 18px card radius, 14px button radius, pill chips, 44px minimum targets. Cards lead with the dish photo (labelled "Example photo"), then name, cuisine, distance, food history, and a separate tonight block with the Tasteproof sticker, reason badges, wait and crowd chips and freshness. The sticker system above still drives map pins and status.

## Do's and Don'ts

### Do:
- **Do** let the sticker carry the verdict: hue and face for the night, size for how busy.
- **Do** use only the crowd-report status words: Hot, Good night, Mixed, Rough night, No reports. Busyness words are Quiet, Steady, Busy.
- **Do** show the address on every place card, peek card and row.
- **Do** keep Report one tap away everywhere: the raised wine disc in the phone tab bar, the top-bar Report button from 960px, the Report button on every place card and peek card.
- **Do** put a SAMPLE stamp on every surface that shows sample data, and say plainly that sample conditions are not real opinions of these restaurants.
- **Do** label sample friends as SAMPLE. They are fictional people.
- **Do** show only the viewer's own tips and picks until a server provides verified ones.
- **Do** separate place card sections with hairlines (rgba 36, 27, 23 at 9%) and space.
- **Do** set names, headings and figures in Instrument Serif, and controls in Figtree.
- **Do** keep every target at least 44px, and honour reduced motion by cutting animations to a single frame.

### Don't:
- **Don't** use star ratings anywhere. Scores are numbers with a coloured dot or a 1 to 5 segmented choice.
- **Don't** put an eyebrow or kicker above a heading.
- **Don't** present sample data as real opinions of these restaurants, or invent reviews, ratings, user counts or crowd activity beyond the labelled sample.
- **Don't** nest white boxes inside the place card, or draw ink rules and outlines. That was the rejected boxy look.
- **Don't** use verdict colours on buttons, headings or panels, or wine for anything but Report, the brand and your own choices.
- **Don't** add hard offset shadows; every shadow is soft and pooled.
- **Don't** add a loose anchor dot under map pins.
- **Don't** add a second accent colour or a second display face.
