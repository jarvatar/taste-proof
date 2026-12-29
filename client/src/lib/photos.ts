import type { Place } from "./live";

// Free-licensed dish photos from Wikimedia Commons, bundled so they load offline and inside the preview.
const files = import.meta.glob("../assets/photos/*.jpg", { eager: true, import: "default" }) as Record<string, string>;

export const photoUrl = (place: Place) => (place.photo ? files[`../assets/photos/${place.photo.file}.jpg`] : undefined);
