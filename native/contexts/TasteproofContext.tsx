import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CirclePost, DinnerDraft, Experience, HighlightAudience, MenuSearchRecord, NewExperience } from "@/lib/types";
import { useAuth } from "@/contexts/AuthContext";

type TasteproofContextValue = { experiences: Experience[]; savedPlaceIds: string[]; favoritePlaceIds: string[]; menuSearches: MenuSearchRecord[]; dinnerDraft: DinnerDraft | null; circlePosts: CirclePost[]; ready: boolean; refresh: () => Promise<void>; addExperience: (entry: NewExperience) => Promise<Experience>; createCirclePost: (input: { experienceId: string; caption?: string }) => Promise<void>; removeCirclePost: (postId: string) => Promise<void>; recordMenuSearch: (input: { placeId: string; query: string }) => Promise<void>; setFoodHighlight: (input: { experienceId: string; highlighted: boolean; audience: HighlightAudience }) => Promise<void>; setDinnerDraft: (input: { placeId: string; note?: string }) => Promise<void>; clearDinnerDraft: () => Promise<void>; toggleSavedPlace: (placeId: string) => Promise<void>; toggleFavoritePlace: (placeId: string) => Promise<void> };
const TasteproofContext = createContext<TasteproofContextValue | null>(null);

export function TasteproofProvider({ children }: { children: ReactNode }) {
  const { user, ready: authReady } = useAuth();
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([]);
  const [favoritePlaceIds, setFavoritePlaceIds] = useState<string[]>([]);
  const [menuSearches, setMenuSearches] = useState<MenuSearchRecord[]>([]);
  const [dinnerDraft, setDinnerDraftState] = useState<DinnerDraft | null>(null);
  const [circlePosts, setCirclePosts] = useState<CirclePost[]>([]);
  const [ready, setReady] = useState(false);

  const loadAccountData = useCallback(async () => {
    if (!authReady) return;
    if (!user) { setExperiences([]); setSavedPlaceIds([]); setFavoritePlaceIds([]); setMenuSearches([]); setDinnerDraftState(null); setCirclePosts([]); return; }
    const prefix = `tasteproof.native.${user.id}`;
    const [experienceJson, savedJson, favoriteJson, menuSearchJson, dinnerDraftJson, circlePostsJson] = await Promise.all([AsyncStorage.getItem(`${prefix}.experiences.v1`), AsyncStorage.getItem(`${prefix}.saved-places.v1`), AsyncStorage.getItem(`${prefix}.favorite-places.v1`), AsyncStorage.getItem(`${prefix}.menu-searches.v1`), AsyncStorage.getItem(`${prefix}.dinner-draft.v1`), AsyncStorage.getItem(`${prefix}.circle-posts.v1`)]);
    setExperiences(experienceJson ? JSON.parse(experienceJson) as Experience[] : []);
    setSavedPlaceIds(savedJson ? JSON.parse(savedJson) as string[] : []);
    setFavoritePlaceIds(favoriteJson ? JSON.parse(favoriteJson) as string[] : []);
    setMenuSearches(menuSearchJson ? JSON.parse(menuSearchJson) as MenuSearchRecord[] : []);
    setDinnerDraftState(dinnerDraftJson ? JSON.parse(dinnerDraftJson) as DinnerDraft : null);
    setCirclePosts(circlePostsJson ? JSON.parse(circlePostsJson) as CirclePost[] : []);
  }, [authReady, user]);

  useEffect(() => { async function hydrate() { setReady(false); await loadAccountData(); setReady(true); } void hydrate(); }, [loadAccountData]);

  const value = useMemo<TasteproofContextValue>(() => ({
    experiences, savedPlaceIds, favoritePlaceIds, menuSearches, dinnerDraft, circlePosts, ready,
    async refresh() { await loadAccountData(); },
    async addExperience(entry) { if (!user) throw new Error("Sign in before saving a visit."); const created: Experience = { ...entry, id: `local-${Date.now()}-${Math.random().toString(16).slice(2)}`, createdAt: new Date().toISOString() }; const next = [created, ...experiences]; setExperiences(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.experiences.v1`, JSON.stringify(next)); return created; },
    async createCirclePost({ experienceId, caption }) { if (!user) throw new Error("Sign in before sharing a moment."); if (!experiences.some((experience) => experience.id === experienceId)) throw new Error("Choose one of your own dining moments."); const next = [{ id: `circle-post-${Date.now()}-${Math.random().toString(16).slice(2)}`, experienceId, caption: caption?.trim() || undefined, audience: "private" as const, createdAt: new Date().toISOString() }, ...circlePosts.filter((post) => post.experienceId !== experienceId)]; setCirclePosts(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.circle-posts.v1`, JSON.stringify(next)); },
    async removeCirclePost(postId) { if (!user) return; const next = circlePosts.filter((post) => post.id !== postId); setCirclePosts(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.circle-posts.v1`, JSON.stringify(next)); },
    async recordMenuSearch({ placeId, query }) { if (!user) throw new Error("Sign in before saving a menu search."); const cleaned = query.trim().replace(/\s+/g, " "); if (!cleaned) return; const normalized = cleaned.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase(); const next = [{ id: `menu-search-${Date.now()}-${Math.random().toString(16).slice(2)}`, placeId, query: cleaned, searchedAt: new Date().toISOString() }, ...menuSearches.filter((item) => !(item.placeId === placeId && item.query.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase() === normalized))].slice(0, 30); setMenuSearches(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.menu-searches.v1`, JSON.stringify(next)); },
    async setFoodHighlight({ experienceId, highlighted, audience }) { if (!user) throw new Error("Sign in before changing a photo highlight."); const next = experiences.map((experience) => experience.id === experienceId ? { ...experience, isFoodHighlight: highlighted, foodHighlightAudience: highlighted ? audience : undefined } : experience); setExperiences(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.experiences.v1`, JSON.stringify(next)); },
    async setDinnerDraft({ placeId, note }) { if (!user) throw new Error("Sign in before starting a dinner draft."); const next = { placeId, note: note?.trim() || undefined, createdAt: new Date().toISOString() }; setDinnerDraftState(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.dinner-draft.v1`, JSON.stringify(next)); },
    async clearDinnerDraft() { if (!user) return; setDinnerDraftState(null); await AsyncStorage.removeItem(`tasteproof.native.${user.id}.dinner-draft.v1`); },
    async toggleSavedPlace(placeId) { if (!user) throw new Error("Sign in before saving a place."); const next = savedPlaceIds.includes(placeId) ? savedPlaceIds.filter((id) => id !== placeId) : [...savedPlaceIds, placeId]; setSavedPlaceIds(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.saved-places.v1`, JSON.stringify(next)); }
    , async toggleFavoritePlace(placeId) { if (!user) throw new Error("Sign in before favoriting a place."); const next = favoritePlaceIds.includes(placeId) ? favoritePlaceIds.filter((id) => id !== placeId) : [...favoritePlaceIds, placeId]; setFavoritePlaceIds(next); await AsyncStorage.setItem(`tasteproof.native.${user.id}.favorite-places.v1`, JSON.stringify(next)); }
  }), [circlePosts, dinnerDraft, experiences, favoritePlaceIds, loadAccountData, menuSearches, ready, savedPlaceIds, user]);
  return <TasteproofContext.Provider value={value}>{children}</TasteproofContext.Provider>;
}

export function useTasteproof() { const context = useContext(TasteproofContext); if (!context) throw new Error("useTasteproof must be used inside TasteproofProvider."); return context; }
