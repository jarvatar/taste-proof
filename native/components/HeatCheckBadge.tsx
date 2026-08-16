import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import type { RestaurantHeatCheck } from "@/lib/types";
import { colors } from "@/constants/theme";

export function HeatCheckBadge({ signal, compact = false }: { signal?: RestaurantHeatCheck; compact?: boolean }) {
  if (!signal) return null;
  const fire = signal.kind === "fire";
  const icon = fire ? "flame" : "snow-outline";
  return <View accessibilityRole="text" accessibilityLabel={signal.label} style={[styles.badge, fire ? styles.fire : styles.ice, compact && styles.compact]}>
    <View style={[styles.iconShell, fire ? styles.fireShell : styles.iceShell]}>
      <Ionicons name={icon} size={compact ? 15 : 18} color={fire ? "#B54117" : "#2E70A4"} />
      <View pointerEvents="none" style={[styles.spark, fire ? styles.fireSparkOne : styles.iceSparkOne]} />
      <View pointerEvents="none" style={[styles.spark, fire ? styles.fireSparkTwo : styles.iceSparkTwo]} />
    </View>
    <View style={styles.copy}><Text style={[styles.kicker, fire ? styles.fireText : styles.iceText]}>{fire ? "Heat check" : "Cool check"}</Text><Text style={styles.label}>{signal.label}</Text></View>
  </View>;
}

const styles = StyleSheet.create({
  badge: { flexDirection: "row", alignItems: "center", gap: 8, alignSelf: "flex-start", paddingVertical: 8, paddingHorizontal: 9, borderLeftWidth: 3 },
  compact: { gap: 5, paddingVertical: 5, paddingHorizontal: 6, borderLeftWidth: 2 },
  fire: { backgroundColor: "#F9E1CE", borderLeftColor: colors.saffron },
  ice: { backgroundColor: "#DCECF2", borderLeftColor: "#56A3C7" },
  iconShell: { width: 28, height: 28, alignItems: "center", justifyContent: "center", borderRadius: 14, overflow: "hidden" },
  fireShell: { backgroundColor: "#FFD0AF" }, iceShell: { backgroundColor: "#C4E4EF" },
  spark: { position: "absolute", width: 4, height: 4, borderRadius: 2, opacity: 0.88 },
  fireSparkOne: { right: 4, top: 4, backgroundColor: "#E87127" }, fireSparkTwo: { right: 8, top: 1, backgroundColor: "#FFBE8C" },
  iceSparkOne: { right: 4, top: 5, backgroundColor: "#56A3C7" }, iceSparkTwo: { right: 8, top: 1, backgroundColor: "#E8FAFF" },
  copy: { flexShrink: 1 }, kicker: { fontSize: 8, fontWeight: "800", letterSpacing: 0.6, textTransform: "uppercase" }, fireText: { color: "#B54117" }, iceText: { color: "#2E70A4" }, label: { marginTop: 1, color: colors.ink, fontSize: 10, fontWeight: "800" }
});
