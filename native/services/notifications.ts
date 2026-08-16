import type { InAppNotificationPage } from "@/lib/types";

/** Intentional no-event adapter for the local preview. The server is the sole source for social notifications. */
export const previewNotificationRepository = {
  async listInAppNotifications(): Promise<InAppNotificationPage> {
    return { items: [], nextCursor: null, source: "preview-no-server" };
  }
};
