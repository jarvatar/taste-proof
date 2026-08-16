import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { ScreenContainer } from "@/components/ScreenContainer";
import { PizzaCelebration } from "@/components/PizzaCelebration";
import { places } from "@/data/places";
import { useTasteproof } from "@/contexts/TasteproofContext";
import { useAuth } from "@/contexts/AuthContext";
import { captureForegroundLocation } from "@/services/location";
import { pickVisitPhoto } from "@/services/media";
import { colors, typography } from "@/constants/theme";
import type { Celebration, KudoKey } from "@/lib/types";
import { dishPathForPlace } from "@/data/expertise";

const kudoLabels: { key: KudoKey; label: string; icon: React.ComponentProps<typeof Ionicons>["name"] }[] = [
  { key: "food", label: "Food", icon: "restaurant-outline" },
  { key: "service", label: "Service", icon: "sparkles-outline" },
  { key: "atmosphere", label: "Atmosphere", icon: "walk-outline" }
];

export default function NewVisitScreen() {
  const { placeId, dish: selectedMenuDish } = useLocalSearchParams<{ placeId?: string; dish?: string }>();
  const place = places.find((candidate) => candidate.id === placeId) ?? places[0];
  const { addExperience, experiences } = useTasteproof();
  const { profileVisibility } = useAuth();
  const eligibleDishPath = dishPathForPlace(place.id);
  const [locationCaptured, setLocationCaptured] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [overall, setOverall] = useState(0);
  const [kudos, setKudos] = useState<Record<KudoKey, number>>({ food: 0, service: 0, atmosphere: 0 });
  const [dish, setDish] = useState(selectedMenuDish ?? "");
  const [review, setReview] = useState("");
  const [selectedDishPathId, setSelectedDishPathId] = useState<string | undefined>();
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [isFoodHighlight, setIsFoodHighlight] = useState(false);
  const [saving, setSaving] = useState(false);
  const [celebration, setCelebration] = useState<Celebration | null>(null);

  async function captureLocation() {
    setCapturing(true);
    try {
      await captureForegroundLocation();
      setLocationCaptured(true);
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      Alert.alert("Location not captured", error instanceof Error ? error.message : "Try again after enabling location permissions.");
    } finally {
      setCapturing(false);
    }
  }

  async function choosePhoto() {
    try {
      const nextPhotoUri = await pickVisitPhoto();
      setPhotoUri(nextPhotoUri);
      if (!nextPhotoUri) setIsFoodHighlight(false);
    } catch (error) {
      Alert.alert("Photo not added", error instanceof Error ? error.message : "Try again after enabling photo permissions.");
    }
  }

  async function save() {
    if (!locationCaptured || !overall) return;
    setSaving(true);
    const qualifiesDishPath = Boolean(eligibleDishPath && selectedDishPathId === eligibleDishPath.id && dish.trim());
    const qualifiesPizza = selectedDishPathId === "pizza" && qualifiesDishPath;
    const nextPizzaCount = experiences.filter((experience) => experience.isPizzaDish).length + (qualifiesPizza ? 1 : 0);
    await addExperience({
      placeId: place.id,
      placeName: place.name,
      cuisinePath: place.cuisinePath,
      overall,
      kudos,
      dish: dish.trim(),
      dishPathId: qualifiesDishPath ? selectedDishPathId : undefined,
      review: review.trim() || undefined,
      photoUri,
      isFoodHighlight: Boolean(photoUri && isFoodHighlight),
      foodHighlightAudience: photoUri && isFoodHighlight ? profileVisibility : undefined,
      isPizzaDish: qualifiesPizza,
      verification: "pending-server-validation"
    });
    if (qualifiesPizza) setCelebration({ count: nextPizzaCount, earned: nextPizzaCount >= 3 });
    else router.replace("/(tabs)/visits");
    setSaving(false);
  }

  function finishCelebration() {
    setCelebration(null);
    router.replace("/(tabs)/profile");
  }

  return <ScreenContainer><ScrollView contentContainerStyle={styles.content}>
    <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
      <Ionicons name="close" size={22} color={colors.ink} /><Text style={styles.backText}>Cancel</Text>
    </Pressable>
    <Text style={styles.eyebrow}>{place.name}</Text>
    <Text style={styles.title}>How was this visit?</Text>
    <Text style={styles.subtitle}>A new page captures this exact meal. You can return and document the next one separately.</Text>
    <View style={[styles.checkBox, locationCaptured && styles.checkBoxComplete]}>
      <Ionicons name={locationCaptured ? "checkmark-circle" : "location-outline"} size={26} color={locationCaptured ? colors.success : colors.inkSoft} />
      <View style={styles.checkCopy}>
        <Text style={styles.checkTitle}>{locationCaptured ? "Location captured" : "Check in before you score"}</Text>
        <Text style={styles.checkText}>{locationCaptured ? "This entry remains pending server validation in the production app." : "Tasteproof will request foreground location permission to capture this visit."}</Text>
      </View>
      {!locationCaptured ? <Pressable onPress={() => void captureLocation()} style={({ pressed }) => [styles.checkButton, pressed && styles.pressed]} disabled={capturing}><Text style={styles.checkButtonText}>{capturing ? "Capturing…" : "Capture"}</Text></Pressable> : null}
    </View>
    <Text style={styles.legend}>01 · Your overall read</Text>
    <ScoreRow value={overall} onChange={setOverall} disabled={!locationCaptured} />
    <Text style={styles.helper}>{overall ? `${overall} out of 5 selected` : "Pick the score that matches this table, today."}</Text>
    <Text style={styles.legend}>02 · Leave a few kudos <Text style={styles.optional}>Optional</Text></Text>
    <View style={styles.kudos}>{kudoLabels.map((item) => <View key={item.key} style={styles.kudo}>
      <View style={styles.kudoLabel}><Ionicons name={item.icon} size={16} color={colors.forest} /><Text style={styles.kudoTitle}>{item.label}</Text></View>
      <ScoreRow value={kudos[item.key]} compact disabled={!locationCaptured} onChange={(value) => setKudos((current) => ({ ...current, [item.key]: value }))} />
    </View>)}</View>
    <Text style={styles.legend}>03 · Add the part you will remember <Text style={styles.optional}>Optional</Text></Text>
    <TextInput value={dish} onChangeText={setDish} editable={locationCaptured} placeholder="Name the dish you tried" placeholderTextColor="#92958E" style={styles.input} maxLength={60} />
    {selectedMenuDish ? <Text style={styles.menuPrefill}>An official menu sample prefilled this personal note. Edit it if the current dish differs.</Text> : null}
    {eligibleDishPath ? <Pressable onPress={() => setSelectedDishPathId((current) => current === eligibleDishPath.id ? undefined : eligibleDishPath.id)} disabled={!locationCaptured} style={({ pressed }) => [styles.pizzaToggle, selectedDishPathId === eligibleDishPath.id && styles.pizzaToggleActive, pressed && styles.pressed]}>
      <Ionicons name={eligibleDishPath.icon as React.ComponentProps<typeof Ionicons>["name"]} size={20} color={selectedDishPathId === eligibleDishPath.id ? colors.saffronDeep : colors.forest} />
      <View style={styles.pizzaCopy}><Text style={styles.pizzaTitle}>{selectedDishPathId === eligibleDishPath.id ? `${eligibleDishPath.title} marked` : eligibleDishPath.captureLabel}</Text><Text style={styles.pizzaText}>{selectedDishPathId === eligibleDishPath.id ? "Name the dish above before saving for it to count." : `${eligibleDishPath.threshold} named verified entries unlock this route.`}</Text></View>
      {selectedDishPathId === eligibleDishPath.id ? <Ionicons name="checkmark" size={19} color={colors.saffronDeep} /> : null}
    </Pressable> : null}
    <TextInput value={review} onChangeText={setReview} editable={locationCaptured} multiline placeholder="What shifted your opinion this time?" placeholderTextColor="#92958E" style={styles.review} maxLength={600} />
    <Pressable onPress={() => void choosePhoto()} disabled={!locationCaptured} style={({ pressed }) => [styles.photoButton, pressed && styles.pressed]}><Ionicons name="camera-outline" size={19} color={colors.forest} /><Text style={styles.photoText}>{photoUri ? "Photo selected" : "Add a photo"}</Text></Pressable>
    {photoUri ? <><Image source={{ uri: photoUri }} style={styles.photo} /><Pressable onPress={() => setIsFoodHighlight((current) => !current)} style={({ pressed }) => [styles.highlightToggle, isFoodHighlight && styles.highlightToggleActive, pressed && styles.pressed]} accessibilityRole="checkbox" accessibilityState={{ checked: isFoodHighlight }} accessibilityLabel="Highlight this food photo in the photo feed"><Ionicons name={isFoodHighlight ? "sparkles" : "sparkles-outline"} size={19} color={isFoodHighlight ? colors.saffronDeep : colors.forest} /><View style={styles.highlightCopy}><Text style={styles.highlightTitle}>{isFoodHighlight ? "Food photo highlighted" : "Highlight this food photo"}</Text><Text style={styles.highlightText}>{isFoodHighlight ? `Your current ${profileVisibility} profile setting will be the maximum visibility.` : "Only highlighted visit photos are eligible for the feed."}</Text></View>{isFoodHighlight ? <Ionicons name="checkmark" size={19} color={colors.saffronDeep} /> : null}</Pressable></> : null}
    <Pressable onPress={() => void save()} disabled={!locationCaptured || !overall || saving} style={({ pressed }) => [styles.saveButton, (!locationCaptured || !overall) && styles.saveDisabled, pressed && styles.pressed]}><Text style={styles.saveText}>{saving ? "Saving…" : "Stamp this visit"}</Text><Ionicons name="arrow-forward" size={19} color={colors.white} /></Pressable>
    <Text style={styles.footnote}>Production app boundary: a highlighted image needs server validation, media moderation, secure upload, and an audience decision before it can be delivered to anyone else.</Text>
  </ScrollView><PizzaCelebration celebration={celebration} onDismiss={finishCelebration} /></ScreenContainer>;
}

function ScoreRow({ value, onChange, compact = false, disabled }: { value: number; onChange: (value: number) => void; compact?: boolean; disabled: boolean }) {
  return <View style={styles.scoreRow}>{[1, 2, 3, 4, 5].map((score) => <Pressable key={score} onPress={() => { onChange(score); void Haptics.selectionAsync(); }} disabled={disabled} style={({ pressed }) => [styles.starButton, pressed && styles.pressed]}><Ionicons name={score <= value ? "star" : "star-outline"} size={compact ? 21 : 29} color={score <= value ? colors.saffron : "#BDB7AA"} /></Pressable>)}</View>;
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 36 }, back: { flexDirection: "row", alignItems: "center", gap: 5, alignSelf: "flex-start", marginBottom: 20 }, backText: { color: colors.inkSoft, fontWeight: "800" }, pressed: { opacity: 0.76, transform: [{ scale: 0.97 }] }, eyebrow: { color: colors.saffronDeep, fontSize: 11, fontWeight: "800", letterSpacing: 1, textTransform: "uppercase" }, title: { marginTop: 9, color: colors.ink, fontFamily: typography.display, fontSize: 43, lineHeight: 45 }, subtitle: { marginTop: 9, color: colors.inkSoft, fontSize: 14, lineHeight: 21 }, checkBox: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 22, padding: 14, backgroundColor: "#ECE7DD", borderLeftColor: colors.inkSoft, borderLeftWidth: 3 }, checkBoxComplete: { backgroundColor: "#E0EEE1", borderLeftColor: colors.success }, checkCopy: { flex: 1 }, checkTitle: { color: colors.ink, fontWeight: "800" }, checkText: { marginTop: 3, color: colors.inkSoft, fontSize: 10, lineHeight: 14 }, checkButton: { paddingHorizontal: 10, paddingVertical: 8, backgroundColor: colors.ink, borderRadius: 4 }, checkButtonText: { color: colors.white, fontSize: 11, fontWeight: "800" }, legend: { marginTop: 26, marginBottom: 10, color: colors.ink, fontFamily: typography.display, fontSize: 23 }, optional: { color: colors.inkSoft, fontFamily: typography.body, fontSize: 11, fontWeight: "700" }, scoreRow: { flexDirection: "row", gap: 8 }, starButton: { padding: 2 }, helper: { marginTop: 8, color: colors.inkSoft, fontSize: 12 }, kudos: { gap: 8 }, kudo: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 12, backgroundColor: colors.paperBright, borderColor: colors.line, borderWidth: 1 }, kudoLabel: { flexDirection: "row", alignItems: "center", gap: 6 }, kudoTitle: { color: colors.ink, fontWeight: "800" }, input: { padding: 12, color: colors.ink, backgroundColor: colors.paperBright, borderColor: colors.line, borderWidth: 1, fontSize: 14 }, menuPrefill: { marginTop: 7, color: colors.inkSoft, fontSize: 10, lineHeight: 14 }, pizzaToggle: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 12, padding: 12, backgroundColor: colors.paperBright, borderColor: "#C8B99F", borderStyle: "dashed", borderWidth: 1 }, pizzaToggleActive: { backgroundColor: "#F5DFC5", borderColor: colors.saffron }, pizzaCopy: { flex: 1 }, pizzaTitle: { color: colors.ink, fontSize: 12, fontWeight: "800" }, pizzaText: { marginTop: 3, color: colors.inkSoft, fontSize: 10, lineHeight: 14 }, review: { minHeight: 110, marginTop: 12, padding: 12, color: colors.ink, backgroundColor: colors.paperBright, borderColor: colors.line, borderWidth: 1, textAlignVertical: "top", fontSize: 14 }, photoButton: { flexDirection: "row", alignItems: "center", alignSelf: "flex-start", gap: 7, marginTop: 12, paddingVertical: 9, paddingHorizontal: 11, backgroundColor: colors.mint }, photoText: { color: colors.forest, fontSize: 12, fontWeight: "800" }, photo: { width: 100, height: 74, marginTop: 10 }, highlightToggle: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 10, padding: 12, backgroundColor: colors.paperBright, borderColor: "#C8B99F", borderStyle: "dashed", borderWidth: 1 }, highlightToggleActive: { backgroundColor: "#F5DFC5", borderColor: colors.saffron }, highlightCopy: { flex: 1 }, highlightTitle: { color: colors.ink, fontSize: 12, fontWeight: "800" }, highlightText: { marginTop: 3, color: colors.inkSoft, fontSize: 10, lineHeight: 14 }, saveButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 27, paddingVertical: 15, backgroundColor: colors.saffron, borderRadius: 6 }, saveDisabled: { opacity: 0.43 }, saveText: { color: colors.white, fontWeight: "800" }, footnote: { marginTop: 16, color: colors.inkSoft, fontSize: 10, lineHeight: 15 }
});
