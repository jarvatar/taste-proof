import type { AreaId, Area, Friend, Pattern, Place } from "@/lib/live";
import type { CheckIn, Comment, Historical, MealRating, Observation, RightNow } from "@/lib/pulse";

export type Post = { id: string; placeId: string; minutesAgo: number; author: Friend | null; audience: CheckIn["audience"]; rating?: MealRating; sample: boolean };

/** Everything the screens read and the actions they can take. */
export type Ctx = {
  area: AreaId; areaInfo: Area; areaPlaces: Place[]; showSample: boolean;
  live: Record<string, RightNow>; history: Record<string, Historical>; patterns: Record<string, Pattern | null>;
  saved: string[]; spotIds: string[]; usingSampleSpots: boolean; slipped: string[];
  checkIns: CheckIn[]; observations: Observation[]; ratings: MealRating[]; likes: string[]; comments: Comment[];
  posts: Post[]; friendsHere: Record<string, Friend[]>;
  openPlace: (id: string) => void; toggleSave: (id: string) => void;
  startCheckIn: (placeId?: string) => void; startReport: (placeId: string, checkInId?: string) => void; startRating: (placeId: string, checkInId?: string) => void;
  confirmObservation: (placeId: string, from: Observation | "sample") => void;
  toggleLike: (postId: string) => void; addComment: (postId: string, text: string) => void;
  setShowSample: (value: boolean) => void; openArea: () => void;
};
