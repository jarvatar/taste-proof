# Multi-Location Pilot: Research Notes

This prototype uses real restaurant names and factual location or cuisine context, but it does **not** seed, reproduce, summarize, rank, or display customer reviews, ratings, or testimonials. Any place-state labels in the prototype are clearly identified as **prototype discovery scenarios**, not statements about current business performance.

| Restaurant | Factual context selected for prototype | Source |
| --- | --- | --- |
| Base Camp | Nepalese cuisine at 2400 Folsom Street in San Francisco’s Mission area. | [Yelp Mission search](https://www.yelp.com/search?find_desc=Restaurants+Mission+District&find_loc=San+Francisco%2C+CA), [Base Camp official site](https://basecampsf.com/) |
| Papalote Mexican Grill | Mission District Mexican grill. Its official site describes its Mission District heritage and identifies 1999 as its founding year. | [Papalote official site](https://papalote-sf.com/) |
| Lers Ros Thai, 16th Street | Thai restaurant at 3189 16th Street, San Francisco, with daily service times listed on the location page. | [Lers Ros 16th Street official page](https://lersros.com/16th.html) |

## Prototype treatment

The places will appear as a diverse, real-place discovery pilot. Their status cards will use generic, clearly labelled **prototype states** such as “route anchor,” “repeat-visit prompt,” and “off-night scenario.” Those states are interaction-design examples only. They must never be presented as actual popularity, quality, or review findings from Yelp or any other source.

## Prototype verification note

The browser preview was checked after implementation. It displayed Base Camp, Papalote Mexican Grill, and Lers Ros Thai as source-linked Mission pilot records, with an address and visible prototype-state label. No public ratings, review excerpts, or testimonials were rendered.

## Discoverability correction

The prototype now exposes the location pilot through a dedicated **Places** navigation entry and a header control that states “Mission pilot · 3 places.” The Places view presents all three location records as an explicit catalogue with place name, address, cuisine context, source link, and a disclosed prototype scenario.

## Local discovery expansion verification

The browser view confirmed that the Places catalogue exposes **All**, **Nepalese**, **Mexican**, and **Thai** cuisine controls alongside a save-table action for each source-linked record. These controls organize factual place categories and an individual’s future visit intentions. They do not introduce a ranking, popularity claim, or any seeded user opinion.

The Mexican filter was tested in the browser and narrowed the catalogue to Papalote Mexican Grill with a matching-place count of one. The Save table control was also tested and visibly changed to **Saved** for that local browser session.

The Taste Dossier profile was then checked in the same browser session. It displayed one saved table and listed Papalote Mexican Grill under “Places waiting for a visit,” confirming the local save flow from catalogue to profile.

## Taste Maker discovery expansion verification

The browser profile view now presents a public-profile preview that explicitly says no Taste Maker title has been earned yet and explains the five-verified-visit threshold. It also displays the saved Papalote table with a private planning-note field and a direct “Log this visit” action. The preview contains no community ratings, follower counts, or invented social proof.

## Factual place-history sources

| Restaurant | Source-supported timeline fact suitable for the prototype | Source |
| --- | --- | --- |
| Base Camp | The official site identifies its 2400 Folsom Street address and describes a blend of Nepali spices, California produce, and hospitality. Its current public site does not supply a clear founding year, so the timeline must not invent one. | [Base Camp official site](https://basecampsf.com/) |
| Papalote Mexican Grill | The official site states that Papalote opened in San Francisco’s Mission District on March 17, 1999 and connects the concept to a family culinary tradition in San Francisco. | [Papalote official site](https://papalote-sf.com/) |
| Lers Ros Thai | The official site states that Lers Ros originated in San Francisco in 2008 under chef-owner Tom Silargorn. The 16th Street page identifies the specific location. | [Lers Ros official site](https://lersros.com/), [16th Street page](https://lersros.com/16th.html) |

The timeline must be labelled **factual place history**. It is distinct from the personal visit history, which remains empty until a tester creates a local verified experience through the interface.

## Kudos interaction correction

The review-capture sheet now exposes all fifteen optional Kudos buttons as interactive Food, Service, and Atmosphere controls, with an explicit “Tap a star” state before selection. This corrects the prior styling defect that prevented pointer interaction on compact score controls.

The repaired flow was exercised after the simulated table check. Selecting a Food star visibly updated the compact control and its live text to “4 / 5,” confirming that the score state is now recorded.

The Service and Atmosphere controls were also tested independently. The capture sheet showed Food at 4/5, Service at 3/5, and Atmosphere at 4/5 in the same unsaved visit, confirming that all three optional Kudos categories respond and retain separate state.

The Papalote record was also verified in the browser. It renders a “Factual place history” timeline with source-linked family-tradition and 1999 opening entries, while the separate personal-history section accurately remains at zero until a tester saves a visit.

## Italian Taste Maker pilot sources

| Restaurant | Factual context selected for prototype | Source |
| --- | --- | --- |
| Delfina | The official site lists the Mission location at 3621 18th Street, between Guerrero and Dolores. Search results from its official site identify the restaurant as Mission Cal-Italian and serving since 1998. | [Delfina official site](https://www.delfinasf.com/) |
| Beretta Valencia | The official Valencia menu documents Italian dishes including pasta, risotto, pizza, and antipasti. Its official site identifies Beretta as a Mission pioneer at Valencia and 23rd. | [Beretta Valencia official site](https://www.berettasf.com/valencia/), [Beretta official site](https://www.berettasf.com/) |
| Pizzeria Delfina, Mission | The official site identifies the original Pizzeria Delfina as a takeout and pickup window at 3611 18th Street, adjacent to the Delfina trattoria, serving wood-fired Neapolitan-style pizzas, salads, and pastas. | [Pizzeria Delfina Mission official page](https://www.pizzeriadelfina.com/location/mission-district/) |

These records are factual place context only. They will not include reviews, ratings, popularity labels, or history of customer experience that was not personally created in the prototype.

The browser preview verified the expanded Mission pilot now lists six source-linked records and exposes an **Italian** cuisine filter alongside the existing cuisine categories. The Italian records display as Delfina, Beretta Valencia, and Pizzeria Delfina, each with a distinct, explicitly labelled prototype testing scenario.

The Italian filter was exercised in the browser and narrowed the catalogue to exactly those three records. The profile implementation exposes a zero-to-five Italian Taste Maker test route, which advances only when the tester saves their own verified Italian visits. No visit records, scores, or badge progress were pre-populated for this test path.

The Pizza Expert route was browser-verified from JJ’s Taste Dossier. It presents a zero-to-three counter and a direct Pizzeria Delfina capture entry point. After the simulated table check, the Italian capture sheet exposes a pizza-dish marker whose feedback changes to state that a named dish is required before the visit can count. No test entry was saved during this validation.

## Dish-path source context

| Cuisine and dish path | Source-supported menu context | Source |
| --- | --- | --- |
| Nepalese Momo | Base Camp’s official menu has a dedicated **Momos** section with chicken, pork, and vegetable momo. The menu calls momo a national Nepalese dish, but Tasteproof must treat this as menu context only, not a measure of local popularity or user preference. | [Base Camp official menu](https://basecampsf.com/menu/) |
| Mexican Burrito | Papalote’s official site describes its Mission District fare as including burritos, tacos, and quesadillas, and its 1999 anniversary content specifically refers to burritos. The app may use **Burrito Field Notes** as a named-dish route but must not call it popular without separate platform data. | [Papalote official site](https://papalote-sf.com/) |
| Thai Pad Thai | Lers Ros’s official site shows **Pad Thai** in its gallery alongside other named dishes. The app may provide a Pad Thai route for a tester’s own verified, named-dish entries. It must not equate being shown on the official site with popularity on Tasteproof. | [Lers Ros official site](https://lersros.com/) |

The expertise prototype may expose a **Momo Field Notes** route only when a tester selects or types a matching named dish on a verified Base Camp visit. It must not advance from category selection alone, and it must not claim that the dish is popular without separate platform-wide evidence.
