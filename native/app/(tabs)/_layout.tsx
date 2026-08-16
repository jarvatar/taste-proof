import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { colors } from "@/constants/theme";

export default function TabLayout() {
  return <Tabs screenOptions={({ route }) => ({ headerShown: false, tabBarActiveTintColor: colors.saffron, tabBarInactiveTintColor: "#C5CEC4", tabBarStyle: { backgroundColor: colors.ink, borderTopColor: colors.ink, height: 64, paddingTop: 7 }, tabBarLabelStyle: { fontSize: 9, fontWeight: "800", textTransform: "uppercase" }, tabBarIcon: ({ color, size }) => <Ionicons color={color} size={size} name={route.name === "index" ? "compass-outline" : route.name === "places" ? "map-outline" : route.name === "friends" ? "people-outline" : route.name === "visits" ? "book-outline" : "person-circle-outline"} /> })}>
    <Tabs.Screen name="index" options={{ title: "Discover" }} /><Tabs.Screen name="places" options={{ title: "Places" }} /><Tabs.Screen name="friends" options={{ title: "Friends" }} /><Tabs.Screen name="visits" options={{ title: "My visits" }} /><Tabs.Screen name="profile" options={{ title: "Profile" }} />
  </Tabs>;
}
