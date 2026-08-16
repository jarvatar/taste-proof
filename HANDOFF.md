# Tasteproof Browser Prototype Handoff

## Purpose and implemented scope

This project is a **static, browser-based interaction prototype** for Tasteproof’s app-first product direction. It demonstrates a playful, evidence-led loop: discover a nearby restaurant, perform a transparent simulated visit check, score this exact visit, add Food, Service, and Atmosphere kudos, optionally add a dish, full review, and photo, then see the visit preserved as one page in a repeat-visit journal.

The prototype deliberately contains **no seeded customer reviews, ratings, or testimonials**. A newly submitted note is only rendered after a tester creates it in their own browser session. This respects the product’s real-review premise while keeping the demo safe to share.

| Area | Included in prototype | Production implementation required |
| --- | --- | --- |
| Nearby exploration | Interactive visual neighbourhood map, searchable source-linked six-place Mission pilot, selected-place state, cuisine filters, and prototype scenario labels | MapLibre, licensed place data, geohash proximity query, and data-provenance metadata |
| Place detail | Evidence cues, official-source link, factual venue timeline, prototype-state disclosure, individual visit count, and a new-visit action | D1-backed place, source metadata, curated timeline records, experience history, and aggregate trend query |
| Visit verification | Clearly marked simulated 250m visit check for testing | Foreground device location, coordinate accuracy check, shared haversine calculation, server-side validation |
| Review capture | Overall 1 to 5 score, independently interactive Food, Service, and Atmosphere kudos with visible selected score, full review, dish name, and local image preview | Authenticated experience API, moderation, fraud weighting, offline queue, and R2 image pipeline |
| Repeat visits | Every saved experience remains a separate dated journal entry for the place | Immutable experience rows linked to place, account, visit timestamp, verification signals, and moderation state |
| Taste Maker paths | Browser-calculated cuisine and dish progress, including a visible Italian test lane with explicit five-visit threshold | Server-owned expertise evaluator based on verified, moderated experience history |
| Pizza Expert route | Browser-calculated three-entry pizza pathway requiring a user-marked, named pizza dish on a verified Italian visit | Server-owned dish-type validation, immutable entry flag, transparent eligibility evaluator, and an appeal path for wrongly classified dishes |
| Cuisine and dish paths | Native cuisine routes for Italian, Mexican, Thai, and Nepalese, plus source-listed Pizza, Burrito, Pad Thai, and Momo routes requiring named marked dishes | Server-owned canonical dish-path taxonomy, source provenance, alias normalization, immutable qualification flags, moderation, and transparent title evaluator |
| Pizza Expert celebration | Animated 0 to 3 meter and compact popup triggered only after a qualifying user-created pizza entry is saved | Idempotent server-issued progress event, accessible reduced-motion feedback, and durable achievement notification state |
| Profile | JJ’s Taste Dossier with verified-record count, personal place count, specialty routes, and provenance disclosure | Authenticated profile, eligibility history, privacy controls, and optional public profile settings |
| Saved places | Browser-local save and dossier list for future visit intentions | Authenticated private saved-place collection, explicit sharing defaults, and archival controls |
| Favorites and personal ordering | Native account-scoped favorites, existing private saves, and sort by saved, favorite, or personal visit count | Authenticated private preference storage with no impact on any public or restaurant ranking |
| Cuisine navigation | Catalogue filter for the pilot’s factual cuisine categories, mirrored by active map place count | Queryable category taxonomy with accessible multi-filtering and real-time place availability handling |
| Visit comparison | A per-place explanation that unlocks only after two self-created visits and compares the latest two scores | Server-calculated, date-aware personal experience comparisons with opt-in trend presentation |
| Taste Maker proof card | Explicit in-progress title state and transparent count-to-threshold presentation, with no follower or popularity signals | Privacy-aware profile sharing, server-issued title eligibility, visibility controls, and abuse prevention |
| Saved-table planning | Browser-local, private planning note and direct handoff to a new visit capture | Private per-user notes with encryption-at-rest policy, content limits, edit history, and an explicit publish action if desired |
| Field Brief | One source-supported factual context line in each place record | Source refresh process, attribution policy, content review, and permitted-use audit trail |
| Place history | Source-linked factual venue timeline that remains visually separate from the tester’s own visit pages | Curated dated source records, verification workflow, attribution, and change-history controls |
| Trusted Boards and top visitors | Native user and restaurant board surfaces plus place-level top-visitor section, all empty until server authorization | Explicit metric definitions, aggregation windows, unique verified-visit rules, public opt-in, moderation, anti-fraud controls, block filters, and ranking audit trail |
| Planning map | Native foreground location centering and account-scoped saved/favorite marker display | Provider-compliant map SDK, server-owned canonical place coordinates, attribution, geocoding provenance, Android map credentials, and purpose-specific location retention policy |
| Draft persistence | Experience history in `localStorage`; selected image preview is session-only | `expo-sqlite` pending-review queue plus sync/reconciliation |
| Asset treatment | Generated hero, map editorial image, table photo, transparent brand mark | Production asset/CDN governance and image-upload pipeline |

## Test path

1. Start on **Discover**, select any pin or place card, and choose **Log this visit**.
2. Select **Test visit check**. The UI waits briefly and returns a clearly labelled simulated result.
3. Pick an overall score from 1 to 5. Optionally tap a star in each Food, Service, and Atmosphere panel. The selection should turn saffron and show its score. Then optionally name a dish, write a full review, and select an image from the device.
4. Select **Stamp this visit**. The new user-created experience appears in **My visits** as a separate dated entry, rather than replacing an earlier visit.
5. In **Places**, select **Italian** to see Delfina, Beretta Valencia, and Pizzeria Delfina. Open a record, use the simulated table check, and save your own Italian visit. Repeat this with five local entries to advance the Italian Taste Maker path in **Profile**.
6. In **Profile**, select **Log a pizza visit**, then name a dish and mark it as a pizza dish. Three user-created, verified Italian pizza entries advance the Pizza Expert route. Use **Clear browser test history** in My visits to reset the demo.
7. Save a qualifying pizza entry to see the Pizza Expert meter animate and the celebration popup report the new count or the title unlock. A non-pizza entry returns directly to My Visits.
8. Resize the viewport or open a mobile device preview. The map, ledger, visit cards, capture sheet, and celebration sheet are designed to reflow for narrow screens.

## Important limitations

This is an interaction prototype, not a release candidate. It does not request device permissions, collect GPS coordinates, contact a database, send a notification, authenticate a user, upload a photo to a server, perform moderation, or make a live map request. A chosen image is previewed only in the current browser session. The **visit check is deliberately simulated** and is labelled as such throughout the UI. It cannot be used to verify a real venue visit. The pilot’s restaurant name, category, address, and official link are factual research context; every “route anchor,” “off-night prompt,” and “repeat-visit route” label is a disclosed interaction scenario rather than a current claim about the business.

Saved places are local browser intentions only. The comparison surface is deliberately empty until a tester has saved two verified visits for the same place. It then compares only that tester’s two most recent scores, with no community benchmark or inferred trend. Factual venue timeline entries are sourced place context, not synthetic experience history or crowd opinion.

The Taste Maker proof-card preview is intentionally an **in-progress** state. It must not display a title until the server has verified the stated eligibility rule. The Italian and Pizza Expert pathways begin at zero and advance only through tester-created entries. A Pizza Expert entry must be a verified Italian experience, explicitly marked as a pizza dish, and have a named dish. The browser celebration is transient interface feedback, not a durable notification or title grant. Saved-table planning notes are private by default, and Field Brief copy must remain attributable, factual, and separate from user-created restaurant experiences.

The template’s supplied Google Maps component was evaluated but was not used. A custom, deterministic map surface makes the demo stable, avoids transmitting test location context, and better represents the intended MapLibre production direction.

## Architecture for a production handoff

The source attachment calls for an Expo app with a Cloudflare D1-first backend strategy. The new standalone Expo bootstrap is in `native/`. It contains Android configuration, Expo Router screens, login and signup surfaces, an encrypted preview-session boundary, a personalized post-login field briefing, account-scoped local state, private Save and Favorite actions, personal restaurant sorting, a current-location planning map for saved and favorite places, personal pull-to-refresh activity, attached-photo thumbnails, an explicit food-photo highlight control and protected highlights feed, cuisine and source-listed dish field paths, a Trusted Boards screen, place-level top-visitor space, a Private, Friends, and Public audience selector, an owner-only follow-request manager, accepted connections and followers ledgers, an in-app follow-notification center with direct Accept and Deny request actions, a Friends tab with a server-authorized activity repository contract, foreground location permission capture, photo selection, the Pizza Expert journey, and a repository interface for the future API. The dashboard prioritizes the signed-in user’s newest personal experiences, with each card leading to a separate place record for factual venue history and long-term personal history. The planning map is a private foreground-location convenience and never a visit check, public location signal, or historical tracking surface. The food-photo feed shows only photos a person explicitly highlighted from an attached visit. Its own-photo view stays account-scoped; Friends and Public views remain empty until a server authorizes verified, moderated media for the current viewer. The social selector, request manager, notifications, connection lists, expertise routes, leaderboards, and top-visitor space are local previews of the intended product rules. Source-listed dishes are based on official restaurant context, not popularity claims or seeded customer opinion. Boards and top visitors deliberately remain empty until a real authorized backend provides aggregates, rather than creating user ranks, restaurant ranks, reviews, ratings, visitor identities, or popularity claims. It has passed TypeScript validation and an Expo Android bundle export in an isolated installation, but has not yet been run in an emulator or on a physical device. The preview session is a demonstration of the navigation and persistence boundaries only, not a production identity system. Keep all database access behind typed functions in `src/db/queries.ts`, retain the geospatial functions in a shared `src/lib/geo.ts`, and use server-side recalculation for every submitted visit. The browser prototype should remain separate from the native codebase, serving as a product and interaction reference.

The native bootstrap also contains a Heat Check component for a fire treatment when a server determines a qualifying positive recent-review signal, and an ice treatment when it determines a qualifying negative recent-review signal. Both treatments are inactive in the preview because no heat data is seeded. The server must calculate and expire the signal from verified, moderated, deduplicated experiences under a documented review window and confidence rule, instead of allowing the mobile client to determine any restaurant’s reputation.

Native restaurant discovery includes a **Fire now** filter and **Fire first** sort control. They consume only current, non-expired server-issued fire signals. The Fire now filter intersects with cuisine selection, while Fire first moves active fire signals ahead of the existing pilot order without promoting an ice signal. The no-server preview produces an explicit empty state instead of claiming that a restaurant is hot.

Every native place record now has a small **Official menu sample**. It carries a specific restaurant-owned source link, retrieval date, and current-menu caveat, then offers an editable handoff into the personal visit-capture dish field. The prototype includes no price, availability, dietary, allergen, or popularity claims, and user-created dish text remains separate from official menu data. Detailed research and source links are retained in `research/official_menu_sources.md`.

Official menu samples now provide local search by visible dish label or category. Search normalizes casing and accents, supplies a result count and clear control, and produces a factual no-match state. It never queries an ordering provider or presents the short cited sample as a live complete menu.

| Production concern | Recommended handoff boundary |
| --- | --- |
| Place lookup | Drizzle typed query functions over D1, with geohash lookup plus worker-side haversine filter |
| Place provenance | Store source URL, source type, data retrieval date, and license or permitted-use basis separately from all user-generated experience data |
| Review persistence | Authenticated Worker endpoint that stores original capture timestamp, coordinates, accuracy, and verification result |
| Experience model | Append-only `experiences` records with `overall_score`, `food_score`, `service_score`, `atmosphere_score`, `dish_name`, review body, image keys, original visit time, and moderation status |
| Expertise progression | A server-side evaluator that counts only verified, moderated experiences toward cuisine and dish thresholds; thresholds, title rules, and eligibility should be transparent to the user |
| Pizza classification | Store an explicit `is_pizza_dish` assertion alongside the named dish and cuisine, then validate or moderate it before crediting Pizza Expert eligibility |
| Dish-path normalization | Store an immutable `dish_path_id` and original dish text, normalize approved aliases server-side, preserve source provenance separately, prevent duplicate experience credit, and moderate every path title before award |
| Achievement feedback | Emit an idempotent progress event after a server-validated qualifying entry, store whether an in-app celebration has been seen, and provide non-animated equivalent copy for reduced-motion users |
| Identity and progress ownership | Use a real identity provider, bind each experience to `account_id`, protect refresh tokens in encrypted device storage, and calculate all title progress from server-validated experiences |
| Recent experience feed | Fetch only the authenticated account’s newest verified experiences, preserve cursor ordering, and keep place timelines as a separately sourced historical dataset |
| Profile audience and follows | Default every profile to private, authorize every activity query by audience and relationship, model pending and accepted follows separately, and enforce block lists before discovery or feed delivery |
| Friends activity feed | Derive viewer identity from the token, filter server-side by accepted relationship, activity audience, block state, verification, and moderation, then return a stable cursor-paginated page with viewer-authorized photo URLs only |
| Food-photo highlights feed | Admit only expressly selected photos attached to eligible, moderated experiences; derive the viewer from the token; apply profile and per-experience audience plus relationship and block rules; return short-lived authorized media URLs; and revoke delivery when a highlight, photo, experience, audience, relationship, or moderation state changes |
| Restaurant Heat Check | Compute expiring fire or ice signals only from verified, moderated, deduplicated eligible experiences in a documented recent window with a server-defined confidence rule; never let the client select a signal; suppress raw counts and reviewer identities; and recalculate, revoke, audit, and support appeal whenever review eligibility changes |
| Fire now discovery controls | Return only current non-expired fire signals from the Heat Check endpoint; intersect Fire now with the selected cuisine filter; preserve private planning and personal-history ordering; keep Fire first stable for non-fire places; and return an empty result rather than inferring a public restaurant signal client-side |
| Official menu samples | Store first-party menu source URL, retrieval date, optional source hash, item label, category, and visibility state; present a dated non-exhaustive sample without price, availability, dietary, allergen, or popularity claims; refresh and review server-side; and keep user-entered dish notes strictly separate from canonical menu data |
| Menu sample search | Search only visible current client-side sample labels and categories using case and accent normalization; provide clear and no-match states; do not query hidden, stale, or third-party ordering data; and continue to present the source link and retrieval date with every filtered result set |
| Private follow approvals | Expose owner-scoped pending requests, approve or decline transactionally, revoke visibility on removal, enforce two-way blocks, audit each transition, and re-evaluate every profile and activity query after a relationship change |
| In-app follow notifications | Issue immutable account-owned request and approval events, list and mark them read through authenticated endpoints, suppress invalidated relationship events, and use a secure event pointer rather than private content for optional push delivery |
| Inline follow decisions | Resolve a notification and its matching pending request atomically and idempotently, return a stale state if it was handled elsewhere, then re-authorize profile and activity access after an approval or denial |
| Connection and follower lists | Return accepted relationships and Public-profile followers only through owner-authorized endpoints, filter blocks and revocations, avoid implying reciprocal access, and invalidate membership and feeds immediately after removal or block |
| Trusted leaderboards and top visitors | Publish only server-defined verified-activity aggregates from public, opt-in profiles or restaurants, prevent duplicate and fraudulent visit credit, exclude blocks and moderated content, and audit aggregation inputs, windows, consent changes, and rank revisions |
| Current-location planning map | Request foreground location only when map centering is selected, retain it in memory for that interaction, render only account-owned saved or favorite markers, and keep map centering distinct from visit verification and location-history collection |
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
| `native/` | Standalone Expo React Native Android bootstrap. Read `native/README.md` first. |
| `research/multi_location_pilot_sources.md` | Source links and constraints for the real-place Mission pilot |
| `HANDOFF.md` | Scope, test instructions, repeat-visit data model, limitations, and production boundaries |

## Design constraints to preserve

The selected direction is **Neighbourhood Field Notes with a Taste Loop**. It should continue to emphasize evidence over hype, use parchment and deep ink as the base materials, reserve Saffron Signal (`#E87127`) for verification and primary actions, and keep a map-and-notes composition rather than converting into a generic centered directory layout. The sliced pin-check stamp is the recurring verification motif. The user profile is a personal taste dossier, and its progress display must remain a transparent evidence ledger, never generic gamification. The Pizza Expert meter may use a warm, playful stamp-and-confetti moment after a real qualifying action, but it must remain compact, quick, and provide reduced-motion fallback. Use DM Serif Display for meaningful editorial hierarchy, Barlow Condensed for labels, and Manrope for operational copy.
