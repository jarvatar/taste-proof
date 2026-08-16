import type { Experience, NewExperience } from "@/lib/types";

/** Production boundary for the authenticated API that validates locations and expertise eligibility. */
export interface TasteproofRepository {
  createExperience(input: NewExperience): Promise<Experience>;
  listExperiences(): Promise<Experience[]>;
  setSavedPlace(placeId: string, saved: boolean): Promise<void>;
}
