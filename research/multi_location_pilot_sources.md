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
