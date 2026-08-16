import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";
import type { Experience, NewExperience } from "@/lib/types";
import { useAuth } from "@/contexts/AuthContext";

type TasteproofContextValue = { experiences: Experience[]; savedPlaceIds: string[]; ready: boolean; addExperience: (entry: NewExperience) => Promise<Experience>; toggleSavedPlace: (placeId: string) => Promise<void> };
const TasteproofContext = createContext<TasteproofContextValue | null>(null);

export function TasteproofProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady } = useAuth();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => { async function hydrate() { if (!authReady) return; if (!user) { setExperiences([]); setSavedPlaceIds([]); setReady(true); return; } setReady(false); const prefix = `tasteproof.native.${user.id}`; const [experienceJson, savedJson] = await Promise.all([AsyncStorage.getItem(`${prefix}.experiences.v1`), AsyncStorage.getItem(`${prefix}.saved-places.v1`)]); setExperiences(experienceJson ? JSON.parse(experienceJson) as Experience[] : []); setSavedPlaceIds(savedJson ? JSON.parse(savedJson) as string[] : []); setReady(true); } void hydrate(); }, [authReady, user]);
  const value = useMemo<TasteproofContextValue>(() => ({
    experiences, savedPlaceIds, ready,
    async addExperience(entry) { if (!user) throw new Error("Sign in before saving a visit."); const created: Experience = { ...entry, id: `local-${Date.now()}-${Math.random().toString(16).slice(2)}`, createdAt: new Date().toISOString() }; const next = [created, ...experiences]; setExperiences(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.experiences.v1`, JSON.stringify(next)); return created; },
    async toggleSavedPlace(placeId) { if (!user) throw new Error("Sign in before saving a place."); const next = savedPlaceIds.includes(placeId) ? savedPlaceIds.filter((id) => id !== placeId) : [...savedPlaceIds, placeId]; setSavedPlaceIds(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.saved-places.v1`, JSON.stringify(next)); }
  }), [experiences, savedPlaceIds, ready, user]);
  return <TasteproofContext.Provider value={value}>{children}</TasteproofContext.Provider>;
}

export function useTasteproof() { const context = useContext(TasteproofContext); if (!context) throw new Error("useTasteproof must be used inside TasteproofProvider."); return context; }
