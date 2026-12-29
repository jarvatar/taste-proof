/**
 * Live notice model. Place records are sourced facts; every live condition here
 * is labelled SAMPLE data unless it comes from the viewer's own saved report.
 */

export type KudoKey = "food" | "service" | "atmosphere";
export type Lens = "busy" | "service" | "food";
export type TimeWindow = "now" | "1h" | "3h" | "week";
export type Level = "good" | "mid" | "bad" | "none";
export type AreaId = "mission" | "alpharetta";
export type Area = { id: AreaId; name: string; short: string; city: string; kind: "city" | "suburb"; lead: string; mapLabel: string };
export const areas: Area[] = [
  { id: "mission", name: "Mission, SF", short: "Mission", city: "San Francisco, CA", kind: "city", lead: "Hot now", mapLabel: "Map of nearby restaurants in the Mission" },
  { id: "alpharetta", name: "Alpharetta, GA", short: "Alpharetta", city: "Alpharetta, GA", kind: "suburb", lead: "Your spots tonight", mapLabel: "Map of sample restaurants in Alpharetta" },
];
export const areaOf = (id: AreaId) => areas.find((area) => area.id === id) ?? areas[0];

export type PlacePhoto = { file: string; dish: string; credit: string; license: string; licenseUrl: string; sourceUrl: string };
export type Place = {
  id: string; name: string; short: string; cuisine: string; cuisinePath: string; address: string;
  district: string; dishPrompt: string; sourceName: string; sourceUrl: string;
  scenario: string; scenarioDetail: string; fieldBrief: string; hasOfficialCocktailSample?: boolean;
  walkMinutes: number;
  /** Which example area the place belongs to. */
  area: AreaId;
  /** True for invented places. Never shown as a real business. */
  isSample?: boolean;
  /** A free-licensed photo of a dish the source says the place serves. Not taken at the place. */
  photo?: PlacePhoto;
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
  /** Added with the glance redesign: the visitor recommends this place (a "pick"). */
  recommend?: boolean;
};

export type Reading = { wait: number; food: number; service: number; reports: number; note?: string };
export type Notice = Reading & {
  source: "sample" | "yours"; postedMinutesAgo: number; previous?: Reading;
  /** The usual wait for this night (same night last week). Undefined when unknown or when this is last week. */
  usual?: number;
  /** The place's own usual food and service (same night last week). */
  usualFood?: number; usualService?: number;
  /** A "yours" notice that also blends in sample counts, fallbacks or trends; it must still carry a SAMPLE stamp. */
  withSample?: boolean;
  /** False when nobody has reported the wait: show "Wait unknown", never "No wait". */
  waitKnown?: boolean;
};

export const places: Place[] = [
  { id: "base-camp", name: "Base Camp", short: "Base Camp", cuisine: "Nepalese cuisine", cuisinePath: "Nepalese", address: "2400 Folsom Street", district: "Mission", dishPrompt: "Name the dish you tried", sourceName: "Official site", sourceUrl: "https://basecampsf.com/", scenario: "Route anchor", scenarioDetail: "Prototype state: use this record to explore a high-interest discovery stop.", fieldBrief: "The official restaurant site presents Base Camp as a Nepali cuisine restaurant in San Francisco.", walkMinutes: 11, area: "mission", map: { x: 680, y: 360, hang: "left" }, timeline: [{ stamp: "Source record", label: "Folsom Street location", detail: "The official site identifies Base Camp at 2400 Folsom Street and describes a blend of Nepali spices, California produce, and hospitality." }] },
  { id: "papalote", name: "Papalote Mexican Grill", short: "Papalote", cuisine: "Mission District Mexican grill", cuisinePath: "Mexican", address: "3409 24th Street", district: "Mission", dishPrompt: "Name the burrito, taco, or dish you tried", sourceName: "Official site", sourceUrl: "https://papalote-sf.com/", scenario: "Off-night prompt", scenarioDetail: "Prototype state: show how one checked-in visit can feel different without rewriting the whole place record.", fieldBrief: "Its official site identifies Papalote as a Mission District Mexican grill founded in 1999.", walkMinutes: 10, area: "mission", map: { x: 225, y: 680, hang: "left" }, timeline: [{ stamp: "Mid-1960s", label: "Family culinary tradition", detail: "Papalote’s official site traces a family culinary tradition in San Francisco to its Grand-Aunt Celia." }, { stamp: "1999", label: "Mission doors open", detail: "The official site states Papalote opened in the Mission District on March 17, 1999." }] },
  { id: "lers-ros", name: "Lers Ros Thai", short: "Lers Ros", cuisine: "Thai cuisine", cuisinePath: "Thai", address: "3189 16th Street", district: "Mission", dishPrompt: "Name the dish you came for", sourceName: "Official location page", sourceUrl: "https://lersros.com/16th.html", scenario: "Repeat-visit route", scenarioDetail: "Prototype state: use repeat dish entries to explore a Dish Expert pathway.", fieldBrief: "The official 16th Street location page lists this Mission address and daily service hours.", walkMinutes: 7, area: "mission", map: { x: 225, y: 40, hang: "right" }, timeline: [{ stamp: "2008", label: "San Francisco origin", detail: "Lers Ros states it originated in San Francisco in 2008 under chef-owner Tom Silargorn." }, { stamp: "Source record", label: "16th Street location", detail: "The official location page identifies the 3189 16th Street restaurant and its service hours." }] },
  { id: "delfina", name: "Delfina", short: "Delfina", cuisine: "Cal-Italian trattoria", cuisinePath: "Italian", address: "3621 18th Street", district: "Mission", dishPrompt: "Name the pasta, pizza, antipasto, or dish you tried", sourceName: "Official site", sourceUrl: "https://www.delfinasf.com/", scenario: "Italian badge lane", scenarioDetail: "Prototype test lane: log your own verified Italian visits here to advance the Italian Taste Maker route.", fieldBrief: "The official site lists Delfina at 3621 18th Street, between Guerrero and Dolores in San Francisco.", hasOfficialCocktailSample: true, walkMinutes: 4, area: "mission", map: { x: 108, y: 200, hang: "above" }, timeline: [{ stamp: "1998", label: "Cal-Italian table", detail: "Delfina’s official description identifies the Mission restaurant as serving Cal-Italian cuisine since 1998." }, { stamp: "Source record", label: "18th Street location", detail: "The official site lists the current Mission address and dinner service hours." }] },
  { id: "beretta", name: "Beretta Valencia", short: "Beretta", cuisine: "Italian plates, pasta and pizza", cuisinePath: "Italian", address: "1199 Valencia Street", district: "Mission", dishPrompt: "Name the pasta, pizza, or dish you tried", sourceName: "Official Valencia site", sourceUrl: "https://www.berettasf.com/valencia/", scenario: "Italian comparison lane", scenarioDetail: "Prototype test lane: revisit on a different day and compare only your own documented scores.", fieldBrief: "The official Valencia menu includes Italian antipasti, pasta, risotto, and pizza offerings.", hasOfficialCocktailSample: true, walkMinutes: 8, area: "mission", map: { x: 280, y: 600, hang: "right" }, timeline: [{ stamp: "Source record", label: "Valencia at 23rd", detail: "Beretta’s official site identifies the restaurant as a long-standing Mission presence at Valencia Street and 23rd." }, { stamp: "Menu record", label: "Italian menu context", detail: "The official Valencia menu documents pasta, risotto, pizza, and antipasti categories." }] },
  { id: "pizzeria-delfina", name: "Pizzeria Delfina", short: "Pizzeria D.", cuisine: "Neapolitan-style pizza and pasta", cuisinePath: "Italian", address: "3611 18th Street", district: "Mission", dishPrompt: "Name the pizza, pasta, or dish you tried", sourceName: "Official Mission page", sourceUrl: "https://www.pizzeriadelfina.com/location/mission-district/", scenario: "Italian dish route", scenarioDetail: "Prototype test lane: repeat a named Italian dish to exercise the Dish Expert path alongside cuisine progress.", fieldBrief: "The official Mission page describes this 18th Street record as the original Pizzeria Delfina, next to the Delfina trattoria.", walkMinutes: 4, area: "mission", map: { x: 128, y: 206, hang: "below" }, timeline: [{ stamp: "Original", label: "18th Street window", detail: "The official site identifies this as the original Pizzeria Delfina location in the Mission." }, { stamp: "Source record", label: "Wood-fired style", detail: "The official page describes wood-fired Neapolitan-style pizzas, salads, and pastas for pickup or delivery." }] },
];

/** Real Alpharetta restaurants. Name, address, cuisine and the dish named with each photo come from the
 * source on each record. The live readings and visit history are still SAMPLE (see sampleReadings). */
const alpharettaPlace = (p: Omit<Place, "district" | "dishPrompt" | "scenario" | "scenarioDetail" | "area" | "timeline"> & { sourceNote: string }): Place => {
  const { sourceNote, ...rest } = p;
  return { ...rest, district: "Alpharetta", dishPrompt: "Name the dish you tried", scenario: "Suburban demo", scenarioDetail: "Prototype state: a real local spot with SAMPLE readings, to show how Tasteproof reads against a place's own usual.", area: "alpharetta",
    timeline: [{ stamp: "Source record", label: p.address, detail: sourceNote }] };
};
places.push(
  alpharettaPlace({ id: "smokejack", name: "Smokejack BBQ", short: "Smokejack", cuisine: "Southern barbecue", cuisinePath: "Barbecue", address: "29 S Main St", sourceName: "Official site", sourceUrl: "https://www.smokejackbbq.com/menus/menu", walkMinutes: 3, map: { x: 300, y: 470, hang: "right" },
    fieldBrief: "The official site lists Smokejack BBQ at 29 South Main Street, with smoked meats, wings and Brunswick stew on the menu.", sourceNote: "Official menu page: 29 South Main Street, Alpharetta, GA 30009. Menu includes Brunswick stew, wings and smoked boneless chicken thighs.",
    photo: { file: "pulled-pork", dish: "Pulled pork sandwich", credit: "Buck", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:BBQ_Pulled_Pork.jpg" } }),
  alpharettaPlace({ id: "la-parrilla", name: "La Parrilla Mexican Restaurant", short: "La Parrilla", cuisine: "Mexican restaurant", cuisinePath: "Mexican", address: "865 N Main St", sourceName: "Official site", sourceUrl: "https://www.laparrilla.com/locations/alpharetta-ga", walkMinutes: 7, map: { x: 330, y: 205, hang: "right" },
    fieldBrief: "The official site lists the Alpharetta location at 865 North Main Street and calls its sizzling fajitas a house specialty.", sourceNote: "Official location page: 865 North Main Street, Alpharetta, GA 30004. The About page names fajitas as the house specialty.",
    photo: { file: "fajitas", dish: "Chicken fajitas", credit: "FranksValli", license: "CC BY-SA 2.5", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Fajitas.jpg" } }),
  alpharettaPlace({ id: "crust", name: "Crust Pasta & Pizzeria", short: "Crust", cuisine: "Italian pizza and pasta", cuisinePath: "Italian", address: "131 S Main St", sourceName: "Restaurant listing", sourceUrl: "https://www.facebook.com/crustpastaandpizzeria", walkMinutes: 4, map: { x: 272, y: 560, hang: "left" },
    fieldBrief: "The restaurant describes modern Italian food with hand-tossed pizzas, homemade sauces and pastas, at 131 South Main Street.", sourceNote: "The restaurant's own page lists 131 S Main St, Alpharetta, GA. Its hiring listing describes hand-tossed pizzas, homemade sauces and pastas.",
    photo: { file: "pizza-pie", dish: "Pizza", credit: "Hungrydudes", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:NYPizzaPie.jpg" } }),
  alpharettaPlace({ id: "flatlands", name: "Flatlands Bourbon & Bayou", short: "Flatlands", cuisine: "Creole and Cajun", cuisinePath: "Creole", address: "52B N Main St", sourceName: "Restaurant listing", sourceUrl: "https://www.tripadvisor.com/Restaurant_Review-g29196-d10830623-Reviews-Flatlands_Bourbon_Bayou-Alpharetta_Georgia.html", walkMinutes: 3, map: { x: 288, y: 400, hang: "left" },
    fieldBrief: "Listings place Flatlands Bourbon & Bayou at 52B North Main Street, serving Creole and Cajun dishes such as jambalaya and crawfish étouffée.", sourceNote: "Listings give 52B N Main St, Alpharetta, GA 30009. A local food post names jambalaya and crawfish étouffée on the menu.",
    photo: { file: "jambalaya", dish: "Jambalaya", credit: "Cliff Hutson", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Jambalaya.jpg" } }),
  alpharettaPlace({ id: "village-tavern", name: "Village Tavern", short: "Village Tavern", cuisine: "American scratch kitchen", cuisinePath: "American", address: "11555 Rainwater Dr", sourceName: "Official site", sourceUrl: "https://www.villagetavern.com/menus/lunch", walkMinutes: 6, map: { x: 470, y: 545, hang: "right" },
    fieldBrief: "The official site lists Village Tavern at 11555 Rainwater Drive. Its menu includes hot crab dip and bacon-wrapped scallops.", sourceNote: "Official menu pages: 11555 Rainwater Drive, Alpharetta, GA 30009. Menu includes hot crab dip and bacon-wrapped New Bedford sea scallops.",
    photo: { file: "scallops", dish: "Bacon-wrapped scallop", credit: "FotoosVanRobin", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Bacon-wrapped_scallop.jpg" } }),
  alpharettaPlace({ id: "mamas-pizza", name: "Mama's Pizza", short: "Mama's Pizza", cuisine: "New York style pizza", cuisinePath: "Pizza", address: "5950 North Point Pkwy", sourceName: "Official site", sourceUrl: "https://mamaspizzaalpharetta.com/", walkMinutes: 10, map: { x: 610, y: 655, hang: "left" },
    fieldBrief: "The official site lists Mama's Pizza at 5950 North Point Parkway. The owner describes it as authentic New York style pizza.", sourceNote: "Official site: 5950 Northpoint Pkwy, Alpharetta, GA 30022. Known for New York style pizza and its own Greek salad.",
    photo: { file: "ny-slice", dish: "New York style slice", credit: "Hungry Dudes", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:NYPizzaSlice.jpg" } }),
);

/** SAMPLE ONLY. Invented conditions for demonstrating the interface; not opinions about these businesses. */
const sampleReadings: Record<string, Partial<Record<TimeWindow, Reading>>> = {
  "base-camp": { now: { wait: 0, food: 4.3, service: 4.4, reports: 3 }, "1h": { wait: 0, food: 4.2, service: 4.4, reports: 2 }, "3h": { wait: 5, food: 4.3, service: 4.2, reports: 4 }, week: { wait: 10, food: 4.1, service: 4.0, reports: 19 } },
  papalote: { now: { wait: 15, food: 4.4, service: 3.2, reports: 7, note: "Line to the counter; reports say the register is short-staffed." }, "1h": { wait: 10, food: 4.4, service: 3.6, reports: 5 }, "3h": { wait: 5, food: 4.3, service: 4.1, reports: 6 }, week: { wait: 10, food: 4.3, service: 3.9, reports: 31 } },
  "lers-ros": { now: { wait: 5, food: 4.5, service: 4.1, reports: 4 }, "1h": { wait: 10, food: 4.4, service: 4.0, reports: 6 }, "3h": { wait: 0, food: 4.5, service: 4.2, reports: 2 }, week: { wait: 5, food: 4.4, service: 4.1, reports: 24 } },
  delfina: { now: { wait: 25, food: 4.6, service: 3.9, reports: 6, note: "Kitchen on form; dining room stretched thin." }, "1h": { wait: 15, food: 4.6, service: 4.2, reports: 4 }, "3h": { wait: 0, food: 4.5, service: 4.3, reports: 1 }, week: { wait: 20, food: 4.5, service: 4.1, reports: 27 } },
  beretta: { now: { wait: 20, food: 4.0, service: 4.2, reports: 5 }, "1h": { wait: 25, food: 4.1, service: 4.2, reports: 7 }, "3h": { wait: 10, food: 4.0, service: 4.3, reports: 3 }, week: { wait: 15, food: 4.1, service: 4.1, reports: 22 } },
  "smokejack": { now: { wait: 10, food: 4.4, service: 4.3, reports: 2 }, "1h": { wait: 5, food: 4.4, service: 4.4, reports: 1 }, week: { wait: 10, food: 4.4, service: 4.3, reports: 6 } },
  "la-parrilla": { now: { wait: 15, food: 4.3, service: 3.5, reports: 3, note: "SAMPLE: food is still good, but refills are slow tonight." }, "1h": { wait: 10, food: 4.4, service: 3.9, reports: 2 }, week: { wait: 10, food: 4.4, service: 4.3, reports: 7 } },
  "crust": { now: { wait: 30, food: 4.3, service: 4.1, reports: 4, note: "SAMPLE: a busy crowd; the wait is longer than usual." }, "1h": { wait: 20, food: 4.3, service: 4.2, reports: 2 }, week: { wait: 15, food: 4.3, service: 4.2, reports: 9 } },
  "mamas-pizza": { now: { wait: 0, food: 4.1, service: 4.2, reports: 1 }, week: { wait: 5, food: 4.0, service: 4.2, reports: 4 } },
  "flatlands": { week: { wait: 5, food: 4.5, service: 4.2, reports: 3 } },
  "village-tavern": { week: { wait: 10, food: 4.2, service: 4.4, reports: 4 } },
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
  const previous = showSample && index < windowOrder.length - 1 ? windowOrder.slice(index + 1).map((key) => samples[key]).find(Boolean) : undefined;
  const base = showSample && window !== "week" ? samples.week : undefined;
  const usual = base?.wait;
  const usualFood = base?.food, usualService = base?.service;
  if (window === "now") {
    const own = experiences.find((experience) => experience.placeId === placeId && experience.createdAt && Date.now() - Date.parse(experience.createdAt) < OWN_REPORT_WINDOW_MS);
    if (own) {
      const minutes = Math.max(0, Math.round((Date.now() - Date.parse(own.createdAt!)) / 60000));
      return {
        source: "yours", postedMinutesAgo: minutes, previous: sample, withSample: !!sample,
        // Compare with the usual only what the viewer actually reported (their scores are whole 1 to 5 steps).
        usual: own.wait !== undefined ? usual : undefined, usualFood: own.kudos.food ? usualFood : undefined, usualService: own.kudos.service ? usualService : undefined,
        wait: own.wait ?? sample?.wait ?? 0,
        food: own.kudos.food || own.overall,
        service: own.kudos.service || sample?.service || own.overall,
        reports: (sample?.reports ?? 0) + 1,
        note: own.review || undefined,
      };
    }
  }
  if (!sample) return null;
  return { ...sample, source: "sample", postedMinutesAgo: postedAgo[window], previous, usual, usualFood, usualService };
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

/* ---------- Glance model: colour says how tonight is going, size says how busy it is. ---------- */

/* ---------- Drivers: why a place has its status. ---------- */

export type DriverId = "service" | "wait" | "food" | "slammed";
/** severity 2 = a real problem, 1 = worth knowing, 0 = neutral (busy, not bad). */
export type Driver = { id: DriverId; label: string; severity: 0 | 1 | 2 };

/** Minutes over (or under) the usual wait. A bump of 10 or less is normal for a Friday. */
export function waitDelta(notice: Notice | null) { return notice && notice.usual !== undefined ? notice.wait - notice.usual : undefined; }
export const WAIT_OK_BUMP = 10;

/** What is driving tonight's status, worst first. */
export function driversOf(notice: Notice | null): Driver[] {
  if (!notice) return [];
  const out: Driver[] = [];
  const drop = (now: number, usual?: number) => usual === undefined ? undefined : Math.round((usual - now) * 10) / 10;
  // Each place is judged against its own usual. Without a usual, fall back to fixed lines.
  const serviceDrop = drop(notice.service, notice.usualService);
  if (notice.service < 3 || (serviceDrop !== undefined ? serviceDrop >= 0.5 : notice.service < 3.5)) out.push({ id: "service", label: "Service down", severity: 2 });
  else if (serviceDrop !== undefined ? serviceDrop >= 0.2 : notice.service < 4) out.push({ id: "service", label: "Service slow", severity: 1 });
  const delta = waitDelta(notice);
  if (delta !== undefined && delta >= 20) out.push({ id: "wait", label: `Long wait +${delta}`, severity: 2 });
  else if (delta !== undefined && delta > WAIT_OK_BUMP) out.push({ id: "wait", label: `Long wait +${delta}`, severity: 1 });
  const foodDrop = drop(notice.food, notice.usualFood);
  if (notice.food < 3 || (foodDrop !== undefined ? foodDrop >= 0.5 : notice.food < 3.5)) out.push({ id: "food", label: "Food slipping", severity: 2 });
  else if (foodDrop !== undefined ? foodDrop >= 0.2 : notice.food < 4) out.push({ id: "food", label: "Food slipping", severity: 1 });
  if (busyness(notice) === 2) out.push({ id: "slammed", label: "Slammed", severity: 0 });
  return out.sort((a, b) => b.severity - a.severity);
}

/** How tonight is going, from the drivers. A small wait bump alone never makes a place Rough.
 * Rough: a real problem, or two smaller ones. Mixed: one smaller one. Hot: busy with nothing wrong
 * (or one small thing while the food is excellent). Good: nothing wrong. */
export type Vibe = "hot" | "good" | "mixed" | "rough" | "none";
export function vibeOf(notice: Notice | null): Vibe {
  if (!notice) return "none";
  const drivers = driversOf(notice);
  const watch = drivers.filter((driver) => driver.severity === 1).length;
  if (drivers.some((driver) => driver.severity === 2) || watch >= 2) return "rough";
  const busy = busyness(notice) === 2;
  if (watch === 1) return busy && notice.food >= 4.4 ? "hot" : "mixed";
  return busy ? "hot" : "good";
}
/** 0 quiet, 1 steady, 2 busy: from report count and wait. */
export function busyness(notice: Notice | null): 0 | 1 | 2 {
  if (!notice) return 0;
  const heat = notice.reports + notice.wait / 10;
  return heat >= 8 ? 2 : heat >= 4 ? 1 : 0;
}
/** The colour level a vibe paints with. Hot shares green: it is a good night, and the flame says busy. */
export function vibeLevel(vibe: Vibe): Level { return vibe === "hot" || vibe === "good" ? "good" : vibe === "mixed" ? "mid" : vibe === "rough" ? "bad" : "none"; }
export const vibeWords: Record<Vibe, string> = { hot: "Hot", good: "Good night", mixed: "Mixed", rough: "Rough night", none: "No reports" };
export const busyNames = ["Quiet", "Steady", "Busy"] as const;

/** Few reports tonight: still shown, with the recent pattern next to it. */
export const THIN_REPORTS = 3;
export const isThin = (notice: Notice | null) => Boolean(notice && notice.reports < THIN_REPORTS && notice.source === "sample");

/** Words for tonight, against the place's own usual: "Good as usual" when nothing has changed. */
export function statusWords(notice: Notice | null): string {
  const vibe = vibeOf(notice);
  if (!notice || vibe !== "good") return vibeWords[vibe];
  if (notice.usualFood === undefined || notice.usualService === undefined) return vibeWords.good;
  const up = (notice.food - notice.usualFood >= 0.3) || (notice.service - notice.usualService >= 0.3);
  return up ? "Better than usual" : "Good as usual";
}

/* ---------- Recent history: what the last visits said, for places with few or no reports tonight. ---------- */

export type Visit = { daysAgo: number; food: number; service: number; wait: number; source: "sample" | "yours" };
/** SAMPLE ONLY. Invented recent visits (newest first). Not real opinions of these businesses. */
const sampleVisits: Record<string, [number, number, number, number][]> = {
  "smokejack": [[2, 4.5, 4.3, 10], [5, 4.4, 4.4, 5], [7, 4.3, 4.2, 10], [9, 4.5, 4.3, 15], [12, 4.4, 4.5, 10], [14, 4.2, 4.3, 5]],
  "la-parrilla": [[1, 4.4, 4.1, 10], [4, 4.3, 4.3, 5], [8, 4.4, 4.4, 10], [11, 4.2, 4.2, 10], [15, 4.5, 4.4, 5]],
  "crust": [[3, 4.3, 4.2, 15], [6, 4.4, 4.1, 20], [10, 4.2, 4.3, 10], [13, 4.3, 4.2, 15]],
  "flatlands": [[1, 4.6, 4.3, 5], [3, 4.5, 4.2, 0], [6, 3.8, 4.0, 10], [8, 4.4, 4.1, 5], [11, 4.5, 4.3, 0], [13, 4.6, 4.2, 5]],
  "village-tavern": [[4, 4.2, 4.5, 10], [7, 4.1, 4.4, 15], [10, 4.3, 3.8, 10], [14, 4.2, 4.5, 5], [17, 4.0, 4.4, 10]],
  "mamas-pizza": [[2, 4.0, 4.2, 5], [6, 4.1, 4.3, 0], [9, 3.9, 4.1, 10], [13, 4.0, 4.2, 5]],
  "base-camp": [[3, 4.2, 4.3, 0], [6, 4.3, 4.4, 5], [10, 4.1, 4.2, 0]],
  "lers-ros": [[2, 4.5, 4.1, 5], [5, 4.4, 4.0, 10], [9, 4.5, 4.2, 5]],
};
const DAY = 24 * 60 * 60 * 1000;
/** Recent visits for a place: the viewer's own earlier reports plus sample visits when sample data is on. */
export function historyFor(placeId: string, showSample: boolean, experiences: Experience[], now = Date.now()): Visit[] {
  const own: Visit[] = experiences.filter((experience) => experience.placeId === placeId && experience.createdAt && now - Date.parse(experience.createdAt) >= OWN_REPORT_WINDOW_MS)
    .map((experience) => ({ daysAgo: Math.max(1, Math.round((now - Date.parse(experience.createdAt!)) / DAY)), food: experience.kudos.food || experience.overall, service: experience.kudos.service || experience.overall, wait: experience.wait ?? 0, source: "yours" as const }));
  const sample: Visit[] = showSample ? (sampleVisits[placeId] ?? []).map(([daysAgo, food, service, wait]) => ({ daysAgo, food, service, wait, source: "sample" as const })) : [];
  return [...own, ...sample].sort((a, b) => a.daysAgo - b.daysAgo).slice(0, 8);
}
function dayWord(daysAgo: number, now = new Date()) {
  if (daysAgo <= 1) return "yesterday";
  if (daysAgo < 7) { const date = new Date(now.getTime() - daysAgo * DAY); return date.toLocaleDateString("en-US", { weekday: "long" }); }
  return `${Math.round(daysAgo / 7) === 1 ? "a week" : `${Math.round(daysAgo / 7)} weeks`} ago`;
}
/** "Food good in 5 of the last 6 visits, last one Friday", and the same for service. */
export function patternOf(visits: Visit[]) {
  if (!visits.length) return null;
  const n = visits.length;
  const food = visits.filter((visit) => visit.food >= 4).length;
  const service = visits.filter((visit) => visit.service >= 4).length;
  const waits = visits.map((visit) => visit.wait).sort((a, b) => a - b);
  const typicalWait = waits[Math.floor(n / 2)];
  const vibe: Vibe = food / n >= 0.75 && service / n >= 0.75 ? "good" : food / n >= 0.5 && service / n >= 0.5 ? "mixed" : "rough";
  return {
    vibe, count: n, typicalWait, hasSample: visits.some((visit) => visit.source === "sample"),
    words: vibe === "good" ? "Usually good" : vibe === "mixed" ? "Usually mixed" : "Often rough",
    food: `Food good in ${food} of the last ${n} visit${n === 1 ? "" : "s"}, last one ${dayWord(visits[0].daysAgo)}`,
    service: `Service good in ${service} of ${n}`,
    wait: typicalWait ? `Usually about ${typicalWait} min wait` : "Usually no wait",
  };
}
export type Pattern = NonNullable<ReturnType<typeof patternOf>>;

/** My spots: slipped means worse than its own usual tonight. */
export const hasSlipped = (notice: Notice | null) => { const vibe = vibeOf(notice); return vibe === "rough" || (vibe === "mixed" && driversOf(notice).some((driver) => driver.severity > 0 && driver.id !== "wait")); };
/** SAMPLE ONLY. Shown as "your spots" in the suburb until the viewer saves their own. */
export const sampleSpots: Record<AreaId, string[]> = { mission: [], alpharetta: ["smokejack", "la-parrilla", "crust", "flatlands", "mamas-pizza"] };
export function waitLabel(notice: Notice | null) { if (!notice) return "—"; if (notice.waitKnown === false) return "Wait unknown"; return notice.wait ? `${notice.wait} min` : "No wait"; }
/** "+5", "-10" or "" against the usual wait. */
export function deltaText(notice: Notice | null) { const delta = waitDelta(notice); return delta ? `${delta > 0 ? "+" : "-"}${Math.abs(delta)}` : ""; }
/** "15 min, +5" */
export function waitWithUsual(notice: Notice | null) { const extra = deltaText(notice); return extra ? `${waitLabel(notice)}, ${extra}` : waitLabel(notice); }
export const deltaIsProblem = (notice: Notice | null) => (waitDelta(notice) ?? 0) > WAIT_OK_BUMP;
export function vibeRank(notice: Notice | null) {
  const order: Record<Vibe, number> = { hot: 0, good: 1, mixed: 2, rough: 3, none: 4 };
  return order[vibeOf(notice)] * 10 - busyness(notice);
}

/** The one-tap verdicts in the report sheet. Each maps to the 1 to 5 overall score. */
export const verdicts = [
  { id: "great", label: "Hot", overall: 5 },
  { id: "good", label: "Good", overall: 4 },
  { id: "meh", label: "Mixed", overall: 3 },
  { id: "rough", label: "Rough", overall: 2 },
] as const;
export type VerdictId = (typeof verdicts)[number]["id"];

/* ---------- Rewards: points, streaks, badges. Computed from the viewer's own reports only. ---------- */

export function pointsFor(experience: Pick<Experience, "wait" | "kudos" | "review" | "dish" | "photoUrl" | "recommend">) {
  const parts: { label: string; points: number }[] = [{ label: "Check-in report", points: 10 }];
  if (experience.wait !== undefined) parts.push({ label: "Wait time", points: 5 });
  const kudoCount = Object.values(experience.kudos).filter(Boolean).length;
  if (kudoCount) parts.push({ label: "Food, service, vibe", points: kudoCount * 3 });
  if (experience.review?.trim()) parts.push({ label: "Tip", points: 10 });
  if (experience.dish?.trim()) parts.push({ label: "Dish pick", points: 5 });
  if (experience.recommend) parts.push({ label: "Recommendation", points: 5 });
  if (experience.photoUrl) parts.push({ label: "Photo", points: 10 });
  return { parts, total: parts.reduce((sum, part) => sum + part.points, 0) };
}
export function totalPoints(experiences: Experience[]) { return experiences.reduce((sum, experience) => sum + pointsFor(experience).total, 0); }

const dayKey = (date: Date) => `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
/** Consecutive local days with at least one report, ending today or yesterday. */
export function streakDays(experiences: Experience[], now = new Date()) {
  const days = new Set(experiences.filter((experience) => experience.createdAt).map((experience) => dayKey(new Date(experience.createdAt!))));
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) { streak += 1; cursor.setDate(cursor.getDate() - 1); }
  return streak;
}

export type Badge = { id: string; name: string; rule: string; earned: boolean; progress: number; goal: number };
export function badgesFor(experiences: Experience[]): Badge[] {
  const byPlace = new Map<string, number>();
  experiences.forEach((experience) => byPlace.set(experience.placeId, (byPlace.get(experience.placeId) ?? 0) + 1));
  const topPlace = Math.max(0, ...Array.from(byPlace.values()));
  const tips = experiences.filter((experience) => experience.review.trim()).length;
  const picks = experiences.filter((experience) => experience.recommend).length;
  const placesCount = byPlace.size;
  const pizza = experiences.filter((experience) => experience.pizzaVisit).length;
  const streak = streakDays(experiences);
  const make = (id: string, name: string, rule: string, progress: number, goal: number): Badge => ({ id, name, rule, progress: Math.min(progress, goal), goal, earned: progress >= goal });
  return [
    make("first", "First report", "Post one checked-in report.", experiences.length, 1),
    make("regular", "Regular", "Report from the same place three times.", topPlace, 3),
    make("explorer", "Explorer", "Report from four different places.", placesCount, 4),
    make("tipster", "Tipster", "Leave three tips for the next visitor.", tips, 3),
    make("scout", "Scout", "Recommend three places.", picks, 3),
    make("streak", "Three-night streak", "Report three days in a row.", streak, 3),
    make("pizza", "Pizza Expert", "Three checked-in Italian reports with a named pizza.", pizza, 3),
  ];
}

export function postedLabel(minutes: number, window: TimeWindow) {
  if (window === "week") return "Same night last week";
  if (minutes < 1) return "Posted just now";
  if (minutes < 60) return `Posted ${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  return `Posted ${hours}h ago`;
}

export function prettyDate(date = new Date()) { return date.toLocaleDateString("en-US", { month: "short", day: "numeric" }); }
export function overallRead(score: number) { return ["", "Not for me", "A few bright spots", "Glad I tried it", "Worth another table", "A keeper"][score] ?? ""; }

/** SAMPLE ONLY. Invented friends, shown on pins so the social layer reads as intended. Not real people. */
export type Friend = { initials: string; name: string; hue: number };
const sampleFriends: Record<string, Friend[]> = {
  delfina: [{ initials: "MR", name: "Maya", hue: 340 }, { initials: "TK", name: "Theo", hue: 200 }, { initials: "AL", name: "Ana", hue: 30 }],
  "lers-ros": [{ initials: "PS", name: "Priya", hue: 150 }],
  beretta: [{ initials: "JD", name: "Jules", hue: 260 }],
  smokejack: [{ initials: "MR", name: "Maya", hue: 340 }],
  "village-tavern": [{ initials: "TK", name: "Theo", hue: 200 }, { initials: "PS", name: "Priya", hue: 150 }],
};
/** SAMPLE ONLY. When each invented friend checked in. Check-ins only: no invented opinions, ratings or reviews. */
export const sampleFriendMinutes: Record<string, number[]> = { delfina: [18, 25, 31], "lers-ros": [12], beretta: [40], smokejack: [22], "village-tavern": [9, 35] };
export function friendsAt(placeId: string, showSample: boolean): Friend[] { return showSample ? sampleFriends[placeId] ?? [] : []; }
export const placeCity = (place: Place) => areaOf(place.area).city;
export function directionsUrl(place: Place) { return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(place.isSample ? `${place.address}, ${placeCity(place)}` : `${place.name}, ${place.address}, ${placeCity(place)}`)}`; }
