import type { AuthorizedFoodHighlightPage, AuthorizedFriendActivityPage, AuthorizedPopularDishPage, Experience, FollowRequest, HighlightAudience, InAppNotification, InAppNotificationPage, LeaderboardPage, NewExperience, ProfileConnectionPage, RestaurantHeatCheckPage, RestaurantLeaderboardEntry, TopVisitor, UserLeaderboardEntry } from "@/lib/types";

/** Production boundary for the authenticated API that validates locations, expertise eligibility, social feeds, and account-owned notification events. */
export interface TasteproofRepository {
  createExperience(input: NewExperience): Promise<Experience>;
  listExperiences(): Promise<Experience[]>;
  setExperienceFoodHighlight(input: { experienceId: string; highlighted: boolean; requestedAudience?: HighlightAudience }): Promise<Experience>;
  setSavedPlace(placeId: string, saved: boolean): Promise<void>;
  setFavoritePlace(placeId: string, favorite: boolean): Promise<void>;
  listAuthorizedFriendActivity(input: { cursor?: string; limit?: number }): Promise<AuthorizedFriendActivityPage>;
  listAuthorizedFoodHighlights(input: { scope: "friends" | "public"; cursor?: string; limit?: number }): Promise<AuthorizedFoodHighlightPage>;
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
  listUserLeaderboard(input: { cursor?: string; limit?: number; metric: "verified-visits" }): Promise<LeaderboardPage<UserLeaderboardEntry>>;
  listRestaurantLeaderboard(input: { cursor?: string; limit?: number; metric: "verified-visits" }): Promise<LeaderboardPage<RestaurantLeaderboardEntry>>;
  listRestaurantHeatChecks(input: { placeIds?: string[] }): Promise<RestaurantHeatCheckPage>;
  listAuthorizedPopularDishes(placeId: string, input: { limit?: number }): Promise<AuthorizedPopularDishPage>;
  listTopVisitors(placeId: string, input: { cursor?: string; limit?: number }): Promise<LeaderboardPage<TopVisitor>>;
}
