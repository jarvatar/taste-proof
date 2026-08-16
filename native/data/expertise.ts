import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import type { CuisinePath, Experience } from "@/lib/types";

type IconName = ComponentProps<typeof Ionicons>["name"];
export type CuisineExpertisePath = { id: CuisinePath; title: string; threshold: number; subtitle: string; icon: IconName };
export type DishExpertisePath = { id: "pizza" | "burrito" | "pad-thai" | "momo"; title: string; cuisinePath: CuisinePath; threshold: number; placeIds: string[]; sourceLabel: string; sourceUrl: string; captureLabel: string; icon: IconName };

export const cuisineExpertisePaths: CuisineExpertisePath[] = [
  { id: "Italian", title: "Italian Taste Maker", threshold: 5, subtitle: "Verified Italian table notes", icon: "wine" },
  { id: "Mexican", title: "Mexican Taste Maker", threshold: 5, subtitle: "Verified Mexican table notes", icon: "flame" },
  { id: "Thai", title: "Thai Taste Maker", threshold: 5, subtitle: "Verified Thai table notes", icon: "leaf" },
  { id: "Nepalese", title: "Nepalese Taste Maker", threshold: 5, subtitle: "Verified Nepalese table notes", icon: "compass" }
];

export const dishExpertisePaths: DishExpertisePath[] = [
  { id: "pizza", title: "Pizza Expert", cuisinePath: "Italian", threshold: 3, placeIds: ["pizzeria-delfina", "beretta-valencia"], sourceLabel: "Pizza appears in official Mission Italian context", sourceUrl: "https://www.pizzeriadelfina.com/location/mission-district/", captureLabel: "Mark this as a pizza dish", icon: "pizza" },
  { id: "burrito", title: "Burrito Field Notes", cuisinePath: "Mexican", threshold: 3, placeIds: ["papalote"], sourceLabel: "Burrito appears in Papalote’s official Mission context", sourceUrl: "https://papalote-sf.com/", captureLabel: "Mark this as a burrito dish", icon: "fast-food" },
  { id: "pad-thai", title: "Pad Thai Field Notes", cuisinePath: "Thai", threshold: 3, placeIds: ["lers-ros"], sourceLabel: "Pad Thai appears on Lers Ros’s official site", sourceUrl: "https://lersros.com/", captureLabel: "Mark this as a Pad Thai dish", icon: "restaurant" },
  { id: "momo", title: "Momo Field Notes", cuisinePath: "Nepalese", threshold: 3, placeIds: ["base-camp"], sourceLabel: "Momo appears on Base Camp’s official menu", sourceUrl: "https://basecampsf.com/menu/", captureLabel: "Mark this as a momo dish", icon: "nutrition" }
];

export function dishPathForPlace(placeId: string) { return dishExpertisePaths.find((path) => path.placeIds.includes(placeId)); }
export function cuisineProgress(experiences: Experience[], cuisine: CuisinePath) { return experiences.filter((experience) => experience.cuisinePath === cuisine).length; }
export function dishProgress(experiences: Experience[], pathId: DishExpertisePath["id"]) { return experiences.filter((experience) => experience.dishPathId === pathId || (pathId === "pizza" && experience.isPizzaDish)).length; }
