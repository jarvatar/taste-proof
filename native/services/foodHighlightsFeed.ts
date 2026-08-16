import type { AuthorizedFoodHighlightPage } from "@/lib/types";

/** Preview adapter stays intentionally empty until an authenticated, moderation-aware media feed is connected. */
export const previewFoodHighlightsRepository = {
  async listAuthorizedFoodHighlights(): Promise<AuthorizedFoodHighlightPage> {
    return { items: [], nextCursor: null, source: "preview-no-server" };
  }
};
