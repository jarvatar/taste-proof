# Tasteproof Expo React Native Bootstrap

This folder is a **standalone Expo Router application** intended to bootstrap the mobile Tasteproof product for Android. It does not replace the browser prototype in the parent directory. The native app preserves the core flows: sourced place records, separate personal visit pages, overall and Kudos capture, pizza-specific expertise progress, and a compact achievement celebration.

## Run it locally

Install Node 20 or later and Android Studio with an Android emulator. From this folder, run:

```bash
pnpm install
npx expo install expo-location expo-image-picker expo-haptics expo-secure-store
pnpm android
```

`pnpm start` opens Expo DevTools. The app targets Android through `com.tasteproof.mobile` in `app.json`. Replace that package name before Play Store work because application identifiers are permanent once published.

## Structure

| Path | Role |
| --- | --- |
| `app/(tabs)/` | Discover, Places, Friends, My Visits, and Profile tabs |
| `app/(auth)/` | Login and signup screens for the protected mobile journey |
| `app/welcome.tsx` | Personalized post-login field briefing with current expert routes and account-scoped recent activity |
| `app/place/[id].tsx` | Source-linked place record and personal-history boundary |
| `app/visit/new.tsx` | Location capture, scoring, Kudos, photo selection, and source-listed dish-path capture guidance |
| `contexts/AuthContext.tsx` | Encrypted local preview session and the identity-provider integration boundary |
| `app/(tabs)/profile.tsx` | Account profile, expert paths, and the local Private, Friends, and Public audience selector |
| `components/FollowRequestManager.tsx` | Owner-only incoming request queue with preview approval, decline, remove, and block controls |
| `components/ProfileConnections.tsx` | Owner-facing accepted-connections and followers ledger with truthful empty states |
| `app/(tabs)/friends.tsx` | Friends activity ledger with truthful loading and no-server empty states |
| `app/notifications.tsx` | In-app notification center for account-owned follow request and approval events |
| `app/leaderboards.tsx` | User and restaurant ranking surfaces backed only by server-authorized aggregates |
| `app/map.tsx` | Current-location planning map for the signed-in account’s saved and favorited restaurants |
| `contexts/TasteproofContext.tsx` | Local AsyncStorage state for visits and saved places |
| `data/places.ts` | Factual source-linked Mission pilot records, with no reviews or ratings |
| `data/mapCoordinates.ts` | Development marker coordinates for the source-linked Mission pilot |
| `data/expertise.ts` | Transparent cuisine and source-listed dish path definitions, thresholds, and capture eligibility |
| `components/ExpertisePathLedger.tsx` | Account-scoped cuisine and dish route progress display in the Taste Dossier |
| `components/TopVisitors.tsx` | Place-level visitor ledger with a truthful no-server state |
| `data/expertise.ts` | Transparent cuisine and source-listed dish path definitions, thresholds, and capture eligibility |
| `components/ExpertisePathLedger.tsx` | Account-scoped cuisine and dish route progress display in the Taste Dossier |
| `services/location.ts` | Foreground location capture only. It does not claim server validation. |
| `services/repository.ts` | Boundary for a future authenticated backend implementation |
| `services/friendsFeed.ts` | Intentional empty preview adapter for server-authorized friend activity |
| `contexts/FollowRequestsContext.tsx` | Account-scoped encrypted local preview state for incoming follow requests |
| `contexts/ConnectionsContext.tsx` | Account-scoped encrypted local preview state for follower-list refresh boundaries |
| `services/connections.ts` | Intentional no-identity preview adapter for authorized connection and follower lists |
| `services/notifications.ts` | Intentional no-event preview adapter for server-issued follow notifications |
| `services/rankings.ts` | Intentional no-ranking preview adapter for user, restaurant, and top-visitor aggregates |
| `services/location.ts` | Foreground-only location helper used separately by map centering and visit capture |
| `contexts/NotificationsContext.tsx` | Account-scoped encrypted local read-state cache for in-app notifications |

## Account flow and production boundary

The first launch is gated by a login or signup screen. This bootstrap creates an **encrypted local preview session** so the routes, account-scoped local storage, profile identity, and sign-out action can be tested without a backend. The app never saves the entered password. However, this is not production authentication and must not be presented as a secure real-user sign-in system.

In production, replace the preview boundary in `contexts/AuthContext.tsx` with a server-backed OIDC or passwordless identity provider, use PKCE for any browser-based handoff, and exchange credentials only with the provider or your trusted API. The server must map every experience to a verified `account_id`, derive every title after visit validation and moderation, and return authoritative progress to the device. No client-side count can secure an expert title.

The dashboard is intentionally **recent-experience first**. Its short activity ledger contains only the signed-in person’s newest verified experiences, never seeded content or a public rating feed. Each entry opens the sourced place record, where factual venue history and the user’s longer personal visit sequence remain separate. Production should retrieve the account’s recent experiences through a paginated authenticated endpoint and fetch place history independently.

Pulling down on the personal ledger reloads the signed-in account’s local persisted entries. If that person attached a photo to a visit, the ledger displays that exact local photo as a thumbnail. No stock imagery, seeded photos, or other account’s media appears in the personal feed. Production needs compressed upload, private object-storage paths, signed retrieval URLs, image moderation, deletion handling, and a server-issued media visibility decision before any thumbnail is shared.

## Profile visibility and following model

The native profile defaults to **Private**. Private keeps activity, saved tables, and expert paths owner-only. Friends is intended for approved mutual connections, who can see recent verified activities after the relationship is accepted. Public is intended to make a profile discoverable and followable by everyone. The present selector is an encrypted, account-scoped preview preference, not a server-enforced social audience.

For production, visibility must be evaluated on every profile, activity, and follow query at the API layer. Store directed follow requests separately from accepted friend relationships, provide approval and removal controls, implement blocks before social discovery, and never return a private activity before the server evaluates the viewer relationship. Follow counts, public activity, friend identities, and requests are deliberately not simulated in the bootstrap.

For a **Private** profile, an incoming request moves through `pending`, `approved`, `declined`, `removed`, or `blocked`. Approval must be committed transactionally by the server before the requester can read a private profile or activity. Decline returns no content. Removing a follower revokes subsequent access immediately. Blocking prevents discovery, follow requests, and activity delivery in both directions. The app’s request manager is an account-scoped encrypted preview queue and begins empty, so it never invents people asking to follow a tester.

Production should expose owner-authorized operations to list pending requests, approve or decline a request, remove an approved connection, and block a profile. The API must derive the owner from the token, verify that each request targets that owner, make status transitions idempotent, write an audit event, invalidate relevant authorized-feed cursors, and re-evaluate every subsequent profile or activity query after an approval, removal, or block.

## Accepted connections and followers

The profile contains separate owner-facing ledgers for **Accepted connections** and **Followers**. Accepted connections represent approved relationships eligible for Friends visibility. Followers represent server-authorized accounts following a Public profile and do not imply reciprocal private access. Both preview lists begin empty and are never filled with test people, counts, or social proof.

In production, list endpoints must derive the profile owner from the access token, enforce the profile’s current audience, filter blocks and removed relationships, and return only the permitted relationship records. A removal or block must immediately revoke the applicable list membership, invalidate relevant feed cursors, and re-check the person’s ability to view profile activity. The client must not infer a follower from a pending request or a notification.

## In-app follow notifications

The notification center accepts two server-issued event kinds: a new incoming follow request for the private-profile owner, and an approval confirmation for the requester. Each event belongs to exactly one account and includes an immutable event ID, actor reference, server event time, optional request reference, and server-owned read state. The local preview cache starts empty and never creates social notifications itself.

In production, the authenticated notification endpoint must return only the current account’s events, ordered by stable server time and paginated by cursor. Read receipts must be idempotent and must not expose the event payload to another account. If a relationship is declined, removed, or blocked before delivery, the server must suppress or revise any actionable notification that would expose private relationship details. Optional device push notifications should carry only an event pointer, then fetch the same authorized in-app event after the app opens.

An incoming follow-request event with a matching pending request exposes **Accept** and **Deny** directly inside the notification. The native preview moves the matching local request to approved or declined, marks the event read, and records a resolved state. If the request was handled on another device or revoked before the action, the event becomes non-actionable and explains that it is stale. Production must resolve the notification and request in one idempotent, authorized transaction, then re-evaluate the requester’s profile and activity access before returning the result.

## Server-authorized Friends feed

The Friends tab is a dedicated activity ledger, not a client-composed social feed. Its preview adapter intentionally returns an empty page until an authenticated backend is connected. The production contract accepts a cursor and limit, then returns only server-authorized activities plus the next cursor. The server must derive the viewer from the access token, filter for accepted relationships, apply the actor’s audience setting at the experience level, exclude blocks in either direction, require an eligible verification and moderation state, and order the remaining entries by a stable server timestamp. The client never supplies an actor identity, visibility override, or follow relationship to broaden what it can read.

Every Friends feed photo must be delivered only when the associated experience and media object are authorized for that viewer. Keep report, hide, block, unfollow, relationship-revocation, age-appropriate content handling, and cursor invalidation behavior on the server before enabling a real social feed.

## Food-photo highlights feed

The **Food photo feed** is a separate, image-first surface opened from My visits. A photo enters the signed-in person’s local **Mine** view only when they attached it to a visit and expressly selected **Highlight this food photo**. There are no stock dishes, placeholder images, seeded posts, or inferred highlights. The selected local photo, its place name, and an optional user-entered dish name are the only information shown in this account-scoped preview.

The capture flow records the profile’s current audience as a requested maximum audience for the highlight. This local preference does not publish anything. The Friends and Public views intentionally remain empty until a server exists, and they do not compose a feed from device state, nearby accounts, or the profile selector. A person can remove a highlight through the future authenticated mutation without deleting the underlying visit.

In production, the API must derive the viewer from the access token, authorize the viewer against the highlight owner’s current profile and per-experience audience, require a verified and moderated experience, and separately evaluate the media object’s moderation and deletion state. It should return a stable cursor-paginated page of short-lived, viewer-authorized image URLs only. It must never trust a client-supplied actor, relationship, visibility override, or image URL. Unhighlighting, deleting the image or experience, reducing audience, removing a connection, blocking either party, or a moderation decision must revoke delivery and invalidate relevant cursors promptly.

## Social-first dining home

The protected native welcome screen now leads with the signed-in person’s **Dinner Circle**, a personal food-moment frame, a **Taste Aura** identity summary, and a private **Dinner Draft**. A food moment is either the account owner’s attached visit photo or an intentional empty prompt to capture one. The design does not use stock food images, generated diners, follower counts, likes, restaurant ratings, or fabricated social activity.

A Dinner Draft stores only owner-scoped intent in AsyncStorage: one sourced place, an optional private note, and its local creation time. It is not a reservation, a booking request, an invitation, or an accepted event. The companion Dinner Circle tab remains empty until a server can authorize connections and media. Any production invitation service must derive the owner from the access token, validate every recipient relationship and block state, create idempotent invitation and RSVP transitions, emit only authorized recipient events, and revoke visibility on withdrawal, moderation, audience change, or block.

## Circle post composer

The native Circle composer opens from Dinner Circle or a restaurant-card share handoff. It lists only the signed-in account’s already-created dining experiences, never a nearby person’s visit, a seeded food moment, a restaurant-produced post, or a generated image. The person selects one eligible experience, writes an optional short caption, and saves a private local Circle post. A post can be removed from Circle without deleting the source experience.

Circle posts live in account-scoped AsyncStorage and render only to the owner in the preview. They have no comments, likes, audience expansion, recipients, engagement counters, or public delivery. Production must derive the owner from the access token, verify that the experience and selected media belong to that owner, validate the requested audience against current account and per-experience visibility rules, moderate the caption and media, create a stable post record, and issue viewer-authorized feed objects and short-lived media URLs. Removing a post, deleting the source experience, changing audience, a moderation decision, or a block must revoke delivery promptly.

The Circle composer now has two **preview-only** controls. A person can choose a library photo to inspect its presentation before posting, and can tap Private, Friends, or Public to inspect the audience treatment. Neither choice changes the stored preview post. The chosen photo is not uploaded, attached, or retained by the composer, and every local post continues to be stored as owner-private. Production must stage the selected media in owner-scoped object storage, scan and moderate it, bind it to the authenticated post only after approval, and enforce the audience server-side for every feed and media request.

## Warm Circle feed and layout fixtures

The social-native palette uses cream, tomato, saffron, peach, terracotta, espresso, and warm cocoa tones. It intentionally avoids the former cool purple social treatment. The Dinner Circle tab is the feed surface, while sourced-place exploration and personal Taste Aura remain secondary actions.

The empty Dinner Circle contains removable **Layout fixtures for testing only**. The moment, dinner, and taste cards test composition and warm hierarchy. They do not represent people, restaurants, reviews, ratings, invitations, attendees, or social activity and have no identifiers or persistence. Keep fixtures outside every authenticated feed, relationship, invitation, map, profile, and analytics query. Remove or feature-gate them before production.

## Restaurant Heat Check

Restaurant discovery and factual place records now reserve a **Heat Check** for two server-issued visual treatments. A fire treatment signals a qualifying recent positive-review pattern, while an ice treatment signals a qualifying recent negative-review pattern. Neither is a permanent restaurant rating, popularity measure, nor user-authored claim. When no current server-issued signal exists, the card retains its factual place context and the place record clearly says that Heat Check is unavailable. The preview adapter always returns no signals, so it does not claim that any Mission pilot restaurant is hot, cold, improving, or declining.

Production must calculate Heat Check exclusively on the server from a configured rolling review window and only after excluding unverified, duplicate, withdrawn, moderated, blocked, or otherwise ineligible experiences. The server should require a documented minimum confidence threshold, use a defined comparison method for recent change or recent level, and issue only an expiring directional label plus its calculation and window timestamps. It should not expose reviewer identities, raw review texts, hidden counts, or a client-selected outcome. Recalculate and revoke signals whenever an eligible experience is added, altered, moderated, removed, disputed, or reclassified, and apply rate limits, abuse review, appeal handling, and audit records before making the treatment public.

Restaurant discovery adds a **Fire now** filter and a **Fire first** ordering option. The filter intersects with the selected cuisine, so a person can narrow to Italian places with a currently active fire signal, for example. It does not erase the user’s private Save, Favorite, or personal-visit ordering options. Fire first moves only currently active fire signals ahead of the existing source order; it does not promote ice signals or turn a missing signal into a negative result. Signals whose server expiration time has passed are excluded before any card, filter, or ordering control uses them.

If the server has not supplied a current signal, selecting Fire now produces a clear empty state rather than a fabricated restaurant claim. The filter and sort controls are consequently safe to ship in the preview, but their useful results depend on an authenticated server endpoint returning current eligible signals for the requested places.

## Source-linked restaurant menus

Each Mission pilot place record includes an **Official menu sample** drawn from a first-party restaurant page, official menu PDF, or first-party location page. Every sample has a visible source link and retrieval date. The catalog includes only a short set of attributable dishes or, where item-level data is not exposed by the official page, explicitly supported menu groups. It does not display prices, promise availability, make dietary or allergen claims, or represent a complete live menu.

Selecting **Log this dish** carries the chosen label into the signed-in person’s visit form as an editable personal note. It does not create a visit, verify a dish, or convert the person’s entry into official menu data. The capture screen states that the official sample may have changed and leaves the user free to correct the dish text to match their real meal.

For production, retain canonical menu records with the venue identifier, item label, optional category, official source URL, retrieval timestamp, source version or hash, last verified date, and visibility state. Refresh through a server-owned process, keep a provenance audit trail, hide stale or failed-source results, and require review before material changes become public. Treat user-entered dish notes, uploaded photos, and reviews as separate user-generated records at all times.

Each Official menu sample includes an in-section search field. It performs a local, case-insensitive and accent-insensitive substring match against the displayed dish label and category only. The field supplies a result count, an accessible clear action, and an explicit no-match state. It does not query an external ordering service, search hidden menu data, infer substitutions, correct misspellings, or expand the dated sample into a complete current menu.

## Menu guidance signals

The menu sample separates two guidance paths. **Your recent searches** is an account-scoped preview history of only the signed-in person’s submitted menu queries. It is persisted locally, deduplicates the same restaurant query, retains a bounded history, and appears only in that person’s view of the same place. It is neither a popularity ranking nor a social signal.

**Popular dishes** remains server-authorized. The preview adapter returns an honest empty state and never creates highly rated dishes, crowdsourced rankings, review counts, or other-user search activity. In production, the endpoint must derive the viewer from the token, return only current unexpired dish records that map to approved official menu items, and calculate eligibility from verified, moderated, deduplicated reviews under a documented window and minimum-confidence policy. The response should carry a canonical menu-item identifier, display label, timestamps, and expiration, not reviewer identities, free-text reviews, or client-selected scores. It must recalculate and revoke a dish when its menu mapping, review eligibility, moderation, privacy, or aggregation status changes.

## Rounded native typography

The native bootstrap loads **Nunito** at the root before presenting protected routes. It uses a friendly rounded hierarchy: 30px extra-bold display titles, 24px bold screen titles, 20px bold section titles, 16px body copy at 23px leading, 14px captions at 20px leading, and 12px semibold badges. Display and heading text use restrained negative tracking, while regular text keeps a comfortable reading rhythm. The font tokens are centralized in `constants/theme.ts`, and core discovery, menu, place-record, visit-capture, and welcome surfaces consume them.

Ordinary UI language stays in sentence case and uses direct, encouraging phrasing. All-caps is reserved only for genuinely short badge-like cues. The app returns no UI until the bundled font assets have loaded, preventing a visible font swap. The system-rounded fallback token remains available for any platform or future failure boundary.

## Cocktail menu shortcut

When a dated official menu sample includes an explicit **Cocktails** category, a compact wine-glass shortcut appears beside the menu heading. Selecting it applies the existing visible-sample filter to cocktail labels; selecting it again restores the full sample. The shortcut is rendered only for the source-supported Delfina and Beretta Valencia samples. It does not imply a current bar service, recommendation, price, availability, or age eligibility, and it remains absent for the other pilot restaurants until a first-party menu source supports that category.

Restaurant discovery also includes a **Cocktails** filter. It derives its eligible place IDs from the same retained first-party menu samples and explicit Cocktail categories, so the current pilot returns Delfina and Beretta Valencia only. The control combines by intersection with the cuisine and Fire now filters, while preserving the selected personal sort. If there are no matches, the empty state explains that the source sample does not establish an explicit Cocktail category in the current selection and directs the person to confirm current drinks with the restaurant. Clearing Cocktails removes only that filter.

A captured location is stored only as a local interaction condition and all saved entries are labelled as pending server validation. A production app must send a signed capture payload to a server, validate the location against a permitted place dataset, upload photos directly to object storage, moderate review content, and have the server issue all Taste Maker and Pizza Expert progress events. Add account recovery, verified email or passkey enrollment, token refresh and revocation, rate limits, deletion/export controls, and cross-device sync before inviting external testers.

## Cuisine and dish field paths

The profile now presents two evidence-led route families. Cuisine paths for Italian, Mexican, Thai, and Nepalese require five verified personal visits in their respective cuisine. Source-listed dish paths for Pizza, Burrito, Pad Thai, and Momo require three verified personal visits with a named dish and the matching dish marker. The current marker choices come from sourced restaurant context, including [Pizzeria Delfina’s Mission page](https://www.pizzeriadelfina.com/location/mission-district/), [Papalote’s official site](https://papalote-sf.com/), [Lers Ros’s official site](https://lersros.com/), and [Base Camp’s official menu](https://basecampsf.com/menu/).

“Source-listed” means that a named dish appears in official restaurant context. It does **not** mean that Tasteproof calls it popular, recommended, best, or most ordered. No path, count, rating, review, or title is seeded. The signed-in person advances a path only by creating a verified visit, naming the dish, and deliberately selecting the matching route.

Production should store a canonical `dish_path_id` alongside the unmodified dish text, normalize approved aliases server-side, reject duplicate credit for the same experience, and award a title only after location validation and content moderation. Keep the restaurant source and retrieval date separate from personal visit data so changing a menu does not rewrite someone’s historical record.

## Planning controls and trusted ranking

Save and Favorite are separate private, account-scoped planning actions. Save represents an intention to visit later, while Favorite represents a personal preference. The Places ledger can sort by pilot order, saved places, favorites, or the signed-in person’s visit count. None of these private actions affect any other account, a restaurant’s position, or a public board.

The Trusted Boards screen has distinct user and restaurant surfaces. It begins empty because it needs a server-issued aggregation. A production user leaderboard can include only Public, opt-in profiles and a declared metric such as verified-visit count. A restaurant board needs its own declared aggregate such as verified-visit count. Neither board may convert ratings, reviews, favorites, saves, or implied popularity into a hidden composite score.

Restaurant records reserve a **Top verified visitors** area. It can show only Public, opt-in profiles that the server has authorized for the specific place context. Before an approved aggregate arrives, the screen explains why no visitor identity or rank is shown. The app never derives top visitors from the device’s local history.

Production aggregation requires fixed metric definitions, stable ranking windows, unique verified experience rules, moderation and anti-fraud filters, public-profile consent, block filtering, and auditability. The server should prevent duplicate credit for the same visit, avoid exposing private location or activity details, and reissue affected rankings after account removal, block, moderation, or consent changes.

## Current-location planning map

The map route is a private planning aid. It uses `react-native-maps` and asks for foreground location only when the signed-in user selects **Center on my location**. The current coordinate is held in memory to orient the map and calculate indicative distance. It is not persisted as a saved-place property, published to a profile, sent to any leaderboard, or treated as restaurant visit verification.

Map markers are limited to the account’s saved and favorited places. Saffron marks a Favorite, forest marks a saved place, and a map ledger provides an accessible list fallback with the same private markers. If no personal planning places exist, the map presents a useful private empty state instead of recommendations or fabricated nearby results. The six development coordinates, attribution, and place-geocoding caveats are recorded in [`research/native_map_coordinates.md`](../research/native_map_coordinates.md).

For production, select a map provider and comply with its Android API-key, attribution, quota, and caching requirements. Geocode restaurants server-side from the canonical place dataset, retain a source and retrieval timestamp, and request only foreground location for planning. Keep map-centering permission, actual visit verification, and any future location-history retention as separately explained, purpose-specific consent flows.

## Cuisine and dish field paths

The profile now presents two evidence-led route families. Cuisine paths for Italian, Mexican, Thai, and Nepalese require five verified personal visits in their respective cuisine. Source-listed dish paths for Pizza, Burrito, Pad Thai, and Momo require three verified personal visits with a named dish and the matching dish marker. The current marker choices come from sourced restaurant context, including [Pizzeria Delfina’s Mission page](https://www.pizzeriadelfina.com/location/mission-district/), [Papalote’s official site](https://papalote-sf.com/), [Lers Ros’s official site](https://lersros.com/), and [Base Camp’s official menu](https://basecampsf.com/menu/).

“Source-listed” means that a named dish appears in official restaurant context. It does **not** mean that Tasteproof calls it popular, recommended, best, or most ordered. No path, count, rating, review, or title is seeded. The signed-in person advances a path only by creating a verified visit, naming the dish, and deliberately selecting the matching route.

Production should store a canonical `dish_path_id` alongside the unmodified dish text, normalize approved aliases server-side, reject duplicate credit for the same experience, and award a title only after location validation and content moderation. Keep the restaurant source and retrieval date separate from personal visit data so changing a menu does not rewrite someone’s historical record.

No experiences, reviews, ratings, or titles are seeded in the native app. The included restaurant data is factual place context with official source links. Each tester creates their own local visit records.

## Android validation checklist

| Check | Expected outcome |
| --- | --- |
| First launch | Discover lists the six source-linked Mission records |
| Foreground location request | Android presents a foreground permission request when the user taps Capture |
| Image selection | Android presents media permission only after Add a photo is tapped |
| Pizza visit | A named, marked Italian pizza entry advances the local Pizza Expert meter and opens a compact popup |
| Standard visit | A non-pizza entry saves to My Visits without triggering Pizza Expert feedback |
| Restart | Saved local visits and tables return from AsyncStorage |
| Signed out launch | The route gate sends the user to Login before protected tabs render |
| Signup | A valid preview account opens the protected dossier and scopes local entries to its local account ID |
| Sign out | The encrypted preview session clears and protected routes return to Login |
| Post-login | Login and signup route to the personalized field briefing before the tab navigator |
| Recent activity | The dashboard stays empty until the signed-in account creates visits, then shows only its newest personal entries |
| Privacy default | A new local account begins in Private and shows owner-only guidance |
| Audience setting | Private, Friends, and Public selections persist per preview account and explain their intended audience |
| Follow requests | The owner-only request manager begins empty in preview, retains per-account state, and explains approval, decline, removal, and block behavior |
| Personal ledger refresh | Pulling down reloads the signed-in account’s local activity and only shows that account’s attached photo thumbnails |
| Friends feed | The preview shows a no-server empty state and never invents friends, follows, activity, ratings, reviews, or media |
| Follow notifications | The notification center begins empty in preview, displays only server-issued request or approval events, and keeps unread state account-scoped |
| Inline request action | Only a matching pending follow-request event can show Accept or Deny; resolved or stale events receive clear non-actionable feedback |
| Connections and followers | Both profile ledgers remain empty until the authenticated server returns authorized relationship records; accepted connections and public followers are never conflated |
| Cuisine and dish paths | Cuisine routes begin at 0/5; source-listed Pizza, Burrito, Pad Thai, and Momo routes begin at 0/3 and require a named marked dish on a verified personal visit |
| Planning and rankings | Save, Favorite, and personal sort are account-scoped; leaderboards and top visitors begin empty until server-authorized aggregates are available |
| Planning map | A signed-in user can center the map with foreground permission and see only saved or favorited private markers plus an accessible planning ledger |

## Bootstrap validation completed

The scaffold has passed `pnpm check` and an Expo Android bundle export in an isolated dependency installation. The included `pnpm-lock.yaml` records the validated dependency graph. No APK was produced, and no Android emulator, physical device, real identity-provider flow, or live backend service has been exercised in this environment.

## Handoff recommendation

Create a new mobile repository from this folder before implementation work begins. Add a backend before Play internal testing or any real user pilot so visit validation, account controls, data deletion, moderation, and permission disclosures are ready from the first external test.
