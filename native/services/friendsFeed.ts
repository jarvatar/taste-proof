import type { AuthorizedFriendActivityPage } from "@/lib/types";

/**
 * Intentional empty adapter for the mobile preview. Replace with an authenticated API client only
 * after the server validates the viewer, accepted follow relationship, entry visibility, blocks,
 * verification status, and moderation state for every returned item.
 */
export const previewFriendsFeedRepository = {
  async listAuthorizedFriendActivity(): Promise<AuthorizedFriendActivityPage> {
    return { items: [], nextCursor: null, source: "preview-no-server" };
  }
};
