import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";
import type { Experience, NewExperience } from "@/lib/types";

const EXPERIENCES_KEY = "tasteproof.native.experiences.v1";
const SAVED_PLACES_KEY = "tasteproof.native.saved-places.v1";
type TasteproofContextValue = { experiences: Experience[]; savedPlaceIds: string[]; ready: boolean; addExperience: (entry: NewExperience) => Promise<Experience>; toggleSavedPlace: (placeId: string) => Promise<void> };
const TasteproofContext = createContext<TasteproofContextValue | null>(null);

export function TasteproofProvider({ children }: { children: ReactNode }) {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => { async function hydrate() { const [experienceJson, savedJson] = await Promise.all([AsyncStorage.getItem(EXPERIENCES_KEY), AsyncStorage.getItem(SAVED_PLACES_KEY)]); if (experienceJson) setExperiences(JSON.parse(experienceJson) as Experience[]); if (savedJson) setSavedPlaceIds(JSON.parse(savedJson) as string[]); setReady(true); } void hydrate(); }, []);
  const value = useMemo<TasteproofContextValue>(() => ({
    experiences, savedPlaceIds, ready,
    async addExperience(entry) { const created: Experience = { ...entry, id: `local-${Date.now()}-${Math.random().toString(16).slice(2)}`, createdAt: new Date().toISOString() }; const next = [created, ...experiences]; setExperiences(next); await AsyncStorage.setItem(EXPERIENCES_KEY, JSON.stringify(next)); return created; },
    async toggleSavedPlace(placeId) { const next = savedPlaceIds.includes(placeId) ? savedPlaceIds.filter((id) => id !== placeId) : [...savedPlaceIds, placeId]; setSavedPlaceIds(next); await AsyncStorage.setItem(SAVED_PLACES_KEY, JSON.stringify(next)); }
  }), [experiences, savedPlaceIds, ready]);
  return <TasteproofContext.Provider value={value}>{children}</TasteproofContext.Provider>;
}

export function useTasteproof() { const context = useContext(TasteproofContext); if (!context) throw new Error("useTasteproof must be used inside TasteproofProvider."); return context; }
