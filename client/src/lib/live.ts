/**
 * Live notice model. Place records are sourced facts; every live condition here
 * is labelled SAMPLE data unless it comes from the viewer's own saved report.
 */

export type KudoKey = "food" | "service" | "atmosphere";
export type Lens = "busy" | "service" | "food";
export type TimeWindow = "now" | "1h" | "3h" | "week";
export type Level = "good" | "mid" | "bad" | "none";

export type Place = {
  id: string; name: string; short: string; cuisine: string; cuisinePath: string; address: string;
  district: string; dishPrompt: string; sourceName: string; sourceUrl: string;
  scenario: string; scenarioDetail: string; fieldBrief: string; hasOfficialCocktailSample?: boolean;
  walkMinutes: number;
  /** Map position in the 740 x 720 Mission grid, and which side of the dot the pin hangs. */
  map: { x: number; y: number; hang: "above" | "below" | "left" | "right" };
  timeline: { stamp: string; label: string; detail: string }[];
};

export type Experience = {
  id: string; placeId: string; place: string; cuisinePath: string; overall: number;
  kudos: Record<KudoKey, number>; dish: string; review: string; photoName?: string;
  photoUrl?: string; pizzaVisit?: boolean; savedAt: string;
  /** Added with the live-report redesign; older saved entries will not have these. */
  wait?: number; createdAt?: string;
};

export type Reading = { wait: number; food: number; service: number; reports: number; note?: string };
export type Notice = Reading & {
  source: "sample" | "yours"; postedMinutesAgo: number; previous?: Reading;
  /** A "yours" notice that also blends in sample counts, fallbacks or trends; it must still carry a SAMPLE stamp. */
  withSample?: boolean;
};

export const places: Place[] = [
  { id: "base-camp", name: "Base Camp", short: "Base Camp", cuisine: "Nepalese cuisine", cuisinePath: "Nepalese", address: "2400 Folsom Street", district: "Mission", dishPrompt: "Name the dish you tried", sourceName: "Official site", sourceUrl: "https://basecampsf.com/", scenario: "Route anchor", scenarioDetail: "Prototype state: use this record to explore a high-interest discovery stop.", fieldBrief: "The official restaurant site presents Base Camp as a Nepali cuisine restaurant in San Francisco.", walkMinutes: 11, map: { x: 680, y: 360, hang: "left" }, timeline: [{ stamp: "Source record", label: "Folsom Street location", detail: "The official site identifies Base Camp at 2400 Folsom Street and describes a blend of Nepali spices, California produce, and hospitality." }] },
  { id: "papalote", name: "Papalote Mexican Grill", short: "Papalote", cuisine: "Mission District Mexican grill", cuisinePath: "Mexican", address: "3409 24th Street", district: "Mission", dishPrompt: "Name the burrito, taco, or dish you tried", sourceName: "Official site", sourceUrl: "https://papalote-sf.com/", scenario: "Off-night prompt", scenarioDetail: "Prototype state: show how one checked-in visit can feel different without rewriting the whole place record.", fieldBrief: "Its official site identifies Papalote as a Mission District Mexican grill founded in 1999.", walkMinutes: 10, map: { x: 225, y: 680, hang: "left" }, timeline: [{ stamp: "Mid-1960s", label: "Family culinary tradition", detail: "Papalote’s official site traces a family culinary tradition in San Francisco to its Grand-Aunt Celia." }, { stamp: "1999", label: "Mission doors open", detail: "The official site states Papalote opened in the Mission District on March 17, 1999." }] },
  { id: "lers-ros", name: "Lers Ros Thai", short: "Lers Ros", cuisine: "Thai cuisine", cuisinePath: "Thai", address: "3189 16th Street", district: "Mission", dishPrompt: "Name the dish you came for", sourceName: "Official location page", sourceUrl: "https://lersros.com/16th.html", scenario: "Repeat-visit route", scenarioDetail: "Prototype state: use repeat dish entries to explore a Dish Expert pathway.", fieldBrief: "The official 16th Street location page lists this Mission address and daily service hours.", walkMinutes: 7, map: { x: 225, y: 40, hang: "right" }, timeline: [{ stamp: "2008", label: "San Francisco origin", detail: "Lers Ros states it originated in San Francisco in 2008 under chef-owner Tom Silargorn." }, { stamp: "Source record", label: "16th Street location", detail: "The official location page identifies the 3189 16th Street restaurant and its service hours." }] },
  { id: "delfina", name: "Delfina", short: "Delfina", cuisine: "Cal-Italian trattoria", cuisinePath: "Italian", address: "3621 18th Street", district: "Mission", dishPrompt: "Name the pasta, pizza, antipasto, or dish you tried", sourceName: "Official site", sourceUrl: "https://www.delfinasf.com/", scenario: "Italian badge lane", scenarioDetail: "Prototype test lane: log your own verified Italian visits here to advance the Italian Taste Maker route.", fieldBrief: "The official site lists Delfina at 3621 18th Street, between Guerrero and Dolores in San Francisco.", hasOfficialCocktailSample: true, walkMinutes: 4, map: { x: 108, y: 200, hang: "above" }, timeline: [{ stamp: "1998", label: "Cal-Italian table", detail: "Delfina’s official description identifies the Mission restaurant as serving Cal-Italian cuisine since 1998." }, { stamp: "Source record", label: "18th Street location", detail: "The official site lists the current Mission address and dinner service hours." }] },
  { id: "beretta", name: "Beretta Valencia", short: "Beretta", cuisine: "Italian plates, pasta and pizza", cuisinePath: "Italian", address: "1199 Valencia Street", district: "Mission", dishPrompt: "Name the pasta, pizza, or dish you tried", sourceName: "Official Valencia site", sourceUrl: "https://www.berettasf.com/valencia/", scenario: "Italian comparison lane", scenarioDetail: "Prototype test lane: revisit on a different day and compare only your own documented scores.", fieldBrief: "The official Valencia menu includes Italian antipasti, pasta, risotto, and pizza offerings.", hasOfficialCocktailSample: true, walkMinutes: 8, map: { x: 280, y: 600, hang: "right" }, timeline: [{ stamp: "Source record", label: "Valencia at 23rd", detail: "Beretta’s official site identifies the restaurant as a long-standing Mission presence at Valencia Street and 23rd." }, { stamp: "Menu record", label: "Italian menu context", detail: "The official Valencia menu documents pasta, risotto, pizza, and antipasti categories." }] },
  { id: "pizzeria-delfina", name: "Pizzeria Delfina", short: "Pizzeria D.", cuisine: "Neapolitan-style pizza and pasta", cuisinePath: "Italian", address: "3611 18th Street", district: "Mission", dishPrompt: "Name the pizza, pasta, or dish you tried", sourceName: "Official Mission page", sourceUrl: "https://www.pizzeriadelfina.com/location/mission-district/", scenario: "Italian dish route", scenarioDetail: "Prototype test lane: repeat a named Italian dish to exercise the Dish Expert path alongside cuisine progress.", fieldBrief: "The official Mission page describes this 18th Street record as the original Pizzeria Delfina, next to the Delfina trattoria.", walkMinutes: 4, map: { x: 128, y: 206, hang: "below" }, timeline: [{ stamp: "Original", label: "18th Street window", detail: "The official site identifies this as the original Pizzeria Delfina location in the Mission." }, { stamp: "Source record", label: "Wood-fired style", detail: "The official page describes wood-fired Neapolitan-style pizzas, salads, and pastas for pickup or delivery." }] },
];

/** SAMPLE ONLY. Invented conditions for demonstrating the interface; not opinions about these businesses. */
const sampleReadings: Record<string, Record<TimeWindow, Reading>> = {
  "base-camp": { now: { wait: 0, food: 4.3, service: 4.4, reports: 3 }, "1h": { wait: 0, food: 4.2, service: 4.4, reports: 2 }, "3h": { wait: 5, food: 4.3, service: 4.2, reports: 4 }, week: { wait: 10, food: 4.1, service: 4.0, reports: 19 } },
  papalote: { now: { wait: 15, food: 4.4, service: 3.2, reports: 7, note: "Line to the counter; reports say the register is short-staffed." }, "1h": { wait: 10, food: 4.4, service: 3.6, reports: 5 }, "3h": { wait: 5, food: 4.3, service: 4.1, reports: 6 }, week: { wait: 10, food: 4.3, service: 3.9, reports: 31 } },
  "lers-ros": { now: { wait: 5, food: 4.5, service: 4.1, reports: 4 }, "1h": { wait: 10, food: 4.4, service: 4.0, reports: 6 }, "3h": { wait: 0, food: 4.5, service: 4.2, reports: 2 }, week: { wait: 5, food: 4.4, service: 4.1, reports: 24 } },
  delfina: { now: { wait: 25, food: 4.6, service: 3.9, reports: 6, note: "Kitchen on form; dining room stretched thin." }, "1h": { wait: 15, food: 4.6, service: 4.2, reports: 4 }, "3h": { wait: 0, food: 4.5, service: 4.3, reports: 1 }, week: { wait: 20, food: 4.5, service: 4.1, reports: 27 } },
  beretta: { now: { wait: 20, food: 4.0, service: 4.2, reports: 5 }, "1h": { wait: 25, food: 4.1, service: 4.2, reports: 7 }, "3h": { wait: 10, food: 4.0, service: 4.3, reports: 3 }, week: { wait: 15, food: 4.1, service: 4.1, reports: 22 } },
  "pizzeria-delfina": { now: { wait: 50, food: 4.2, service: 3.1, reports: 9, note: "Slammed. Reports mention a 50-minute quote at the window and slow refills." }, "1h": { wait: 35, food: 4.3, service: 3.5, reports: 8 }, "3h": { wait: 10, food: 4.3, service: 4.0, reports: 3 }, week: { wait: 30, food: 4.2, service: 3.7, reports: 35 } },
};

const windowOrder: TimeWindow[] = ["now", "1h", "3h", "week"];
const postedAgo: Record<TimeWindow, number> = { now: 4, "1h": 62, "3h": 184, week: 0 };

export const windows: { id: TimeWindow; label: string; short: string }[] = [
  { id: "now", label: "Now", short: "Now" }, { id: "1h", label: "1h ago", short: "1h" }, { id: "3h", label: "3h ago", short: "3h" }, { id: "week", label: "Last week", short: "Wk" },
];
export const lenses: { id: Lens; label: string }[] = [
  { id: "busy", label: "Busy" }, { id: "service", label: "Service" }, { id: "food", label: "Food" },
];

const OWN_REPORT_WINDOW_MS = 3 * 60 * 60 * 1000;

/** Tonight's notice: the viewer's own recent report re-issues it, otherwise sample data when enabled. */
export function noticeFor(placeId: string, window: TimeWindow, showSample: boolean, experiences: Experience[]): Notice | null {
  const samples = sampleReadings[placeId];
  const index = windowOrder.indexOf(window);
  const sample = showSample ? samples[window] : undefined;
  const previous = showSample && index < windowOrder.length - 1 ? samples[windowOrder[index + 1]] : undefined;
  if (window === "now") {
    const own = experiences.find((experience) => experience.placeId === placeId && experience.createdAt && Date.now() - Date.parse(experience.createdAt) < OWN_REPORT_WINDOW_MS);
    if (own) {
      const minutes = Math.max(0, Math.round((Date.now() - Date.parse(own.createdAt!)) / 60000));
      return {
        source: "yours", postedMinutesAgo: minutes, previous: sample, withSample: !!sample,
        wait: own.wait ?? sample?.wait ?? 0,
        food: own.kudos.food || own.overall,
        service: own.kudos.service || sample?.service || own.overall,
        reports: (sample?.reports ?? 0) + 1,
        note: own.review || undefined,
      };
    }
  }
  if (!sample) return null;
  return { ...sample, source: "sample", postedMinutesAgo: postedAgo[window], previous };
}

export function busyLevel(wait: number): Exclude<Level, "none"> { return wait < 10 ? "good" : wait < 30 ? "mid" : "bad"; }
export function scoreLevel(score: number): Exclude<Level, "none"> { return score >= 4.2 ? "good" : score >= 3.5 ? "mid" : "bad"; }
export function lensLevel(notice: Notice | null, lens: Lens): Level {
  if (!notice) return "none";
  return lens === "busy" ? busyLevel(notice.wait) : scoreLevel(lens === "food" ? notice.food : notice.service);
}
export function lensValue(notice: Notice | null, lens: Lens) {
  if (!notice) return "—";
  return lens === "busy" ? (notice.wait ? `${notice.wait}m` : "No wait") : (lens === "food" ? notice.food : notice.service).toFixed(1);
}
export const serviceIsPoor = (notice: Notice | null) => Boolean(notice && notice.service < 3.5);

export const busyWords: Record<Level, string> = { good: "Flowing", mid: "Filling up", bad: "Slammed", none: "No reports" };
export const legend: Record<Lens, { level: Exclude<Level, "none">; label: string }[]> = {
  busy: [{ level: "good", label: "Flowing · under 10 min" }, { level: "mid", label: "Filling up · 10–30 min" }, { level: "bad", label: "Slammed · 30 min+" }],
  service: [{ level: "good", label: "Smooth · 4.2+" }, { level: "mid", label: "Uneven · 3.5–4.1" }, { level: "bad", label: "Struggling · under 3.5" }],
  food: [{ level: "good", label: "On form · 4.2+" }, { level: "mid", label: "Steady · 3.5–4.1" }, { level: "bad", label: "Off night · under 3.5" }],
};

export function postedLabel(minutes: number, window: TimeWindow) {
  if (window === "week") return "Same night last week";
  if (minutes < 1) return "Posted just now";
  if (minutes < 60) return `Posted ${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  return `Posted ${hours}h ago`;
}

export function prettyDate(date = new Date()) { return date.toLocaleDateString("en-US", { month: "short", day: "numeric" }); }
export function overallRead(score: number) { return ["", "Not for me", "A few bright spots", "Glad I tried it", "Worth another table", "A keeper"][score] ?? ""; }
