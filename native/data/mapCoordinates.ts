import type { Coordinate } from "@/lib/types";

export const planningMapCoordinates: Record<string, Coordinate> = {
  "base-camp": { latitude: 37.7588022, longitude: -122.4148482 },
  papalote: { latitude: 37.7519906, longitude: -122.4210514 },
  "lers-ros": { latitude: 37.7647215, longitude: -122.4237583 },
  delfina: { latitude: 37.7614146, longitude: -122.4243420 },
  beretta: { latitude: 37.7538662, longitude: -122.4205793 },
  "pizzeria-delfina": { latitude: 37.76146, longitude: -122.4241748 },
};

export const missionPlanningRegion = {
  latitude: 37.7584,
  longitude: -122.4201,
  latitudeDelta: 0.021,
  longitudeDelta: 0.021,
};
