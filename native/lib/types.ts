export type CuisinePath = "Nepalese" | "Mexican" | "Thai" | "Italian";
export type KudoKey = "food" | "service" | "atmosphere";
export type PlaceTimelineEntry = { stamp: string; label: string; detail: string };
export type Place = { id: string; name: string; cuisine: string; cuisinePath: CuisinePath; address: string; district: string; sourceName: string; sourceUrl: string; fieldBrief: string; scenario: string; timeline: PlaceTimelineEntry[] };
export type VisitVerification = "location-captured" | "pending-server-validation";
export type Experience = { id: string; placeId: string; placeName: string; cuisinePath: CuisinePath; createdAt: string; overall: number; kudos: Record<KudoKey, number>; dish: string; review?: string; photoUri?: string; isPizzaDish: boolean; verification: VisitVerification };
export type NewExperience = Omit<Experience, "id" | "createdAt">;
export type Celebration = { count: number; earned: boolean };
