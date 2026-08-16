import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { colors } from "@/constants/theme";

export function ProgressMeter({ count, total, celebratory = false }: { count: number; total: number; celebratory?: boolean }) {
  const progress = useRef(new Animated.Value(count / total)).current;
  useEffect(() => { Animated.timing(progress, { toValue: Math.min(count / total, 1), duration: celebratory ? 420 : 220, useNativeDriver: false }).start(); }, [count, celebratory, progress, total]);
  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] });
  return <View accessibilityLabel={`${count} of ${total} complete`}><View style={styles.rail}><Animated.View style={[styles.fill, { width }]} /></View><View style={styles.steps}>{Array.from({ length: total }, (_, index) => { const complete = count >= index + 1; return <View key={index} style={[styles.step, complete && styles.stepComplete]}>{complete ? <Ionicons name="checkmark" size={14} color={colors.forest} /> : <Text style={styles.stepText}>{index + 1}</Text>}</View>; })}</View></View>;
}
const styles = StyleSheet.create({ rail: { height: 11, marginTop: 12, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 12, overflow: "hidden" }, fill: { height: "100%", backgroundColor: "#FFD09A", borderRadius: 12 }, steps: { marginTop: -17, flexDirection: "row", justifyContent: "space-between" }, step: { width: 24, height: 24, alignItems: "center", justifyContent: "center", borderRadius: 12, backgroundColor: colors.forest, borderWidth: 1, borderColor: "rgba(255,255,255,0.52)" }, stepComplete: { backgroundColor: "#FFD09A", borderColor: "#FFD09A" }, stepText: { color: colors.paperBright, fontSize: 11, fontWeight: "800" } });
