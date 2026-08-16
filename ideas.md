# Tasteproof Prototype: Design Directions

## Three Approaches

| Theme Name | Very Brief Intro | Probability |
| --- | --- | --- |
| **Neighbourhood Field Notes** | A tactile city guide that feels like a trusted pocket notebook, with clear evidence cues rather than glossy food advertising. It makes collecting a restaurant memory feel intentional. | 0.06 |
| **Civic Signal** | A map-led civic utility that brings data, provenance, and locality forward through disciplined typographic hierarchy. It feels dependable and calm when making a dining decision. | 0.04 |
| **Kitchen Counter** | A warm, ingredient-led visual language with paper textures and energetic handwritten moments. It celebrates restaurant discovery through a playful editorial lens. | 0.08 |

## Chosen Direction: Neighbourhood Field Notes

### Design Movement

**Contemporary editorial field journal**, borrowing from urban wayfinding systems and independent food journalism rather than conventional directory interfaces.

### Core Principles

1. **Evidence before hype.** Verified-place status, recency, and trend signals receive more visual weight than promotional imagery or social proof.
2. **A useful walkable city tool.** The layout favors one-handed mobile scanning, nearby context, and a clear next action.
3. **Warmly factual.** Material cues such as paper, ink, and stamp geometry make verification feel human without weakening clarity.
4. **Deliberate asymmetry.** Screens use offset labels, narrow information rails, and layered cards instead of default centered marketing panels.

### Color Philosophy

The base is parchment cream and deep ink, evoking a field notebook that can be used in a dim restaurant. **Saffron orange** is reserved for active verification and key actions, creating an ownable signal of a real, in-place moment. Muted celadon carries neutral mapping and calm trend context, while tomato red is used only for alerts or moderation states.

### Layout Paradigm

The experience follows a **map-and-notes composition**. Desktop uses a broad map field plus a narrow editorial evidence rail. Mobile becomes a stacked map, place card, and bottom action dock, allowing the core capture flow to remain accessible at all times.

### Signature Elements

1. A sliced, rounded **verification stamp** that combines an outline pin and check mark.
2. Hairline **map-grid coordinates** and route dashes as low-contrast surface texture.
3. Offset **field labels** in condensed uppercase type that identify evidence, date, and status.

### Interaction Philosophy

Controls should feel like flipping a page or filing a note. Place selection expands the evidence rail, while review capture uses a focused, single-purpose sheet. Every confirmation explains what was stored and why.

### Animation

Elements enter with a quick upward fade, staggered by 45ms. The verification stamp confirms with a restrained 12-degree settling rotation and scale from 0.96 to 1. Review capture appears as a bottom sheet with a 260ms custom ease-out. Motion is disabled or reduced when the operating system requests reduced motion.

### Typography System

The browser’s field-journal typography remains editorial, while the **native app uses Nunito** as its rounded, friendly primary family. Native display titles use 30px extra-bold Nunito with slight negative tracking; screen titles use 24px bold; section titles use 20px bold; body copy uses 16px regular at 23px leading; captions use 14px at 20px leading; and compact badges use 12px semibold. Native headings use only modest negative tracking. All-caps is avoided except in exceptionally short badges where it improves scanning.

### Brand Essence

**Tasteproof is a location-verified restaurant memory book for people who want their recommendations to mean something.** Its personality is **observant, candid, and grounded**.

### Brand Voice

The voice is concise, practical, and transparent about evidence. Headlines acknowledge the user’s point of view, while CTAs ask for a specific action.

> “Leave a note while the table is still warm.”

> “Check in here to add a verified take.”

### Wordmark & Logo

The mark is an abstract **T formed by a map pin and a folded receipt corner**, appearing as a bold, one-color stamp with a cut-out check. The wordmark pairs a compact serif with a condensed sans descriptor, never a default system font.

### Signature Brand Color

**Saffron Signal, #E87127**. This is the action color for verification, capture, and important evidence states.

## Style Decisions

- **Evidence rail rule:** Every primary place card must surface a verification cue, a recency cue, and a locality cue before any promotional or taste language.
- **Saffron Signal rule:** `#E87127` is reserved for verified/action states, selected map evidence, and the primary capture action. Neutral navigation and decorative marks stay ink, parchment, or celadon.
- **Field-note voice rule:** Microcopy uses observed provenance rather than generic app chrome. “Check required at the table” is preferable to a vague status label.
- **Friendly native type rule:** Native interface copy uses a rounded Nunito hierarchy with sentence-case labels and conversational encouragement. The app never uses all-caps for ordinary headings, controls, menu categories, or explanatory copy.

## Social Dining Refresh: Dinner Circle

### Design Movement

**Expressive social memoryboard.** The product shifts from a restaurant ledger to a personal social stage inspired by the reviewed mobile social-app reference: food moments, identity, and private dinner plans lead; restaurant evidence becomes supporting context.

### Core Principles

1. **Show the moment, not the reservation.** A food photo or a user’s own empty-state prompt anchors the screen before location details or administrative tools.
2. **Taste is personal status.** The product highlights self-earned Taste Maker paths, dishes documented, and a person’s own invitation-ready plans without follower counts or fabricated approval.
3. **A table can become a plan.** Inviting friends is presented as a private dinner draft, never as a confirmed booking or a populated social event.
4. **Social trust remains earned.** Real friend activity, profile visibility, trend signals, and invitations require an authorized server. Empty states are designed as intentional space, not patched with fake diners.

### Color Philosophy

Warm **citrus coral** becomes the active social color for post, invite, and selected actions. Deep **night plum** grounds profile and media frames, while cloud white and soft lilac keep the feed airy. Saffron Signal survives as the verification accent, distinct from social expression so “verified” never becomes a popularity cue.

### Layout Paradigm

Use a **vertical social stack** rather than map-and-rail as the primary frame. A profile strip, moment canvas, invitation draft, and compact discovery cards form an asymmetric scroll. Maps and factual restaurant records become secondary routes reached from food moments, saved plans, or a discover control.

### Signature Elements

1. Rounded **moment frames** with a visible user-photo or intentional empty media state.
2. A **Taste Aura** profile ring that represents self-earned expertise progress, not audience size.
3. A coral **Dinner Draft** slip that carries private invitation intent, selected place, and server-needed caveats.

### Interaction Philosophy

Primary actions should sound social and specific: “Share a food moment,” “Start a dinner draft,” and “Invite when friends are connected.” Every social action displays its privacy boundary before it does anything externally. Tapping a restaurant remains a route into factual source and personal history, not a booking flow.

### Animation

Moment frames enter with a 180ms upward fade; profile and invite actions compress to 0.97 on press; invitation drafts slide from the action origin over 220ms. All nonessential motion respects reduced-motion settings. Avoid celebratory movement until an actual user-created moment, authorized invitation state, or earned expertise transition exists.

### Typography System

Use **Nunito** for native and a rounded friendly sans for browser social surfaces. Display text is direct and compact, while captions read like human context. UI copy is sentence case and encouraging. Small badge labels may use short uppercase only when visually necessary.

### Brand Essence and Voice

**Tasteproof is the private-to-social dining layer for people whose taste is part of their identity.** The personality is **social, confident, and warm**. Headlines favor lines such as “Your next dinner has a story” and “Share the table when you’re ready.”

### Social Refresh Rules

- **No simulated coolness:** Do not seed followers, likes, friend photos, ratings, reviews, dinner acceptances, or popularity claims.
- **Invitation draft rule:** A browser or native invite draft is private to the owner until an authorized backend creates a recipient-visible invitation.
- **Photo-first empty state:** When no user image exists, show a design-led prompt to capture or share a food moment, not a stock food image.
- **Evidence stays secondary:** Source links, check-in verification, and history remain available beneath the social card or in its detail route.

## Expansion: The Taste Loop

### Experience Loop

Each verified visit is a **new experience record**, not an overwrite of an old opinion. The review journey is intentionally small, rewarding, and tactile: confirm the place, give one overall score, add three optional kudos, add a dish and a fuller note, then attach a photo if useful. Completion should feel like stamping a new entry into a personal food passport.

### Playful Progression

The prototype uses a **Taste Passport** rather than generic gamification. Every local experience advances clear, explicitly labelled prototype paths: a cuisine path advances through consistently logged restaurant visits, while a dish path advances through repeated observations of the same named dish. A user earns a **Taste Maker** or **Dish Expert** label only after the stated repeat-visit threshold is reached. Progress bars show the condition before it is awarded.

### Interaction Rules

1. An overall 1 to 5 score is recorded for each visit, followed by optional Food, Service, and Atmosphere kudos on the same scale.
2. A full written review and image attachment are optional. Any selected photo remains in the current browser session only in this prototype.
3. Repeat visits are displayed as separate dated entries for the same restaurant, preserving the evolving experience.
4. Progress feedback celebrates documented consistency, not volume alone. The UI explains precisely what counts toward each path.

### Evidence-First Expansion Decisions

- **Hero rule:** Lead every discovery screen with verified presence, local context, or visit provenance before emotional restaurant storytelling.
- **Stamp rule:** The sliced pin-check stamp is the recurring verification motif. It appears on every major verified or action state, rather than relying on saffron color alone.
- **Ledger rule:** Taste Passport is presented as an evidence ledger. Any progress is visibly tied to date-stamped, local, verified visits and repeated observations.

## Profile and Multi-Location Pilot

### Profile Paradigm

The profile is a **personal taste dossier**, not a social popularity page. It brings together the user’s verified visit count, specialty pathways, saved place evidence, and a clear explanation of what is still needed for a Taste Maker title. An empty profile should feel like an open passport, inviting the first documented visit rather than pretending a status has already been earned.

### Real-Place Data Rule

The discovery pilot can use factual restaurant name, category, address, and official source context. It must never seed or paraphrase customer reviews, ratings, popularity rankings, testimonials, or inferred live performance. Any illustrative state such as “route anchor” or “off-night scenario” is visibly labelled as a **prototype interaction scenario**, not a claim about the restaurant.

### Multi-Location Comparison

Place records emphasize the same stable fields across every venue: locality, cuisine, source context, check-in radius, user’s own visit history, and a prototype-state label. This makes the product’s distinctive question clear: “What has changed across my verified experiences here?” rather than “What does the crowd think?”

## Local Discovery Expansion

### Save Before You Go

A save is an intention marker, not a public endorsement. The saved list belongs to the individual’s dossier and should keep the place’s factual context visible. It gives a person a lightweight way to hold a future table in mind before an eligible visit exists.

### Comparison Rule

The only meaningful comparison is a person’s own repeat experience at the same restaurant. The product must never infer or prefill a change. Until a user has entered two verified visits for a place, the comparison surface explains the threshold and shows no trend. After that, it compares the two most recent self-created scores as a dated personal observation.

### Filter Rule

Cuisine filters reduce the active discovery set across the catalogue and map. Filters are factual category navigation, not quality ranking. The selected state uses Saffron Signal and retains a clear reset to all sourced places.

## Taste Maker Discovery Expansion

### Public Profile Rule

The shareable Taste Maker page is a **proof card**, not a popularity feed. It shows only clearly earned titles and transparent in-progress specialties. Before a title is earned, the public preview must say so directly and show the stated path threshold, never simulate social standing or an audience.

### Saved Table Rule

A saved table can hold a private planning note, such as the dish to try or the occasion. The note is a personal prompt for the next visit. It is not a review and is never shown publicly by default. The saved list should have a direct “log this visit” action that preserves the place context.

### Field Brief Rule

Every sourced place has a compact factual Field Brief in its record: address, category, source label, and a single source-supported context line. This separates verified place context from the user’s own future experience, and makes the zero-review state feel useful rather than empty.

### Animation Addendum

Rating selection has a gentle spring and a one-step “stamp” response. Advancing a passport path fills with a short saffron sweep and shows a compact confirmation, never a disruptive full-screen celebration. The visual restraint preserves the field-notes tone while making completion satisfying.

## Signed-In Dashboard

### Welcome Rule

The first protected screen is a **personal field briefing**, not a generic home feed. It greets the signed-in person by their dossier name, confirms the account-bound record they are viewing, and leads with the next documented action rather than a crowded list of metrics.

### Progress Rule

Italian Taste Maker and Pizza Expert are shown together as compact evidence paths. Every count comes from the signed-in user’s own account-scoped entries, paired with a clear next action and the remaining threshold. Empty progress is framed as an invitation to record a first verified visit, never as a missing score.

### Dashboard Composition

The native dashboard uses a dark field-note header, a saffron account stamp, a small ledger of personal record counts, then two offset route cards. The primary action opens factual place discovery, while secondary navigation lets a person inspect the full dossier. This preserves the map-and-notes ethos in a narrow mobile frame.

### Recent Experience Rule

Tasteproof is a live **table-now record** as much as a place archive. The protected dashboard therefore leads with the user’s own newest verified experiences, ordered by recorded time and clearly marked as personal. A recent entry can open the full restaurant record, where factual venue history and the user’s longer sequence of experiences remain separate, durable layers. The product does not generate a social feed, crowd rating, or prefilled activity when the account has no entries.

### Current Versus Historical Composition

The current layer is a short, tactile activity ledger that answers “what did I just experience?” The historical layer is accessed by tapping a recent card or a factual place record and answers “how has this place accumulated meaning over time?” Saffron marks the newest captured moment; deep ink and parchment carry the archival context. This makes recent experience feel alive without erasing prior records.

### Personal Media and Refresh Rule

Pulling down refreshes the signed-in person’s local activity ledger and gives a concise field-note confirmation rather than implying a public feed update. A thumbnail appears only when that person attached a photo to that exact visit. Media remains a personal proof fragment inside the recent card, while the place record continues to hold the distinct archival and factual layers. No stock food imagery, seeded photos, or other users’ activity is introduced to make an empty ledger look active.

## Social Visibility Tiers

### Privacy Rule

Tasteproof defaults to **Private**. A person must opt into either Friends or Public before another person can see activity or follow the profile. The control always says who can see current experiences, and it must never imply that changing the local preview setting enforces social visibility without server authorization.

### Tier Definitions

**Private** means only the account holder can see activity, saved tables, and progress. **Friends** means approved mutual connections can see recent verified activities, while unapproved requests remain invisible. **Public** means anyone can view the profile and follow it, subject to the user’s future per-entry and blocking controls. Expert progress remains transparent proof, rather than a follower-ranking mechanism, at every visibility level.

### Social Composition

The profile presents the visibility choice as a compact stamped field setting, not a promotion control. Friends mode carries a clear “approval required” cue. Public mode carries a “followable by everyone” cue and an explicit reminder that the backend must enforce it. Activity composition remains recent-first, preserving Instagram’s sense of immediacy while Yelp and Foursquare-like place records retain the longer history.

### Authorized Friends Feed

The Friends feed is a separate **shared field ledger**, never a generated popularity stream. It can contain only recent, server-authorized, verified experiences from approved connections who permit the current viewer to see them. The native bootstrap begins with a truthful empty state until the server returns an authorized page. It must not invent friends, follower counts, restaurants, photos, ratings, or reviews to make the social layer look active.

### Shared Activity Treatment

Friends activity leads with the person, the place, and the recent verified moment. Any photo thumbnail is a user-provided proof fragment attached to that exact authorized entry. A pull gesture refreshes the personal ledger from account-scoped local storage and, in the future, refreshes the Friends ledger from an authorization-filtered server cursor. Place history remains a separate, factual archive reached from any activity card.

### Private Follow-Request Rule

Private profiles collect incoming follow requests as an owner-only field queue. A request has a clear lifecycle: **pending**, **approved**, **declined**, **removed**, or **blocked**. Approval gives that specific person the narrowly defined visibility granted by the private profile. Decline reveals no activity. Removing an approved follower revokes future access immediately, while blocking prevents future discovery, requests, and activity delivery in both directions.

### Request Manager Composition

The request manager sits inside the profile’s privacy panel as a calm administrative ledger, not a gamified social inbox. No incoming people or request counts are fabricated in the initial preview. When server data exists, the owner sees one request at a time with clear Approve, Decline, Remove, and Block actions. Each action receives a short factual confirmation and the client waits for the server’s authorization result before changing what can be viewed.

### Follow-Request Notification Rule

The in-app notification center is an account-owned event ledger, not an engagement stream. It records only a new incoming follow request for the profile owner and an approval result for the requester. Every event has an immutable server ID, event time, read state, and destination action. The preview begins empty until a secure server supplies an event, so it never invents requests, approvals, or social momentum.

### Notification Composition

Notifications are presented as compact, time-stamped field slips. An unread dot denotes an unread event, while opening the request manager or the related profile action marks it read only after the server confirms the read receipt. Notification copy makes the privacy result explicit: “follow request received” or “your request was approved.” Device push delivery is optional and must mirror the same server-authorized event record, not create a separate truth source.

### Inline Request-Action Rule

Only an unread or read **incoming follow request** event with a matching pending request can show inline **Accept** and **Deny** controls. Approval moves the relationship to approved and marks the event resolved. Denial removes the pending request without revealing private activity. An event becomes non-actionable the moment the request is approved, denied, cancelled, removed, or blocked elsewhere. The interface must say when a request is no longer available rather than attempting a second decision.

### Action Feedback

Accept and Deny sit inside the event slip as deliberate, compact actions. The native preview shows a resolved confirmation only after its local state transition completes. Production must make the notification read-state update and follow-request transition one idempotent, server-authorized operation so an offline retry, stale screen, or second device cannot accidentally grant visibility twice.

### Connections and Followers Rule

The profile separates **Accepted connections** from **Followers**. Accepted connections are mutual or owner-approved relationships that can be eligible for Friends visibility. Followers are people who follow a Public profile and do not imply mutual access. Both lists belong to the profile owner and are never populated with test people, counts, or social proof in preview mode.

### List Composition

Connection lists appear as compact, owner-facing field ledgers beneath privacy controls. Each future server-authorized row may show a person’s name, handle, relationship state, and a narrowly scoped management action. The empty state explains what will appear and which audience rule applies. Removing a connection or blocking a person must immediately remove them from these lists and re-evaluate their ability to view private profile activity.

## Cuisine and Dish Field Paths

### Path Taxonomy

Tasteproof gives people two complementary ways to develop expertise. **Cuisine paths** record consistency across verified visits in a food tradition, such as Italian, Mexican, Thai, and Nepalese. **Dish field paths** record repeated, named observations of a specific dish type, such as Pizza, Burrito, Pad Thai, and Momo. Each path starts at zero and is owned by the signed-in person, never pre-filled from restaurant data or crowd behavior.

### Source-Listed, Not Popularity-Claimed

Dish routes are eligible only where the sourced pilot context supports the dish on an official menu or restaurant description. A source-listed dish is not labelled “popular,” “best,” or “recommended” unless a future platform policy provides valid, aggregate evidence. The prompt should say “document this dish” rather than “try the popular dish.”

### Progress Rules

Italian, Mexican, Thai, and Nepalese paths advance from distinct verified visits of their respective cuisine. Dish paths advance only when the person names a dish and deliberately marks the matching source-listed route on a verified visit. Cuisine routes use a five-visit threshold, while Pizza, Burrito, Pad Thai, and Momo routes use three named qualifying entries. The server must normalize dish aliases, prevent double credit, and award titles only after validation and moderation.

### Capture and Presentation

At an eligible place, the visit sheet surfaces a small **Field path** selector next to the named-dish field. Choosing a path explains the exact condition that will count. Profile routes remain compact ledgers, showing the field type, current count, threshold, and a factual next action. Saffron represents selected evidence and achieved checkpoints, while no path becomes a ranking or social-status score.

## Personal Planning and Trusted Ranking

### Personal Signals

**Save** is an intention to visit later. **Favorite** is a private, account-bound preference after a person has formed their own opinion. Both remain personal planning signals by default and never alter a restaurant’s public ranking. Places can be sorted by a person’s own saved status, favorite status, or personal visit count, alongside the neutral pilot order.

### Trusted Leaderboards

User and restaurant leaderboards are separate, server-authorized evidence surfaces. User boards may show public, opt-in Taste Maker activity only after the server verifies eligibility. Restaurant boards may show verified activity counts or other explicitly defined metrics, never a composite opinion score disguised as a leaderboard. Before the server responds, both surfaces state that no verified aggregate is available rather than showing sample ranks or scores.

### Top Visitors

Each restaurant record reserves a **Top verified visitors** ledger. It can display only profiles that have chosen Public visibility and opt in to this context. Visitor identity, rank, count, and title require server authorization, moderation, relationship and block filtering, and anti-spam limits. The empty state makes this restriction clear and must never fabricate diners.

### Interaction Principles

Save and Favorite actions respond with a compact state change, not a celebration. Sorting feels like rearranging a personal field notebook. Leaderboards remain visually restrained, with provenance labels and source conditions more prominent than rank. This preserves Tasteproof as an evidence-led journal rather than an engagement-maximizing score board.

## Current-Location Planning Map

### Purpose and Privacy

The map is a **personal planning surface**, not a verification tool and not a social location feed. It centers on foreground location only after the signed-in person asks, and highlights only restaurants they have saved or favorited. Current coordinates are held in memory for map centering in the native preview. They are not written to the saved-place list, public profile, leaderboard, or top-visitor ledger.

### Visual and Interaction Rules

Map markers use saffron for saved places and deep ink with a saffron heart for favorites. If a restaurant is both, the favorite cue wins. A compact ledger beneath the map provides an accessible, distance-sorted list and gives a clear path into the restaurant record. Filter pills allow **Saved**, **Favorites**, and **All planning**. An empty map is useful: it asks the user to build a private future-table list rather than inventing nearby recommendations.

### Boundary Rule

The planning map must never claim that the user is “at” a restaurant. A current-location read is simply a convenience to orient the map and calculate indicative distance. Actual visit verification retains its separate permission, accuracy, server-validation, and moderation requirements.
