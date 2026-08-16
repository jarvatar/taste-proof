import type { LeaderboardPage, RestaurantLeaderboardEntry, TopVisitor, UserLeaderboardEntry } from "@/lib/types";

/** Preview adapter: ranking and visitor data must come from a server-authorized aggregate, never local inference. */
export const previewRankingsRepository = {
  async listUserLeaderboard(): Promise<LeaderboardPage<UserLeaderboardEntry>> { return { items: [], nextCursor: null, source: "preview-no-server", metric: "verified visits by public, opt-in profiles" }; },
  async listRestaurantLeaderboard(): Promise<LeaderboardPage<RestaurantLeaderboardEntry>> { return { items: [], nextCursor: null, source: "preview-no-server", metric: "verified visits, never rating averages" }; },
  async listTopVisitors(_placeId: string): Promise<LeaderboardPage<TopVisitor>> { return { items: [], nextCursor: null, source: "preview-no-server", metric: "verified visits by public, opt-in profiles" }; }
};
