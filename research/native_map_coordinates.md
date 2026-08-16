# Native Map Coordinate Record

## Purpose

These coordinates support the native **Saved and Favorites** planning map. They are not visit-verification coordinates and do not represent a user’s live location. The map screen requests foreground location separately and retains it only in memory for current-map centering in the preview.

| Pilot place | Address | Latitude | Longitude | Geocoding result |
| --- | --- | ---: | ---: | --- |
| Base Camp | 2400 Folsom Street | 37.7588022 | -122.4148482 | Named restaurant result |
| Papalote Mexican Grill | 3409 24th Street | 37.7519906 | -122.4210514 | Named restaurant result |
| Lers Ros Thai | 3189 16th Street | 37.7647215 | -122.4237583 | Address result |
| Delfina | 3621 18th Street | 37.7614146 | -122.4243420 | Named restaurant result |
| Beretta Valencia | 1199 Valencia Street | 37.7538662 | -122.4205793 | Address-building result |
| Pizzeria Delfina | 3611 18th Street | 37.7614600 | -122.4241748 | Address result |

## Attribution and Production Boundary

The development lookup used public OpenStreetMap Nominatim geocoding data. Any shipping map must comply with the selected map and geocoding provider’s terms, display required attribution, use a server-side place-geocoding process, and record retrieval timestamps. Restaurant coordinates should remain source data separate from user location history. A current device location must never be sent to leaderboard, top-visitor, or visit-validation services without an explicit, purpose-specific permission and server policy.
