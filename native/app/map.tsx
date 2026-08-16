import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo, useRef, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import MapView, { Marker, type Region } from "react-native-maps";
import { ScreenContainer } from "@/components/ScreenContainer";
import { colors, typography } from "@/constants/theme";
import { missionPlanningRegion, planningMapCoordinates } from "@/data/mapCoordinates";
import { places } from "@/data/places";
import { useTasteproof } from "@/contexts/TasteproofContext";
import { distanceKilometers } from "@/lib/geo";
import { getForegroundLocation } from "@/services/location";
import type { Coordinate, Place } from "@/lib/types";

type MapFilter = "all" | "saved" | "favorites";
const filterLabels: Record<MapFilter, string> = { all: "All planning", saved: "Saved", favorites: "Favorites" };

export default function PlanningMapScreen() {
  const mapRef = useRef<MapView>(null);
  const [filter, setFilter] = useState<MapFilter>("all");
  const [currentLocation, setCurrentLocation] = useState<Coordinate | null>(null);
  const [locationMessage, setLocationMessage] = useState("Center on your foreground location when you are ready.");
  const [locating, setLocating] = useState(false);
  const { savedPlaceIds, favoritePlaceIds } = useTasteproof();

  const planned = useMemo(() => {
    const ids = places.filter((place) => {
      const saved = savedPlaceIds.includes(place.id);
      const favorite = favoritePlaceIds.includes(place.id);
      if (filter === "saved") return saved;
      if (filter === "favorites") return favorite;
      return saved || favorite;
    });
    return ids.sort((a, b) => {
      if (!currentLocation) return a.name.localeCompare(b.name);
      return distanceKilometers(currentLocation, planningMapCoordinates[a.id]) - distanceKilometers(currentLocation, planningMapCoordinates[b.id]);
    });
  }, [currentLocation, favoritePlaceIds, filter, savedPlaceIds]);

  async function centerOnMe() {
    setLocating(true);
    setLocationMessage("Requesting foreground location for map centering…");
    try {
      const location = await getForegroundLocation();
      const coordinate = { latitude: location.latitude, longitude: location.longitude };
      setCurrentLocation(coordinate);
      const region: Region = { ...coordinate, latitudeDelta: 0.016, longitudeDelta: 0.016 };
      mapRef.current?.animateToRegion(region, 450);
      setLocationMessage("Map centered on your current foreground location. This is not a visit check.");
    } catch (error) {
      setLocationMessage(error instanceof Error ? error.message : "We could not read your location for map centering.");
    } finally {
      setLocating(false);
    }
  }

  function markerColor(place: Place) {
    return favoritePlaceIds.includes(place.id) ? colors.saffron : colors.forest;
  }

  return <ScreenContainer><FlatList data={planned} keyExtractor={(place) => place.id} contentContainerStyle={styles.list} ListHeaderComponent={<><View style={styles.header}><Pressable onPress={() => router.back()} style={styles.back}><Ionicons name="arrow-back" size={19} color={colors.forest} /></Pressable><View style={styles.headerCopy}><Text style={styles.eyebrow}>Personal planning map</Text><Text style={styles.title}>Keep future tables in view.</Text></View></View><Text style={styles.subtitle}>Only your saved and favorited restaurants appear here. Current location simply centers the map.</Text><View style={styles.mapShell}><MapView ref={mapRef} style={styles.map} initialRegion={missionPlanningRegion} showsUserLocation={Boolean(currentLocation)} showsMyLocationButton={false}>{planned.map((place) => <Marker key={place.id} coordinate={planningMapCoordinates[place.id]} pinColor={markerColor(place)} title={place.name} description={favoritePlaceIds.includes(place.id) ? "Personal favorite" : "Saved to visit later"} onPress={() => router.push(`/place/${place.id}`)} />)}</MapView><View style={styles.mapStamp}><Ionicons name="shield-checkmark" size={14} color={colors.saffronDeep} /><Text style={styles.mapStampText}>Personal markers only</Text></View></View><Pressable onPress={centerOnMe} disabled={locating} style={({ pressed }) => [styles.locationButton, (pressed || locating) && styles.pressed]}><Ionicons name="locate-outline" size={18} color={colors.white} /><Text style={styles.locationText}>{locating ? "Centering map…" : "Center on my location"}</Text></Pressable><Text style={styles.locationMessage}>{locationMessage}</Text><View style={styles.filters}>{(Object.keys(filterLabels) as MapFilter[]).map((item) => <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, filter === item && styles.filterActive]}><Text style={[styles.filterText, filter === item && styles.filterTextActive]}>{filterLabels[item]}</Text></Pressable>)}</View><Text style={styles.sectionTitle}>{planned.length ? `${planned.length} personal planning marker${planned.length === 1 ? "" : "s"}` : "No planning markers yet"}</Text></>} ListEmptyComponent={<View style={styles.empty}><Ionicons name="bookmark-outline" size={30} color={colors.saffronDeep} /><Text style={styles.emptyTitle}>Save a future table.</Text><Text style={styles.emptyCopy}>Save or favorite a restaurant from its record, then return here to see it on your private planning map.</Text><Pressable onPress={() => router.replace("/(tabs)/places")} style={styles.emptyButton}><Text style={styles.emptyButtonText}>Browse places</Text></Pressable></View>} renderItem={({ item }) => <PlanningRow place={item} currentLocation={currentLocation} favorite={favoritePlaceIds.includes(item.id)} />} /></ScreenContainer>;
}

function PlanningRow({ place, currentLocation, favorite }: { place: Place; currentLocation: Coordinate | null; favorite: boolean }) {
  const coordinate = planningMapCoordinates[place.id];
  const distance = currentLocation ? distanceKilometers(currentLocation, coordinate) : null;
  return <Pressable onPress={() => router.push(`/place/${place.id}`)} style={({ pressed }) => [styles.row, pressed && styles.pressed]}><View style={[styles.markerDot, favorite && styles.favoriteDot]}><Ionicons name={favorite ? "heart" : "bookmark"} size={14} color={colors.white} /></View><View style={styles.rowCopy}><Text style={styles.rowName}>{place.name}</Text><Text style={styles.rowMeta}>{place.address} · {favorite ? "Favorite" : "Saved"}</Text></View><Text style={styles.distance}>{distance === null ? "Map view" : distance < 1 ? `${Math.round(distance * 1000)} m` : `${distance.toFixed(1)} km`}</Text><Ionicons name="chevron-forward" size={17} color={colors.inkSoft} /></Pressable>;
}

const styles = StyleSheet.create({ list: { padding: 20, paddingBottom: 32 }, header: { flexDirection: "row", alignItems: "flex-start", gap: 12, paddingTop: 10 }, back: { marginTop: 4, padding: 7, backgroundColor: colors.paperDeep, borderColor: colors.line, borderWidth: 1, borderRadius: 4 }, headerCopy: { flex: 1 }, eyebrow: { color: colors.saffronDeep, fontSize: 11, fontWeight: "800", letterSpacing: 1, textTransform: "uppercase" }, title: { marginTop: 8, color: colors.ink, fontFamily: typography.display, fontSize: 37, lineHeight: 40 }, subtitle: { marginTop: 13, color: colors.inkSoft, fontSize: 14, lineHeight: 21 }, mapShell: { position: "relative", height: 285, marginTop: 20, overflow: "hidden", borderColor: colors.line, borderWidth: 1, borderRadius: 8 }, map: { flex: 1 }, mapStamp: { position: "absolute", left: 10, bottom: 10, flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 8, paddingVertical: 6, backgroundColor: colors.paperBright, borderLeftColor: colors.saffron, borderLeftWidth: 3 }, mapStampText: { color: colors.forest, fontSize: 10, fontWeight: "800" }, locationButton: { flexDirection: "row", alignSelf: "flex-start", alignItems: "center", gap: 7, marginTop: 12, paddingHorizontal: 13, paddingVertical: 11, backgroundColor: colors.forest, borderRadius: 5 }, locationText: { color: colors.white, fontSize: 12, fontWeight: "800" }, locationMessage: { marginTop: 9, color: colors.inkSoft, fontSize: 11, lineHeight: 16 }, filters: { flexDirection: "row", flexWrap: "wrap", gap: 7, marginTop: 16 }, filter: { paddingHorizontal: 11, paddingVertical: 8, backgroundColor: colors.paperDeep, borderColor: colors.line, borderWidth: 1, borderRadius: 16 }, filterActive: { backgroundColor: colors.saffron, borderColor: colors.saffron }, filterText: { color: colors.forest, fontSize: 11, fontWeight: "800" }, filterTextActive: { color: colors.white }, sectionTitle: { marginTop: 20, marginBottom: 9, color: colors.inkSoft, fontSize: 11, fontWeight: "800", letterSpacing: 0.7, textTransform: "uppercase" }, row: { flexDirection: "row", alignItems: "center", gap: 9, paddingVertical: 13, borderBottomColor: colors.line, borderBottomWidth: 1 }, markerDot: { width: 31, height: 31, alignItems: "center", justifyContent: "center", backgroundColor: colors.forest, borderRadius: 16 }, favoriteDot: { backgroundColor: colors.saffron }, rowCopy: { flex: 1 }, rowName: { color: colors.ink, fontFamily: typography.display, fontSize: 19 }, rowMeta: { marginTop: 3, color: colors.inkSoft, fontSize: 10 }, distance: { color: colors.forest, fontSize: 11, fontWeight: "800" }, empty: { alignItems: "center", paddingVertical: 35, paddingHorizontal: 24, backgroundColor: colors.paperDeep, borderLeftColor: colors.saffron, borderLeftWidth: 4 }, emptyTitle: { marginTop: 10, color: colors.ink, fontFamily: typography.display, fontSize: 25 }, emptyCopy: { marginTop: 8, color: colors.inkSoft, textAlign: "center", fontSize: 13, lineHeight: 19 }, emptyButton: { marginTop: 17, paddingHorizontal: 13, paddingVertical: 10, backgroundColor: colors.saffron, borderRadius: 4 }, emptyButtonText: { color: colors.white, fontWeight: "800", fontSize: 12 }, pressed: { opacity: 0.78, transform: [{ scale: 0.98 }] } });
