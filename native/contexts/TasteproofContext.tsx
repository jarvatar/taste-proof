import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Experience, HighlightAudience, NewExperience } from "@/lib/types";
import { useAuth } from "@/contexts/AuthContext";

type TasteproofContextValue = { experiences: Experience[]; savedPlaceIds: string[]; favoritePlaceIds: string[]; ready: boolean; refresh: () => Promise<void>; addExperience: (entry: NewExperience) => Promise<Experience>; setFoodHighlight: (input: { experienceId: string; highlighted: boolean; audience: HighlightAudience }) => Promise<void>; toggleSavedPlace: (placeId: string) => Promise<void>; toggleFavoritePlace: (placeId: string) => Promise<void> };
const TasteproofContext = createContext<TasteproofContextValue | null>(null);

export function TasteproofProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady } = useAuth();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([]);
  const [favoritePlaceIds, setFavoritePlaceIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  const loadAccountData = useCallback(async () => {
    if (!authReady) return;
    if (!user) { setExperiences([]); setSavedPlaceIds([]); setFavoritePlaceIds([]); return; }
    const prefix = `tasteproof.native.${user.id}`;
    const [experienceJson, savedJson, favoriteJson] = await Promise.all([AsyncStorage.getItem(`${prefix}.experiences.v1`), AsyncStorage.getItem(`${prefix}.saved-places.v1`), AsyncStorage.getItem(`${prefix}.favorite-places.v1`)]);
    setExperiences(experienceJson ? JSON.parse(experienceJson) as Experience[] : []);
    setSavedPlaceIds(savedJson ? JSON.parse(savedJson) as string[] : []);
    setFavoritePlaceIds(favoriteJson ? JSON.parse(favoriteJson) as string[] : []);
  }, [authReady, user]);

  useEffect(() => { async function hydrate() { setReady(false); await loadAccountData(); setReady(true); } void hydrate(); }, [loadAccountData]);

  const value = useMemo<TasteproofContextValue>(() => ({
    experiences, savedPlaceIds, favoritePlaceIds, ready,
    async refresh() { await loadAccountData(); },
    async addExperience(entry) { if (!user) throw new Error("Sign in before saving a visit."); const created: Experience = { ...entry, id: `local-${Date.now()}-${Math.random().toString(16).slice(2)}`, createdAt: new Date().toISOString() }; const next = [created, ...experiences]; setExperiences(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.experiences.v1`, JSON.stringify(next)); return created; },
    async setFoodHighlight({ experienceId, highlighted, audience }) { if (!user) throw new Error("Sign in before changing a photo highlight."); const next = experiences.map((experience) => experience.id === experienceId ? { ...experience, isFoodHighlight: highlighted, foodHighlightAudience: highlighted ? audience : undefined } : experience); setExperiences(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.experiences.v1`, JSON.stringify(next)); },
    async toggleSavedPlace(placeId) { if (!user) throw new Error("Sign in before saving a place."); const next = savedPlaceIds.includes(placeId) ? savedPlaceIds.filter((id) => id !== placeId) : [...savedPlaceIds, placeId]; setSavedPlaceIds(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.saved-places.v1`, JSON.stringify(next)); }
    , async toggleFavoritePlace(placeId) { if (!user) throw new Error("Sign in before favoriting a place."); const next = favoritePlaceIds.includes(placeId) ? favoritePlaceIds.filter((id) => id !== placeId) : [...favoritePlaceIds, placeId]; setFavoritePlaceIds(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.favorite-places.v1`, JSON.stringify(next)); }
  }), [experiences, favoritePlaceIds, loadAccountData, ready, savedPlaceIds, user]);
  return <TasteproofContext.Provider value={value}>{children}</TasteproofContext.Provider>;
}

export function useTasteproof() { const context = useContext(TasteproofContext); if (!context) throw new Error("useTasteproof must be used inside TasteproofProvider."); return context; }
