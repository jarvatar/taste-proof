import * as ImagePicker from "expo-image-picker";

export async function pickVisitPhoto(): Promise<string | undefined> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) throw new Error("Photo permission is required to attach an image to this visit.");
  const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 0.8, allowsEditing: false });
  return result.canceled ? undefined : result.assets[0]?.uri;
}
