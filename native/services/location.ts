import * as Location from "expo-location";

export type CapturedLocation = { latitude: number; longitude: number; accuracyMeters: number | null; capturedAt: string };

export async function getForegroundLocation(): Promise<CapturedLocation> {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== "granted") throw new Error("Location permission is required to center the planning map.");
  const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return { latitude: position.coords.latitude, longitude: position.coords.longitude, accuracyMeters: position.coords.accuracy, capturedAt: new Date(position.timestamp).toISOString() };
}

export async function captureForegroundLocation(): Promise<CapturedLocation> {
  return getForegroundLocation();
}
