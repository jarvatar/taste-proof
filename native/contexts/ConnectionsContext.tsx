import * as SecureStore from "expo-secure-store";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import type { ProfileConnection } from "@/lib/types";
import { previewConnectionsRepository } from "@/services/connections";

const CONNECTIONS_KEY_PREFIX = "tasteproof.native.connections.v1";
type ConnectionsValue = { ready: boolean; followers: ProfileConnection[]; refresh: () => Promise<void> };
const ConnectionsContext = createContext<ConnectionsValue | null>(null);
function connectionsKey(userId: string) { return `${CONNECTIONS_KEY_PREFIX}.${userId}`; }

export function ConnectionsProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady } = useAuth(); const [followers, setFollowers] = useState<ProfileConnection[]>([]); const [ready, setReady] = useState(false);
  const load = useCallback(async () => { if (!authReady) return; if (!user) { setFollowers([]); return; } const raw = await SecureStore.getItemAsync(connectionsKey(user.id)); setFollowers(raw ? JSON.parse(raw) as ProfileConnection[] : []); }, [authReady, user]);
  useEffect(() => { async function hydrate() { setReady(false); await load(); setReady(true); } void hydrate(); }, [load]);
  const value = useMemo<ConnectionsValue>(() => ({ ready, followers, async refresh() { await previewConnectionsRepository.listAcceptedConnections(); await previewConnectionsRepository.listProfileFollowers(); await load(); } }), [followers, load, ready]);
  return <ConnectionsContext.Provider value={value}>{children}</ConnectionsContext.Provider>;
}
export function useConnections() { const context = useContext(ConnectionsContext); if (!context) throw new Error("useConnections must be used inside ConnectionsProvider."); return context; }
