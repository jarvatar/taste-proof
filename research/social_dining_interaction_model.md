# Social dining interaction model

## Primary surface

The home surface is a person’s **Dinner Circle**, not a restaurant search or reservation form. It contains an account-owned identity strip, a current food-moment card, an invitation draft card, and a small route into sourced place discovery. A personal food moment can be a real photo-attached visit or an intentional empty prompt. The design never inserts stock food, another diner, or crowd response.

## Private dinner draft

The browser and native app may let the account owner select one sourced place and create a private **Dinner Draft**. A draft records only account-local intent: chosen place, optional note, and an optional date label. It has no recipients in this prototype. The UI must say that friends can be invited only after a server-authorized connection and invitation service exists. A draft is neither a table reservation nor an accepted social event.

## Social visibility states

| Surface | Preview behavior | Production requirement |
| --- | --- | --- |
| Food moments | Show the owner’s own photo-attached visit or an empty prompt | Server checks entry audience, relationship, moderation, and media authorization |
| Dinner circle | Show an empty trusted-circle state, never test people or follower counts | Server returns approved relationships and block-filtered identities |
| Dinner draft | Store locally for the signed-in preview account only | Server creates owner-scoped draft, validates invitation recipients, and emits recipient-visible events only after authorization |
| Taste Aura | Display self-earned path progress, never a popularity metric | Server issues and revokes expertise evidence from verified visits |

## Browser composition

The desktop site begins with a social profile band and a centered moment stream. Discovery remains reachable through a compact location rail. The existing map becomes a secondary visual context rather than the product’s dominant first impression. The primary actions read **Share a food moment** and **Start a dinner draft**.

## Native composition

The welcome dashboard begins with a rounded profile strip, a personal moment frame, a Dinner Draft card, and a concise Taste Aura. The Friends tab becomes **Dinner Circle** and retains a truthful empty state. The profile leads with identity, visibility, earned paths, and plans rather than management tables.
