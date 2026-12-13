# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

(The browser prototype in `client/` is the surface of record for this file. A separate Expo bootstrap lives in `native/`; it is a parallel codebase, not covered by this record's platform value.)

## Users

People planning a night out in a dense city neighbourhood (the pilot is San Francisco's Mission District): **friends going out** looking for a place that is actually happening, and **couples on dates** who want somewhere that will feel special and not disappoint tonight. They return to the same restaurants and want to know what a place is like *right now*, not what it was like two years ago. They open the app while planning the evening or standing on the sidewalk, and again at the table to report what they found.

## Product Purpose

Tasteproof is "Waze for restaurants": a live, crowd-reported read on nearby restaurants built from repeat, location-checked visits. Every visit is a new dated report, never an overwrite, so the record shows how a place is doing today and how it has drifted.

Users report a restaurant again and again across these dimensions:

- **Live conditions:** how busy it is, how long the wait is, and right-now notes such as a sold-out dish.
- **Food quality:** how the food was this visit.
- **Service:** how the service was this visit.
- **Wait times:** how long it actually took to be seated and served.

Success means someone can glance at what's hot tonight and answer "where should we go, and will it be good tonight?", then file their own report in seconds. The product reads as "what's hot and what's not" for a night out, not as a service-status board.

## Positioning

Static review sites average years of opinions into one frozen star rating. Tasteproof treats each visit as a fresh, location-checked report, then surfaces recency and change: what's hot, what's cooling, and how long the wait is. The repeat visit is the product, not a duplicate to suppress.

## Operating Context

- Primary home is a **Hot Tonight** ranked list of nearby places with their heat and wait. The live map is one tap away. Social (Circle) and profile surfaces are secondary.
- Hot and cold are both visible: hot places read as hot, and cooling places visibly cool off. The cold side is honest and part of the fun, never hidden.
- Reporting happens on a phone at or near the table, often one-handed, and has to be fast.
- Visit verification is intended to be a foreground location check within about 250m of the venue. In the prototype it is simulated and labelled as simulated.
- Expertise paths (cuisine routes, and dish routes such as Pizza Expert) reward repeated verified visits.

## Capabilities and Constraints

- Browser prototype: React 19, Vite, Tailwind 4, wouter, and lucide-react. No backend: state lives in `localStorage`.
- Pilot: six real Mission District restaurants with source-linked factual records (name, cuisine, address, official link, dated timeline). See `research/multi_location_pilot_sources.md`.
- Capture flow: overall 1 to 5 score; Food, Service, and Atmosphere kudos; dish name; full review; and a photo preview.
- Production direction (from HANDOFF.md): Expo app, Cloudflare Workers plus D1, R2 for photos, MapLibre for maps. Every signal is computed server-side from verified, moderated, deduplicated visits.
- **Demo data policy (confirmed):** The prototype may show sample live reports, scores, wait times, and trend signals so the experience reads as intended. All of it must be **clearly labelled as sample data** and easy to switch off. Because the pilot restaurants are real businesses, sample signals must never be presented as genuine opinions about them.

## Brand Commitments

- Name: **Tasteproof**. There is an existing brand mark component at `client/src/components/TasteproofMark.tsx`.
- Voice: concise, candid, and grounded; warm rather than technical on primary surfaces. Privacy, verification, and authorization detail belongs in settings, help, and the handoff, not on the main screens.

## Evidence on Hand

- Factual place records and official links for the six pilot venues (`research/`).
- There are no real user reviews, ratings, testimonials, or user counts. Anything that looks like crowd activity in the prototype is labelled sample data, and nothing beyond that may be fabricated.

## Product Principles

1. **Now beats forever.** Recency and change outweigh lifetime averages.
2. **Every visit counts again.** Repeat reports are the core input. Each one stays a separate, dated entry.
3. **Reporting is a ten-second job.** Capture is fast and works one-handed at the table.
4. **Honest signals.** Verified, live, and sample states are always distinguishable. Never imply crowd activity that doesn't exist.
5. **Tonight is the front door.** Discovery starts from what's hot near you right now; the map supports it.

## Accessibility & Inclusion

No product-specific standard has been established yet. Target WCAG 2.1 AA, and keep the reduced-motion fallbacks the prototype already has.
