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
