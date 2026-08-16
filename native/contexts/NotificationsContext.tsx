import * as SecureStore from "expo-secure-store";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useFollowRequests } from "@/contexts/FollowRequestsContext";
import type { InAppNotification, NotificationActionOutcome } from "@/lib/types";
import { previewNotificationRepository } from "@/services/notifications";

const NOTIFICATION_KEY_PREFIX = "tasteproof.native.notifications.v1";
type NotificationsValue = { ready: boolean; notifications: InAppNotification[]; unreadCount: number; refresh: () => Promise<void>; markRead: (notificationId: string) => Promise<void>; markAllRead: () => Promise<void>; resolveFollowRequest: (notificationId: string, requestId: string, decision: "approved" | "declined") => Promise<NotificationActionOutcome> };
const NotificationsContext = createContext<NotificationsValue | null>(null);
function notificationKey(userId: string) { return `${NOTIFICATION_KEY_PREFIX}.${userId}`; }

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady } = useAuth(); const { requests, updateRequest } = useFollowRequests(); const [notifications, setNotifications] = useState<InAppNotification[]>([]); const [ready, setReady] = useState(false);
  const persist = useCallback(async (next: InAppNotification[]) => { if (!user) throw new Error("Sign in before changing notifications."); setNotifications(next); await SecureStore.setItemAsync(notificationKey(user.id), JSON.stringify(next)); }, [user]);
  const load = useCallback(async () => { if (!authReady) return; if (!user) { setNotifications([]); return; } const raw = await SecureStore.getItemAsync(notificationKey(user.id)); setNotifications(raw ? JSON.parse(raw) as InAppNotification[] : []); }, [authReady, user]);
  useEffect(() => { async function hydrate() { setReady(false); await load(); setReady(true); } void hydrate(); }, [load]);
  const value = useMemo<NotificationsValue>(() => ({
    ready, notifications, unreadCount: notifications.filter((item) => !item.readAt).length,
    async refresh() { await previewNotificationRepository.listInAppNotifications(); await load(); },
    async markRead(notificationId) { const timestamp = new Date().toISOString(); await persist(notifications.map((item) => item.id === notificationId && !item.readAt ? { ...item, readAt: timestamp } : item)); },
    async markAllRead() { const timestamp = new Date().toISOString(); await persist(notifications.map((item) => item.readAt ? item : { ...item, readAt: timestamp })); },
    async resolveFollowRequest(notificationId, requestId, decision) { const request = requests.find((item) => item.id === requestId); const timestamp = new Date().toISOString(); const outcome: NotificationActionOutcome = request?.status === "pending" ? decision : "stale"; if (outcome !== "stale") await updateRequest(requestId, decision); await persist(notifications.map((item) => item.id === notificationId ? { ...item, readAt: item.readAt ?? timestamp, actionedAt: timestamp, actionOutcome: outcome } : item)); return outcome; }
  }), [load, notifications, persist, ready, requests, updateRequest]);
  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}
export function useNotifications() { const context = useContext(NotificationsContext); if (!context) throw new Error("useNotifications must be used inside NotificationsProvider."); return context; }
