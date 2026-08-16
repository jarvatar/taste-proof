import { useState } from "react";
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { ScreenContainer } from "@/components/ScreenContainer";
import { PlaceCard } from "@/components/PlaceCard";
import { cuisinePaths, places } from "@/data/places";
import { useTasteproof } from "@/contexts/TasteproofContext";
import { colors, typography } from "@/constants/theme";

export default function PlacesScreen() {
  const [filter, setFilter] = useState<(typeof cuisinePaths)[number]>("All"); const { savedPlaceIds } = useTasteproof(); const filtered = filter === "All" ? places : places.filter((place) => place.cuisinePath === filter);
  return <ScreenContainer><FlatList data={filtered} keyExtractor={(place) => place.id} contentContainerStyle={styles.list} ListHeaderComponent={<><View style={styles.hero}><Text style={styles.eyebrow}>Mission location pilot</Text><Text style={styles.title}>Six sourced places.</Text><Text style={styles.subtitle}>Open a factual place record, then make the story your own after a real visit.</Text><Text style={styles.count}>{String(filtered.length).padStart(2, "0")} matching records</Text></View><ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{cuisinePaths.map((path) => <Pressable key={path} onPress={() => setFilter(path)} style={({ pressed }) => [styles.filter, filter === path && styles.filterActive, pressed && styles.filterPressed]}><Text style={[styles.filterText, filter === path && styles.filterTextActive]}>{path}</Text></Pressable>)}</ScrollView></>} renderItem={({ item }) => <PlaceCard place={item} saved={savedPlaceIds.includes(item.id)} onPress={() => router.push(`/place/${item.id}`)} />} /></ScreenContainer>;
}
const styles = StyleSheet.create({ list: { padding: 20, paddingBottom: 30 }, hero: { paddingTop: 12, paddingBottom: 22 }, eyebrow: { color: colors.saffronDeep, fontSize: 11, fontWeight: "800", letterSpacing: 1, textTransform: "uppercase" }, title: { marginTop: 9, color: colors.ink, fontFamily: typography.display, fontSize: 43, lineHeight: 45 }, subtitle: { marginTop: 10, color: colors.inkSoft, fontSize: 14, lineHeight: 21 }, count: { alignSelf: "flex-start", marginTop: 16, padding: 8, color: colors.forest, backgroundColor: colors.mint, fontWeight: "800", fontSize: 12 }, filters: { gap: 8, paddingBottom: 20 }, filter: { paddingVertical: 8, paddingHorizontal: 12, borderColor: colors.line, borderWidth: 1, borderRadius: 16, backgroundColor: colors.paperBright }, filterActive: { borderColor: colors.saffron, backgroundColor: colors.saffron }, filterPressed: { opacity: 0.75 }, filterText: { color: colors.forest, fontSize: 11, fontWeight: "800" }, filterTextActive: { color: colors.white } });
