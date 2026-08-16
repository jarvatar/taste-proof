import * as SecureStore from "expo-secure-store";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import type { InAppNotification } from "@/lib/types";
import { previewNotificationRepository } from "@/services/notifications";

const NOTIFICATION_KEY_PREFIX = "tasteproof.native.notifications.v1";
type NotificationsValue = { ready: boolean; notifications: InAppNotification[]; unreadCount: number; refresh: () => Promise<void>; markRead: (notificationId: string) => Promise<void>; markAllRead: () => Promise<void> };
const NotificationsContext = createContext<NotificationsValue | null>(null);
function notificationKey(userId: string) { return `${NOTIFICATION_KEY_PREFIX}.${userId}`; }

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady } = useAuth(); const [notifications, setNotifications] = useState<InAppNotification[]>([]); const [ready, setReady] = useState(false);
  const load = useCallback(async () => { if (!authReady) return; if (!user) { setNotifications([]); return; } const raw = await SecureStore.getItemAsync(notificationKey(user.id)); setNotifications(raw ? JSON.parse(raw) as InAppNotification[] : []); }, [authReady, user]);
  useEffect(() => { async function hydrate() { setReady(false); await load(); setReady(true); } void hydrate(); }, [load]);
  const value = useMemo<NotificationsValue>(() => ({
    ready, notifications, unreadCount: notifications.filter((item) => !item.readAt).length,
    async refresh() { await previewNotificationRepository.listInAppNotifications(); await load(); },
    async markRead(notificationId) { if (!user) throw new Error("Sign in before reading notifications."); const next = notifications.map((item) => item.id === notificationId && !item.readAt ? { ...item, readAt: new Date().toISOString() } : item); setNotifications(next); await SecureStore.setItemAsync(notificationKey(user.id), JSON.stringify(next)); },
    async markAllRead() { if (!user) throw new Error("Sign in before reading notifications."); const timestamp = new Date().toISOString(); const next = notifications.map((item) => item.readAt ? item : { ...item, readAt: timestamp }); setNotifications(next); await SecureStore.setItemAsync(notificationKey(user.id), JSON.stringify(next)); }
  }), [load, notifications, ready, user]);
  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

export function useNotifications() { const context = useContext(NotificationsContext); if (!context) throw new Error("useNotifications must be used inside NotificationsProvider."); return context; }
