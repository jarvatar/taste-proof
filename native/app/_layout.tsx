import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts, Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold } from "@expo-google-fonts/nunito";
import { Text, type TextStyle } from "react-native";
import { TasteproofProvider } from "@/contexts/TasteproofContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { FollowRequestsProvider } from "@/contexts/FollowRequestsContext";
import { NotificationsProvider } from "@/contexts/NotificationsContext";
import { ConnectionsProvider } from "@/contexts/ConnectionsContext";
import { AuthGate } from "@/components/AuthGate";
import { typography } from "@/constants/theme";

const TasteproofText = Text as typeof Text & { defaultProps?: { style?: TextStyle } };
TasteproofText.defaultProps = TasteproofText.defaultProps ?? {};
TasteproofText.defaultProps.style = { fontFamily: typography.body };

export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Nunito_400Regular, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold });
  if (!fontsLoaded) return null;
  return <AuthProvider><TasteproofProvider><FollowRequestsProvider><ConnectionsProvider><NotificationsProvider><StatusBar style="dark" /><AuthGate><Stack screenOptions={{ headerShown: false }}><Stack.Screen name="(auth)" /><Stack.Screen name="welcome" options={{ animation: "fade" }} /><Stack.Screen name="(tabs)" /><Stack.Screen name="leaderboards" options={{ presentation: "card" }} /><Stack.Screen name="map" options={{ presentation: "card" }} /><Stack.Screen name="highlights" options={{ presentation: "card" }} /><Stack.Screen name="notifications" options={{ presentation: "card" }} /><Stack.Screen name="circle/compose" options={{ presentation: "modal" }} /><Stack.Screen name="place/[id]" options={{ presentation: "card" }} /><Stack.Screen name="visit/new" options={{ presentation: "modal" }} /></Stack></AuthGate></NotificationsProvider></ConnectionsProvider></FollowRequestsProvider></TasteproofProvider></AuthProvider>;
}
