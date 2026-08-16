import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { officialMenuSamples } from "@/data/menuSamples";
import { colors, typography } from "@/constants/theme";

/** Neighbourhood Field Notes: source-linked official sample items guide personal dish capture without claiming live availability. */
export function PlaceMenu({ placeId }: { placeId: string }) {
  const menu = officialMenuSamples[placeId];
  if (!menu) return null;
  return <View style={styles.section}>
    <View style={styles.sectionHead}><Ionicons name="restaurant-outline" size={17} color={colors.saffronDeep} /><Text style={styles.sectionTitle}>Official menu sample</Text></View>
    <Text style={styles.intro}>A short, attributable sample for planning your own visit. It is not a live menu or recommendation.</Text>
    <View style={styles.menuList}>{menu.items.map((item) => <Pressable key={`${item.category}-${item.label}`} onPress={() => router.push(`/visit/new?placeId=${placeId}&dish=${encodeURIComponent(item.label)}`)} accessibilityRole="button" accessibilityLabel={`Use ${item.label} as the dish name for a new visit`} style={({ pressed }) => [styles.item, pressed && styles.pressed]}><View style={styles.itemCopy}><Text style={styles.category}>{item.category}</Text><Text style={styles.itemLabel}>{item.label}</Text></View><View style={styles.itemAction}><Text style={styles.itemActionText}>Log this dish</Text><Ionicons name="arrow-forward" size={15} color={colors.saffronDeep} /></View></Pressable>)}</View>
    <View style={styles.notice}><Ionicons name="information-circle-outline" size={16} color={colors.inkSoft} /><Text style={styles.noticeText}>{menu.notice}</Text></View>
    <Pressable onPress={() => void Linking.openURL(menu.sourceUrl)} accessibilityRole="link" style={({ pressed }) => [styles.source, pressed && styles.pressed]}><Ionicons name="open-outline" size={15} color={colors.forest} /><Text style={styles.sourceText}>View {menu.sourceName}</Text><Text style={styles.retrieved}>Retrieved {menu.retrievedOn}</Text></Pressable>
  </View>;
}

const styles = StyleSheet.create({
  section: { marginTop: 22, paddingTop: 18, borderTopColor: colors.line, borderTopWidth: 1 }, sectionHead: { flexDirection: "row", alignItems: "center", gap: 6 }, sectionTitle: { color: colors.saffronDeep, fontSize: 11, fontWeight: "800", letterSpacing: 0.8, textTransform: "uppercase" }, intro: { marginTop: 10, color: colors.inkSoft, fontSize: 12, lineHeight: 18 }, menuList: { marginTop: 12, gap: 7 }, item: { flexDirection: "row", alignItems: "center", gap: 10, padding: 12, backgroundColor: colors.paperBright, borderColor: colors.line, borderWidth: 1, borderLeftColor: colors.saffron, borderLeftWidth: 3 }, itemCopy: { flex: 1 }, category: { color: colors.saffronDeep, fontSize: 9, fontWeight: "800", letterSpacing: 0.6, textTransform: "uppercase" }, itemLabel: { marginTop: 3, color: colors.ink, fontFamily: typography.display, fontSize: 19, lineHeight: 22 }, itemAction: { alignItems: "flex-end", gap: 3 }, itemActionText: { color: colors.saffronDeep, fontSize: 9, fontWeight: "800", textTransform: "uppercase" }, notice: { flexDirection: "row", alignItems: "flex-start", gap: 7, marginTop: 12, padding: 11, backgroundColor: colors.paperDeep }, noticeText: { flex: 1, color: colors.inkSoft, fontSize: 10, lineHeight: 15 }, source: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 5, marginTop: 12, alignSelf: "flex-start" }, sourceText: { color: colors.forest, fontSize: 11, fontWeight: "800", textDecorationLine: "underline" }, retrieved: { color: colors.inkSoft, fontSize: 10 }, pressed: { opacity: 0.78, transform: [{ scale: 0.98 }] }
});
