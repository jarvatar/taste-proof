---
version: 1
slug: "client-src-pages-home-tsx"
primary_target: "client/src/pages/Home.tsx"
related_targets: ["client/src/components/SocialHome.tsx"]
---

# Surface brief: Tasteproof browser app (client/src/pages/Home.tsx)

Scope: the whole browser prototype shell: live map, place card, report sheet, reward, Places, Circle, Visits, You. Mode: Operate.

Audience and job: couples and friends checking their favourite spot before heading out. Is the bar slammed, is food slow, are people they know there? Everything Google shows, plus real-time reports. Every interaction should feel fun, social and gamified, with upscale-casual polish (not fast food, not stiff luxury).

Constraints: keep every PR #2 feature (night-state pins by colour and size, filter chips, centre Report button, verdict tiles, points/streaks/badges, Tips & picks, addresses everywhere, SAMPLE labels, Escape closes sheets) and every earlier function. Sample data stays labelled SAMPLE and switchable off. Replaces the boxy Window Placard world, which the user rejected as too grid-like and not fun.

## Direction contract

THESIS: Tonight in the Mission as a sticker map you want to play with. Each restaurant is a glossy sticker whose colour, face and size say how its night is going; friends show up as avatars. Refuses both the boxy ruled-card grid of the previous build and the white-card-plus-red-stars review app.

OWN-WORLD: Warm oat ground (#F3ECE1) and soft cream cards, espresso ink (#241B17), one deep wine accent (#7B1E3A) for Report and brand. Verdict stickers are glossy round badges with a white sticker rim and soft drop shadow: hot flame (amber to orange), good (green), mixed (honey, ink icon), rough (red). Frosted glass pills float over the map. Generous radii (pills, 22px cards), no ink rules, hairline warm dividers. Instrument Serif for names, titles and big figures; Figtree for everything operational; small tracked caps for data labels.

STORY: Open the app to a big warm map of stickers. The biggest flame is where it's happening; red frowns are rough nights; friend avatars sit on pins. Tap a sticker: a peek card rises over the map with address, wait and actions. Hit the wine Report button, slap a verdict sticker, post, and a reward sticker lands with points, streak and badges.

FIRST VIEWPORT: Mobile: slim top bar (wordmark, points pill with streak). Map fills most of the screen with frosted filter chips (with counts) floating at the top and a glass time switch plus locate button. Sticker pins with name pills. A floating peek card at the map's bottom for the selected place (sticker, serif name, address, wait chip, Directions and Report). Floating rounded tab bar with a raised wine Report button in the centre. Desktop: map left, right rail with the full place card and the Best bets list.

FORM: seed: none (pinned). Pinned by the user's own words naming the world and the first surface: "The first one is a fun map app. The app should be fun to use. Every interaction should be gamified and social. Note the icons." / "The 2nd image ... shows the functionality of the app" / "The 3rd image shows the mood of the app. ... higher class appeal ... not luxury serious."

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
