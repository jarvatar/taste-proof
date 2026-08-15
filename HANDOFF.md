# Tasteproof Browser Prototype Handoff

## Purpose and implemented scope

This project is a **static, browser-based interaction prototype** for Tasteproof’s app-first product direction. It demonstrates the core user journey implied by the supplied specification: discover a nearby restaurant, inspect its evidence state, perform a transparent simulated visit check, capture a restaurant note, and see the saved note in a personal field-notes library.

The prototype deliberately contains **no seeded customer reviews, ratings, or testimonials**. A newly submitted note is only rendered after a tester creates it in their own browser session. This respects the product’s real-review premise while keeping the demo safe to share.

| Area | Included in prototype | Production implementation required |
| --- | --- | --- |
| Nearby exploration | Interactive visual neighbourhood map, searchable place cards, selected-place state | MapLibre, live place data, geohash proximity query |
| Place detail | Evidence cues and empty verified-takes state | D1-backed place and aggregate trend query |
| Visit verification | Clearly marked simulated 250m visit check for testing | Foreground device location, coordinate accuracy check, shared haversine calculation, server-side validation |
| Review capture | Signal selector, optional written note, success confirmation | Authenticated review API, moderation, fraud weighting, offline queue |
| Draft persistence | `localStorage` in the tester’s browser | `expo-sqlite` pending-review queue plus sync/reconciliation |
| Asset treatment | Generated hero, map editorial image, table photo, transparent brand mark | Production asset/CDN governance and image-upload pipeline |

## Test path

1. Start on **Explore**, select any pin or place card, then use **Open record** to activate a place.
2. Select **Add a take**, choose one signal, and use **Test visit check**. The UI waits briefly and returns a clearly labelled simulated result.
3. Optionally add a note, then select **Save field note**. The browser stores it locally and confirms that it is awaiting moderation.
4. Open **Field notes** to confirm the user-created note appears. Use **Clear saved note** to reset the browser demo.
5. Resize the viewport or open a mobile device preview. The map, place record, action dock, and capture sheet are designed to reflow for narrow screens.

## Important limitations

This is an interaction prototype, not a release candidate. It does not request device permissions, collect GPS coordinates, contact a database, send a notification, authenticate a user, upload a photo, perform moderation, or make a live map request. The **visit check is deliberately simulated** and is labelled as such throughout the UI. It cannot be used to verify a real venue visit.

The template’s supplied Google Maps component was evaluated but was not used. A custom, deterministic map surface makes the demo stable, avoids transmitting test location context, and better represents the intended MapLibre production direction.

## Architecture for a production handoff

The source attachment calls for an Expo app with a Cloudflare D1-first backend strategy. Keep all database access behind typed functions in `src/db/queries.ts`, retain the geospatial functions in a shared `src/lib/geo.ts`, and use server-side recalculation for every submitted visit. The actual browser prototype should remain separate from that mobile codebase, serving as a product and interaction reference.

| Production concern | Recommended handoff boundary |
| --- | --- |
| Place lookup | Drizzle typed query functions over D1, with geohash lookup plus worker-side haversine filter |
| Review persistence | Authenticated Worker endpoint that stores original capture timestamp, coordinates, accuracy, and verification result |
| Offline capture | App-local `pending_reviews` table, immediate optimistic state, foreground and connection-based sync |
| Photos | Device compression, direct presigned R2 upload, then queued image moderation |
| UGC protection | Reporting, blocking, moderation queue, account deletion, published support contact, and audit trail before store submission |
| App release | Development builds, TestFlight and Play closed test, platform-specific permissions and privacy disclosures |

## Files most relevant to the next AI

| File | Why it matters |
| --- | --- |
| `ideas.md` | Chosen visual system and non-negotiable design decisions |
| `client/src/pages/Home.tsx` | All prototype interaction state and screen composition |
| `client/src/index.css` | Complete responsive visual system, map treatment, sheet behavior, and motion rules |
| `client/src/components/TasteproofMark.tsx` | Reusable brand-mark component with the hosted image asset URL |
| `HANDOFF.md` | Scope, test instructions, limitations, and production boundaries |

## Design constraints to preserve

The selected direction is **Neighbourhood Field Notes**. It should continue to emphasize evidence over hype, use parchment and deep ink as the base materials, reserve Saffron Signal (`#E87127`) for verification and primary actions, and keep a map-and-notes composition rather than converting into a generic centered directory layout. Use DM Serif Display for meaningful editorial hierarchy, Barlow Condensed for labels, and Manrope for operational copy.
