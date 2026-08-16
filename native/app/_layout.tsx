import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { TasteproofProvider } from "@/contexts/TasteproofContext";
import { AuthProvider } from "@/contexts/AuthContext";
import { FollowRequestsProvider } from "@/contexts/FollowRequestsContext";
import { AuthGate } from "@/components/AuthGate";

export default function RootLayout() {
  return <AuthProvider><TasteproofProvider><FollowRequestsProvider><StatusBar style="dark" /><AuthGate><Stack screenOptions={{ headerShown: false }}><Stack.Screen name="(auth)" /><Stack.Screen name="welcome" options={{ animation: "fade" }} /><Stack.Screen name="(tabs)" /><Stack.Screen name="place/[id]" options={{ presentation: "card" }} /><Stack.Screen name="visit/new" options={{ presentation: "modal" }} /></Stack></AuthGate></FollowRequestsProvider></TasteproofProvider></AuthProvider>;
}
