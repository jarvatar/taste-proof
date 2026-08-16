import { useEffect } from "react";
import { useRouter, useSegments } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { useAuth } from "@/contexts/AuthContext";
import { colors, typography } from "@/constants/theme";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth();
  const router = useRouter();
  const segments = useSegments();
  const inAuthGroup = segments[0] === "(auth)";

  useEffect(() => {
    if (!ready) return;
    if (!user && !inAuthGroup) router.replace("/(auth)/login");
    if (user && inAuthGroup) router.replace("/welcome");
  }, [inAuthGroup, ready, router, user]);

  if (!ready) return <View style={styles.loading}><ActivityIndicator color={colors.saffron} /><Text style={styles.loadingText}>Opening your Tasteproof record…</Text></View>;
  return <>{children}</>;
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12, backgroundColor: colors.paper },
  loadingText: { color: colors.inkSoft, fontFamily: typography.display, fontSize: 18 }
});
