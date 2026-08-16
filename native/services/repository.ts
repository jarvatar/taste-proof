import type { AuthorizedFriendActivityPage, Experience, FollowRequest, NewExperience } from "@/lib/types";

/** Production boundary for the authenticated API that validates locations, expertise eligibility, and social-feed authorization. */
export interface TasteproofRepository {
  createExperience(input: NewExperience): Promise<Experience>;
  listExperiences(): Promise<Experience[]>;
  setSavedPlace(placeId: string, saved: boolean): Promise<void>;
  listAuthorizedFriendActivity(input: { cursor?: string; limit?: number }): Promise<AuthorizedFriendActivityPage>;
  listIncomingFollowRequests(input: { cursor?: string; limit?: number }): Promise<{ items: FollowRequest[]; nextCursor: string | null }>;
  approveFollowRequest(requestId: string): Promise<FollowRequest>;
  declineFollowRequest(requestId: string): Promise<void>;
  removeFollower(profileId: string): Promise<void>;
  blockProfile(profileId: string): Promise<void>;
}
