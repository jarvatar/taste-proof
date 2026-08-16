# Official Menu Sources for the Mission Pilot

Retrieved on **2026-08-16** for the Tasteproof native menu-options prototype. The native app uses a short, attributable menu sample for discovery and visit planning. It does not represent a complete menu, real-time availability, prices, dietary suitability, or an editorial recommendation. Users must confirm the current menu directly with the restaurant.

| Pilot restaurant | First-party menu source | Attributable options used in prototype | Boundary |
| --- | --- | --- | --- |
| Base Camp | [Official menu](https://basecampsf.com/menu/) | Fried Chicken; Tangy Spicy Ribs; Tandoori Octopus; Chatamari; Shrimp Chili; Pork Belly Bhutuwa; Goat Pakku; Skewers | The official menu endpoint is protected by a CDN during extraction. The listed labels were independently confirmed from the first-party menu page during research. Prices are deliberately omitted. |
| Papalote Mexican Grill | [Official site](https://papalote-sf.com/) | Burrito; Taco; Quesadilla; Grilled meats; Sautéed seafood offerings; Vegan and vegetarian options | The official site describes these menu types and links to first-party online ordering. Item-level availability and prices are not included. |
| Lers Ros Thai | [Official menu PDF](https://lersros.com/menu.pdf) | Crab Roll Cake; Thai Curry Puff; Ginger Scallops; Pad Cha Rockfish Fillet; Lers Ros Special Bass; Prawns Asparagus; Pad Thai | Official PDF content is used as a non-exhaustive sample. Prices are deliberately omitted and the user must confirm availability. |
| Delfina | [Official dinner-menu PDF](https://www.delfinasf.com/s/Delfina-Dinner-Menu-081526.pdf) | Spaghetti Pomodoro; Paccheri all'Amalfitana; Tagliatelle al Ragù Nostrano; Pappardelle & Duck Sugo; Beef Cheek Agnolotti; Margherita DOP; Poco Tempo; Spritz da Delfina | The official menu itself is dated 08.15.26 and includes a Cocktail section. The prototype omits prices and must not present the sample as a complete dinner menu. |
| Beretta Valencia | [Official Valencia menu](https://www.berettasf.com/valencia/) | Eggplant Caponatina; Crab Arancini; Linguini alle Vongole; Spaghetti Cacio e Pepe; Margherita; Funghi Misti; Sbagliato; Negroni | The official page includes a Cocktails section as well as several meal periods. The prototype retains a small sample and excludes prices, timing, and availability claims. |
| Pizzeria Delfina Mission | [Official Mission location page](https://www.pizzeriadelfina.com/location/mission-district/) | Wood-fired Neapolitan-style pizzas; Salads; Pastas | The official location page confirms these menu groups and links to pickup ordering. The prototype uses only these supported groups unless the server refreshes an item-level official menu feed. |

## Product and production boundaries

Every displayed item carries its source URL and a retained retrieval date. The UI labels this content as an **official menu sample**, not a complete or live menu. The app must not use it to make dietary, allergen, price, stock, service-period, or popularity claims.

Production should store a canonical `place_menu_items` record with `place_id`, item label, optional category, official source URL, source retrieval timestamp, source version or hash, visibility status, and last verified timestamp. A server refresh job should retire or hide stale options, record source failures, and require review before publishing a material menu change. User-entered dish notes stay separate from official menu data and do not become official menu options.

## Direct page verification

The official Base Camp menu page was opened directly in a browser during this research pass and visibly listed the retained sample under **Small Plates - Meat Based**. The official Papalote site was also opened directly and identified its Mission address and supported burrito, taco, and quesadilla menu types, with a dedicated Mission menu route. These checks reinforce the listed source URLs but do not change the product boundary: menu data remains a dated official sample rather than a live availability feed.

## Cocktail shortcut eligibility

The compact cocktail shortcut appears only where the current dated official sample contains an explicit **Cocktails** category. In this prototype that condition is met by Delfina’s dated official dinner-menu PDF and Beretta Valencia’s official menu. The shortcut only applies the existing in-section menu filter to those visible official cocktail labels. It does not make an alcohol recommendation, verify current service, pricing, age eligibility, stock, or drink availability. No cocktail control appears for a restaurant whose retained source sample does not establish a cocktail category.
