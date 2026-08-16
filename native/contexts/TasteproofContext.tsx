import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Experience, NewExperience } from "@/lib/types";
import { useAuth } from "@/contexts/AuthContext";

type TasteproofContextValue = { experiences: Experience[]; savedPlaceIds: string[]; ready: boolean; refresh: () => Promise<void>; addExperience: (entry: NewExperience) => Promise<Experience>; toggleSavedPlace: (placeId: string) => Promise<void> };
const TasteproofContext = createContext<TasteproofContextValue | null>(null);

export function TasteproofProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady } = useAuth();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  const loadAccountData = useCallback(async () => {
    if (!authReady) return;
    if (!user) { setExperiences([]); setSavedPlaceIds([]); return; }
    const prefix = `tasteproof.native.${user.id}`;
    const [experienceJson, savedJson] = await Promise.all([AsyncStorage.getItem(`${prefix}.experiences.v1`), AsyncStorage.getItem(`${prefix}.saved-places.v1`)]);
    setExperiences(experienceJson ? JSON.parse(experienceJson) as Experience[] : []);
    setSavedPlaceIds(savedJson ? JSON.parse(savedJson) as string[] : []);
  }, [authReady, user]);

  useEffect(() => { async function hydrate() { setReady(false); await loadAccountData(); setReady(true); } void hydrate(); }, [loadAccountData]);

  const value = useMemo<TasteproofContextValue>(() => ({
    experiences, savedPlaceIds, ready,
    async refresh() { await loadAccountData(); },
    async addExperience(entry) { if (!user) throw new Error("Sign in before saving a visit."); const created: Experience = { ...entry, id: `local-${Date.now()}-${Math.random().toString(16).slice(2)}`, createdAt: new Date().toISOString() }; const next = [created, ...experiences]; setExperiences(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.experiences.v1`, JSON.stringify(next)); return created; },
    async toggleSavedPlace(placeId) { if (!user) throw new Error("Sign in before saving a place."); const next = savedPlaceIds.includes(placeId) ? savedPlaceIds.filter((id) => id !== placeId) : [...savedPlaceIds, placeId]; setSavedPlaceIds(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.saved-places.v1`, JSON.stringify(next)); }
  }), [experiences, loadAccountData, ready, savedPlaceIds, user]);
  return <TasteproofContext.Provider value={value}>{children}</TasteproofContext.Provider>;
}

export function useTasteproof() { const context = useContext(TasteproofContext); if (!context) throw new Error("useTasteproof must be used inside TasteproofProvider."); return context; }
