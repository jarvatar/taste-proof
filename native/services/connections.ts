import type { ProfileConnectionPage } from "@/lib/types";

/** Preview adapter intentionally returns no social identities until an authenticated server authorizes profile connection data. */
export const previewConnectionsRepository = {
  async listAcceptedConnections(): Promise<ProfileConnectionPage> { return { items: [], nextCursor: null, source: "preview-no-server" }; },
  async listProfileFollowers(): Promise<ProfileConnectionPage> { return { items: [], nextCursor: null, source: "preview-no-server" }; }
};
