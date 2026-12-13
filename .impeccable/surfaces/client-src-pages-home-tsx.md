---
version: 1
slug: "client-src-pages-home-tsx"
primary_target: "client/src/pages/Home.tsx"
related_targets: ["client/src/components/SocialHome.tsx"]
---

# Surface brief: Tasteproof browser app (client/src/pages/Home.tsx)

Scope: the whole browser prototype shell, including the live map home, place record, report capture, Circle, My visits, and You. Mode: Operate.

Audience and job: a diner on a Mission sidewalk deciding where to eat right now, then filing a quick report at the table. The core reads are: how busy is it, how long is the wait, and how are the food and service tonight. Proof is clearly labelled sample live reports; the user's own reports are real local entries.

Constraints: preserve every existing function (capture flow, kudos, dish routes, Pizza Expert, saves, Circle composer, visit history, cocktails filter, sources). Sample data must be visibly labelled SAMPLE and switchable off. Status words are crowd-report words, never PASS or CLOSED.

User steer (confirmed): the map itself must make it obvious which restaurants are busy, or where service is poor, this evening. Terminal Yellow is rejected outright.

## Direction contract

THESIS: Every restaurant posts tonight's notice in its window, re-issued by each new report. The surface refuses the category default of round pins plus a rounded bottom sheet with star chips.

OWN-WORLD: Sidewalk-concrete ground (#E6E2DA) with ink (#15171A) and card stock (#FBFAF6). Status hues are quarantined inside placards: Flowing green #17834A, Filling-up amber #F1B807, Slammed red #D63A2B. Structure is drawn with 1px ink rules, square-ish 3px corners, and soft offset paper shadows. Archivo across its width axis (condensed caps for status words, wide for the wordmark) with Public Sans for operational copy. There is a rubber-stamp SAMPLE mark.

STORY: Open the app and see the Mission map covered in tiny placards. Busy places read as amber or red from across the room, and poor service carries a flag. Tap one to read its full notice (wait, Food, Service, posted time), then post your own report in under ten seconds, which re-issues the notice.

FIRST VIEWPORT: Mobile: a top bar (wordmark, neighbourhood, time), a scrubber (Now / 1h / 3h / Last week), and a map lens switch (Busy / Service / Food). The map holds placard pins, each with a status band colour, a name, and wait minutes, plus a service-warning flag. Below sits the selected place's placard (status band, name and walk, a three-cell Wait / Food / Service grid with trend, posted line with SAMPLE stamp) and a full-width black "Post a report" action, with a bottom tab bar. Desktop: the map fills the left, and a right rail stacks the selected placard, a nearby notices list, and the action.

FORM: Window Placard, rank 5 on the grounded list, seed key 72fbe09c. Signature move: the map as a wall of posted placards whose lens switch and time scrubber re-issue every notice at once.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
