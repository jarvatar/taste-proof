# Tasteproof Expansion Checklist

- [x] Define playful capture flow for overall score, food, service, atmosphere, full review, and image attachment placeholder.
- [x] Model repeat visits as distinct experience entries for the same place.
- [x] Add earned Taste Maker progression for cuisine and dish specialties using clearly labelled prototype logic.
- [x] Rework the prototype screens and field-note visual system around the new journey.
- [x] Validate desktop and mobile rendering, build output, and review the updated handoff guidance.

# Profile and Multi-Location Pilot Checklist

- [x] Select factual real-place context and a transparent non-review signal model for the pilot map.
- [x] Design a user profile that surfaces verified visit history, Taste Maker progress, and specialties.
- [x] Add multiple location records, filtering, and a clear place-state comparison to the prototype.
- [x] Validate the updated discovery and profile experience, then document data-source and production constraints.

# Location Discoverability Correction

- [x] Add a dedicated Places tab with an obvious sourced-location count and comparable place-state cards.
- [x] Revalidate the updated location experience at desktop and mobile breakpoints.

# Local Discovery Expansion

- [x] Add saved-place controls and a saved list to support intention before a visit.
- [x] Add an honest per-place visit comparison that only activates after user-created repeat visits.
- [x] Add cuisine filtering and place context to the map and catalogue.
- [x] Validate the expanded discovery journey and update the handoff notes.

# Taste Maker Discovery Expansion

- [x] Add a shareable Taste Maker profile presentation with clearly earned and in-progress specialties.
- [x] Add a saved-place planning note and a clear handoff from the saved list into visit capture.
- [x] Add a useful factual place-context layer that does not depend on seeded user opinion.
- [x] Validate the new flow and document public-profile and privacy boundaries.

# Kudos and Place History Correction

- [x] Repair and test each Food, Service, and Atmosphere Kudos selector in visit capture.
- [x] Add a source-linked factual restaurant timeline to each pilot location record.
- [x] Clarify the distinction between factual venue history and personal visit history.
- [x] Validate the corrected review capture and place-record flows.

# Italian Taste Maker Pilot

- [x] Select source-linked Italian restaurant records with factual place context for the Mission pilot.
- [x] Add Italian cuisine filtering and an Italian Taste Maker path with transparent threshold rules.
- [x] Ensure each new location supports separate user-created repeat visits and dish routes.
- [x] Validate the expanded location catalogue and Italian badge progress flow.

# Pizza Expert Pathway

- [x] Define Pizza Expert eligibility from user-created, verified Italian pizza entries.
- [x] Add Pizza Expert progression and in-progress or earned status to the Taste Dossier.
- [x] Add clear pizza-dish capture guidance at the sourced Italian locations.
- [x] Validate the dish-specific route and document the production evaluator requirements.

# Pizza Expert Celebration

- [x] Define the qualifying pizza-entry event and accessible celebration behavior.
- [x] Add animated Pizza Expert progress feedback after a qualifying visit is saved.
- [x] Add a compact celebration popup for progress and title completion.
- [x] Validate the animation flow, reduced-motion behavior, and production handoff notes.

# Expo React Native Bootstrap

- [x] Define a standalone Expo project boundary and shared native domain model for Tasteproof.
- [x] Scaffold Android-ready Expo Router configuration, themes, tabs, and navigation.
- [x] Port the discover, place record, verified visit, Pizza Expert, and profile flows to native screens.
- [x] Add local persistence interfaces, Android permissions, and production service boundaries.
- [x] Document local Android setup and validate the native project structure.

# Native Authentication and Progress Ownership

- [x] Define the account, session, and server-issued expert-progress boundaries.
- [x] Add login, signup, and account-start screens to the Expo app.
- [x] Protect Tasteproof tabs and route progress through the authenticated session.
- [x] Add account and sign-out controls in the profile experience.
- [x] Validate the local session flow and document the production identity-provider integration.

# Personalized Native Dashboard

- [x] Define the welcome, protected-account summary, and expert-progress hierarchy after login.
- [x] Add a personalized dashboard route and redirect successful authentication to it.
- [x] Show live account-scoped Italian Taste Maker and Pizza Expert progress with next actions.
- [x] Validate dashboard routing and document the authenticated dashboard boundary.

# Recent Experience and Historical Record Layer

- [x] Define recent verified experience as the primary dashboard content and place history as the supporting record.
- [x] Add an account-scoped recent activity feed that remains empty until the user creates an entry.
- [x] Add clear navigation from a recent experience into its full historical place record.
- [x] Validate the current-versus-historical hierarchy and document the production feed boundary.

# Native Recent Feed Enrichment

- [x] Define account-scoped refresh behavior and the private thumbnail media boundary.
- [x] Add tactile pull-to-refresh feedback to the personalized dashboard feed.
- [x] Render local visit-photo thumbnails only when the signed-in user attached that photo.
- [x] Validate Android feed behavior and document image-sync requirements for production.

# Native Profile Visibility and Social Model

- [x] Define Private, Friends, and Public visibility rules with Private as the default.
- [x] Add a profile-visibility control and clear audience explanation in the native account experience.
- [x] Add local preview interfaces for follow state and friends-only activity visibility.
- [x] Validate audience messaging and document server-side privacy enforcement, blocks, and follow approvals.

# Server-Authorized Friends Feed

- [x] Define the approved-friend, audience, verification, and block eligibility rules for feed items.
- [x] Add a native Friends feed tab with honest loading and empty states.
- [x] Add the authenticated repository contract for cursor-paginated authorized activity.
- [x] Validate feed navigation and document server-side authorization and moderation requirements.

# Private Profile Follow Requests

- [x] Define pending, approved, declined, removed, and blocked request states for a private profile.
- [x] Add a profile-based incoming request manager with approve and decline controls.
- [x] Add account-scoped local preview persistence and a server follow-request repository contract.
- [x] Validate approval feedback and document production authorization, revocation, and block enforcement.

# Native Follow-Request Notifications

- [x] Define account-owned follow-request and approval notification events with read state.
- [x] Add an in-app notification-center route with unread feedback and direct request management actions.
- [x] Add local preview persistence and a server notification-event repository contract.
- [x] Validate notification navigation and document secure delivery, read receipts, and revocation requirements.

# Inline Notification Actions

- [x] Define which follow-request notifications remain actionable and how stale events resolve.
- [x] Add Accept and Deny controls to actionable incoming follow-request alerts.
- [x] Connect local preview actions to request-state and read-state updates with a server transition contract.
- [x] Validate inline action feedback and document idempotency, revocation, and failure recovery requirements.

# Profile Connections and Followers

- [x] Define accepted-connection and follower list ownership, privacy, and blocking rules.
- [x] Add profile sections for accepted connections and followers with truthful empty states.
- [x] Add account-scoped preview persistence and authenticated repository contracts for social lists.
- [x] Validate profile list states and document server-side query authorization and revocation behavior.

# Cuisine and Dish Expertise Paths

- [x] Define cuisine and dish eligibility using source-supported menu context and verified user-created visits only.
- [x] Research dish context for the Mission pilot without presenting unverified popularity claims.
- [x] Add cuisine and dish path cards with transparent thresholds and zero-progress states.
- [x] Add capture cues that connect a named dish to an eligible expertise path.
- [x] Validate path progression and document server-side normalization, moderation, and title rules.

# Planning and Trusted Ranking Surfaces

- [x] Define personal Save and Favorite actions, server-authorized user and restaurant leaderboards, and public top-visitor eligibility.
- [x] Add account-scoped restaurant save and favorite controls with clear personal state.
- [x] Add non-fabricated leaderboard and top-visitor empty states plus authorized repository contracts.
- [x] Add personal sorting to restaurant discovery without claiming restaurant quality or popularity.
- [x] Validate local planning actions and document aggregation, privacy, and anti-abuse requirements.

# Native Saved and Favorite Map

- [x] Define foreground-location, map display, and saved-or-favorite visibility rules for the signed-in account.
- [x] Add a native map planning screen with current-location permission and Saved, Favorites, and All planning filters.
- [x] Show only account-scoped saved and favorited restaurant markers with accessible list fallback.
- [x] Validate map states and document production map provider, geocoding, and location-retention requirements.

# Food-Photo Highlights Feed

- [x] Define explicit food-highlight selection and personal, Friends, and Public image-visibility rules.
- [x] Add an account-scoped highlight control to eligible photo-attached visits.
- [x] Add a food-photo feed with truthful empty, personal, Friends, and Public states.
- [x] Add authorized image-feed repository contracts and document moderation, signed URLs, and revocation behavior.

# Restaurant Heat Check

- [x] Define a verified recent-review aggregation window, confidence thresholds, and no-signal state for fire and ice treatments.
- [x] Add fire and ice Heat Check display states to restaurant discovery and place record surfaces without seeded restaurant claims.
- [x] Add an authenticated restaurant-signal repository contract and an intentionally empty preview adapter.
- [x] Validate Heat Check visuals and document server-side aggregation, privacy, moderation, and recalculation requirements.

# Fire Now Discovery Controls

- [x] Define active-fire eligibility, no-signal behavior, and stable ordering for discovery controls.
- [x] Add a Fire now filter and Heat Check sort option to native restaurant discovery.
- [x] Preserve existing cuisine and personal planning filters when an active-fire filter is applied.
- [x] Validate empty and authorized signal states, then document the server-authorized filtering boundary.

# Source-Linked Restaurant Menus

- [x] Research official menu sources and capture attributable menu options for every Mission pilot restaurant.
- [x] Define menu-item provenance, retrieval date, and availability boundaries without creating price or popularity claims.
- [x] Add source-linked menu sections to native place records and a dish-selection handoff into visit capture.
- [x] Validate each menu source and document production menu sync, refresh, and availability requirements.

# Searchable Menu Samples

- [x] Define local dish-name and category search behavior within each source-linked official menu sample.
- [x] Add an accessible menu search field, clear action, result count, and no-match state to native place records.
- [x] Preserve menu provenance, source links, and editable dish handoff for filtered results.
- [x] Validate matching and empty states, then document the sample-only search limitation.

# Menu Guidance Signals

- [x] Define account-scoped recent-search retention and server-authorized popular-dish eligibility boundaries.
- [x] Add personal recent-search chips and a truthful empty state for popular dishes within native menu samples.
- [x] Add local recent-search persistence plus a typed popular-dish repository contract and empty preview adapter.
- [x] Validate guidance surfaces and document aggregation, rating, privacy, moderation, and revocation requirements.

# Cocktail Menu Shortcut

- [x] Confirm official cocktail-menu support for each eligible pilot restaurant and retain source evidence.
- [x] Add a compact accessible cocktail icon that appears only where the official menu sample contains cocktail options.
- [x] Add the source-linked cocktail options and shortcut filtering without suggesting current availability elsewhere.
- [x] Validate eligible and ineligible menu states, then document the cocktail shortcut boundary.

# Rounded Native Typography

- [x] Audit native font usage and define Nunito-based font families, weights, and mobile type-scale tokens.
- [x] Load the rounded font family at the app root with a resilient fallback before rendering protected routes.
- [x] Apply display, screen-title, section, body, caption, and badge rules across core native screens and components.
- [x] Reduce unnecessary all-caps UI copy and document the friendly, conversational typography system.
- [x] Validate native font loading, type-checking, and Android bundle export.

# Cocktail Discovery Filter

- [x] Define cocktail eligibility from retained first-party menu sample categories and its interaction with cuisine and Heat Check filters.
- [x] Add a compact accessible Cocktails filter to native restaurant discovery with a truthful no-result state.
- [x] Preserve the cocktail source link and current-menu caveat on every matching place record.
- [x] Validate enabled, combined-filter, and reset states, then document the alcohol-service boundary.

# Browser Prototype Synchronization

- [x] Locate the browser discovery filter state and source-linked restaurant metadata.
- [x] Add a visible Cocktails filter to the browser prototype using only retained source-supported restaurant eligibility.
- [x] Verify the browser preview’s default and Cocktails-filtered states.

# Browser Heat Check Controls

- [x] Define source-authorized Fire and Ice eligibility with an intentionally empty browser preview adapter.
- [x] Add visible Fire now and Ice now controls to browser discovery alongside Cocktails and cuisine filters.
- [x] Add explanatory no-signal states without creating review, rating, popularity, or trend claims.
- [x] Verify browser default and no-signal trend states, then document the server aggregation boundary.

# Developer-Only Heat Check Sandbox

- [x] Define synthetic Fire and Ice visual states that are not attached to any real restaurant, review, rating, or reputation claim.
- [x] Add an explicitly labelled developer-only sandbox control to preview active Fire and Ice filter behavior.
- [x] Keep synthetic signals outside the Mission pilot list, source-linked place records, maps, saved items, and personal histories.
- [x] Verify the sandbox boundary and document the production server endpoint replacement path.

# Social-First Tasteproof Redesign

- [x] Update the design brief for a social dining identity that prioritizes food moments, taste status, and dinner invitations.
- [x] Reframe browser discovery around social sharing and invite-ready plans, while retaining source-linked records as secondary context.
- [x] Reframe native welcome, Friends, and profile surfaces around personal food moments, status, trusted visibility, and invitation drafts.
- [x] Add private invitation-draft interactions without seeding friends, acceptance states, reviews, ratings, or activity.
- [x] Validate browser and Android builds, visual hierarchy, social empty states, and data-provenance boundaries.

# Warm Circle Feed Refresh

- [x] Replace cool purple social surfaces with a coherent warm food palette across browser and native experiences.
- [x] Make Circle the primary feed surface and move sourced-place exploration into a clearly secondary route.
- [x] Restyle browser secondary surfaces so legacy field-journal colors and reservation-like cues do not persist.
- [x] Add clearly labelled, removable structural feed fixtures that contain no people, reviews, ratings, restaurant claims, or social activity.
- [x] Validate browser and Android visual consistency, responsive behavior, and fixture isolation.

# Private Circle Sharing

- [ ] Define eligibility so only an account owner’s user-created dining experience can be shared from a restaurant card.
- [ ] Add browser and native restaurant-card share actions that route to capture when no qualifying experience exists.
- [ ] Persist an account-scoped private share state and render shared own moments in Circle without recipients or engagement claims.
- [ ] Validate share, unshare, capture-first, and privacy-boundary behavior, then document the production feed authorization contract.

# Conversational Circle Copy

- [x] Replace system-facing feed empty states with warm, socially natural language.
- [x] Rework private-draft and sharing prompts so the interface feels like a social app, not a reservation workflow.
- [x] Keep technical privacy and authorization rules out of primary feed copy while retaining them in settings and handoff documentation.
- [x] Verify browser and native Circle copy at desktop and mobile sizes.

# Circle Post Composer

- [x] Define post eligibility so only user-created dining experiences and user-selected media may enter the local Circle feed.
- [x] Add warm browser and native composer sheets with private-by-default audience language and editable personal caption text.
- [x] Persist account-scoped Circle posts and render them as own-moment cards without likes, comments, recipients, or engagement counts.
- [x] Validate compose, discard, post, and privacy behavior, then document authenticated publishing and moderation requirements.

# Circle Composer Preview Controls

- [x] Define a user-selected image preview that remains separate from user-created experience media until production upload approval.
- [x] Add browser and native audience-preview selectors for Private, Friends, and Public with an explicit non-publishing prototype notice.
- [x] Persist preview choice only as local composer state while storing all preview posts owner-private.
- [x] Validate image, removal, audience, and publish preview states, then document production upload and visibility enforcement requirements.
