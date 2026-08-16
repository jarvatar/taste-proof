import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { colors } from "@/constants/theme";

export default function TabLayout() {
  return <Tabs screenOptions={({ route }) => ({ headerShown: false, tabBarActiveTintColor: colors.coral, tabBarInactiveTintColor: "#9C8FA7", tabBarStyle: { backgroundColor: colors.white, borderTopColor: "#EEE4EF", height: 68, paddingTop: 7 }, tabBarLabelStyle: { fontFamily: "Nunito_600SemiBold", fontSize: 10 }, tabBarIcon: ({ color, size }) => <Ionicons color={color} size={size} name={route.name === "index" ? "compass-outline" : route.name === "places" ? "map-outline" : route.name === "friends" ? "people-outline" : route.name === "visits" ? "camera-outline" : "sparkles-outline"} /> })}>
    <Tabs.Screen name="index" options={{ title: "Discover" }} /><Tabs.Screen name="places" options={{ title: "Explore" }} /><Tabs.Screen name="friends" options={{ title: "Circle" }} /><Tabs.Screen name="visits" options={{ title: "Moments" }} /><Tabs.Screen name="profile" options={{ title: "Taste Aura" }} />
  </Tabs>;
}
