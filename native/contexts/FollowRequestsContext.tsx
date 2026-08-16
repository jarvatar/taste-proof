import * as SecureStore from "expo-secure-store";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import type { FollowRequest, FollowRequestStatus } from "@/lib/types";

const FOLLOW_REQUEST_KEY_PREFIX = "tasteproof.native.follow-requests.v1";
type FollowRequestsValue = { ready: boolean; requests: FollowRequest[]; pendingRequests: FollowRequest[]; approvedConnections: FollowRequest[]; updateRequest: (requestId: string, status: Extract<FollowRequestStatus, "approved" | "declined" | "removed" | "blocked">) => Promise<void> };
const FollowRequestsContext = createContext<FollowRequestsValue | null>(null);
function requestKey(userId: string) { return `${FOLLOW_REQUEST_KEY_PREFIX}.${userId}`; }

export function FollowRequestsProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady } = useAuth();
  const [requests, setRequests] = useState<FollowRequest[]>([]); const [ready, setReady] = useState(false);
  const hydrate = useCallback(async () => { if (!authReady) return; if (!user) { setRequests([]); return; } const raw = await SecureStore.getItemAsync(requestKey(user.id)); setRequests(raw ? JSON.parse(raw) as FollowRequest[] : []); }, [authReady, user]);
  useEffect(() => { async function load() { setReady(false); await hydrate(); setReady(true); } void load(); }, [hydrate]);
  const value = useMemo<FollowRequestsValue>(() => ({
    ready, requests,
    pendingRequests: requests.filter((request) => request.status === "pending"),
    approvedConnections: requests.filter((request) => request.status === "approved"),
    async updateRequest(requestId, status) { if (!user) throw new Error("Sign in before managing a follow request."); const next = requests.map((request) => request.id === requestId ? { ...request, status } : request); setRequests(next); await SecureStore.setItemAsync(requestKey(user.id), JSON.stringify(next)); }
  }), [ready, requests, user]);
  return <FollowRequestsContext.Provider value={value}>{children}</FollowRequestsContext.Provider>;
}

export function useFollowRequests() { const context = useContext(FollowRequestsContext); if (!context) throw new Error("useFollowRequests must be used inside FollowRequestsProvider."); return context; }
