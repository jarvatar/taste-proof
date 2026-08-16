import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { TasteproofProvider } from "@/contexts/TasteproofContext";

export default function RootLayout() {
  return <TasteproofProvider><StatusBar style="dark" /><Stack screenOptions={{ headerShown: false }}><Stack.Screen name="(tabs)" /><Stack.Screen name="place/[id]" options={{ presentation: "card" }} /><Stack.Screen name="visit/new" options={{ presentation: "modal" }} /></Stack></TasteproofProvider>;
}
