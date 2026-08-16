import type { AuthorizedFriendActivityPage, Experience, FollowRequest, InAppNotification, InAppNotificationPage, NewExperience, ProfileConnectionPage } from "@/lib/types";

/** Production boundary for the authenticated API that validates locations, expertise eligibility, social feeds, and account-owned notification events. */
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
  listAcceptedConnections(input: { cursor?: string; limit?: number }): Promise<ProfileConnectionPage>;
  listProfileFollowers(input: { cursor?: string; limit?: number }): Promise<ProfileConnectionPage>;
  listInAppNotifications(input: { cursor?: string; limit?: number }): Promise<InAppNotificationPage>;
  markNotificationRead(notificationId: string): Promise<void>;
  resolveFollowRequestFromNotification(input: { notificationId: string; requestId: string; decision: "approved" | "declined" }): Promise<{ notification: InAppNotification; request: FollowRequest }>;
}
