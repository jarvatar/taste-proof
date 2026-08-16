import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/theme";

export function ScreenContainer({ children }: { children: ReactNode }) { return <View style={styles.outer}><SafeAreaView style={styles.safe}>{children}</SafeAreaView></View>; }
const styles = StyleSheet.create({ outer: { flex: 1, backgroundColor: colors.paper }, safe: { flex: 1 } });
