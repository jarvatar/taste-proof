/**
 * Check-ins, live reports and meal ratings: the viewer's own entries, kept apart from each other.
 * A check-in never needs a report or a rating. Each live-report field keeps its own timestamp,
 * so a crowd update never refreshes the wait or the service. Sample readings stay labelled SAMPLE.
 */
import { busyness, historyFor, noticeFor, patternOf, type Notice, type Place, type Reading } from "./live";

export type Audience = "friends" | "public" | "me";
export type Crowd = "quiet" | "lively" | "packed";
export type WaitBucket = "none" | "under10" | "10to20" | "20to30" | "30plus";
export type Service = "slow" | "good" | "great" | "unobserved";

export type CheckIn = { id: string; placeId: string; audience: Audience; at: string };
export type Observation = { id: string; placeId: string; checkInId?: string; at: string; crowd?: Crowd; wait?: WaitBucket; service?: Service; note?: string; confirms?: string };
export type MealRating = { id: string; placeId: string; checkInId?: string; at: string; score: number; dish?: string; notes?: string };
export type Comment = { id: string; postId: string; at: string; text: string };

export const audiences: { id: Audience; label: string; hint: string }[] = [
  { id: "friends", label: "Friends", hint: "Your friends see it in their feed" },
  { id: "public", label: "Public", hint: "Anyone on Tasteproof can see it" },
  { id: "me", label: "Only me", hint: "Kept in your own history only" },
];
export const crowdOptions: { id: Crowd; label: string }[] = [{ id: "quiet", label: "Quiet" }, { id: "lively", label: "Lively" }, { id: "packed", label: "Packed" }];
export const waitOptions: { id: WaitBucket; label: string; minutes: number }[] = [
  { id: "none", label: "No wait", minutes: 0 }, { id: "under10", label: "Under 10 min", minutes: 5 }, { id: "10to20", label: "10 to 20 min", minutes: 15 },
  { id: "20to30", label: "20 to 30 min", minutes: 25 }, { id: "30plus", label: "30+ min", minutes: 35 },
];
export const serviceOptions: { id: Service; label: string }[] = [{ id: "slow", label: "Slow" }, { id: "good", label: "Good" }, { id: "great", label: "Great" }, { id: "unobserved", label: "Not yet observed" }];

/** An observation older than this is stale: shown with its time, never as current. Configurable. */
export const STALE_MINUTES = 60;
/** Sample readings are presented as observed this many minutes ago. */
const SAMPLE_AGE = 4;

export type FieldRead<T> = { value: T; minutesAgo: number; source: "sample" | "yours"; reports: number; stale: boolean };
export type RightNow = { crowd: FieldRead<Crowd> | null; wait: FieldRead<WaitBucket> | null; service: FieldRead<Exclude<Service, "unobserved">> | null; notice: Notice | null; reports: number; newestMinutes: number | null };

const minutesSince = (iso: string, now: number) => Math.max(0, Math.round((now - Date.parse(iso)) / 60000));
export const crowdOfReading = (reading: Reading): Crowd => { const level = busyness({ ...reading, source: "sample", postedMinutesAgo: 0 }); return level === 2 ? "packed" : level === 1 ? "lively" : "quiet"; };
export const bucketOfMinutes = (minutes: number): WaitBucket => minutes <= 0 ? "none" : minutes < 10 ? "under10" : minutes < 20 ? "10to20" : minutes < 30 ? "20to30" : "30plus";
const serviceOfScore = (score: number): Exclude<Service, "unobserved"> => score >= 4.5 ? "great" : score >= 3.6 ? "good" : "slow";
const scoreOfService: Record<Exclude<Service, "unobserved">, number> = { slow: 3.2, good: 4.2, great: 4.7 };
const minutesOfBucket = (bucket: WaitBucket) => waitOptions.find((option) => option.id === bucket)!.minutes;

/** Tonight, field by field. The viewer's newest observation of a field wins while fresh; a stale one is kept with its age.
 * The status sticker (notice) is built only from fresh fields. */
export function rightNow(placeId: string, showSample: boolean, observations: Observation[], now = Date.now()): RightNow {
  const sample = noticeFor(placeId, "now", showSample, []);
  const mine = observations.filter((o) => o.placeId === placeId).sort((a, b) => Date.parse(b.at) - Date.parse(a.at));
  const freshMine = mine.filter((o) => minutesSince(o.at, now) <= STALE_MINUTES);
  const pick = <K extends "crowd" | "wait" | "service">(key: K) => mine.find((o) => o[key] !== undefined && o[key] !== "unobserved");
  const field = <T,>(key: "crowd" | "wait" | "service", own: Observation | undefined, value: T | undefined, sampleValue: T | undefined): FieldRead<T> | null => {
    if (own && value !== undefined) {
      const age = minutesSince(own.at, now);
      const fresh = age <= STALE_MINUTES;
      // A stale own observation is kept (with its age) only when there is nothing current to show instead.
      if (fresh || sampleValue === undefined) return { value, minutesAgo: age, source: "yours", reports: Math.max(1, freshMine.filter((o) => o[key] !== undefined && o[key] !== "unobserved").length), stale: !fresh };
    }
    return sample && sampleValue !== undefined ? { value: sampleValue, minutesAgo: SAMPLE_AGE, source: "sample", reports: sample.reports, stale: false } : null;
  };
  const ownCrowd = pick("crowd"), ownWait = pick("wait"), ownService = pick("service");
  const crowd = field<Crowd>("crowd", ownCrowd, ownCrowd?.crowd, sample ? crowdOfReading(sample) : undefined);
  const wait = field<WaitBucket>("wait", ownWait, ownWait?.wait, sample ? bucketOfMinutes(sample.wait) : undefined);
  const service = field<Exclude<Service, "unobserved">>("service", ownService, ownService?.service as Exclude<Service, "unobserved"> | undefined, sample ? serviceOfScore(sample.service) : undefined);

  let notice: Notice | null = sample;
  const freshOwn = [crowd, wait, service].filter((f) => f && f.source === "yours" && !f.stale);
  if (freshOwn.length) {
    const ownWaitFresh = wait && wait.source === "yours" && !wait.stale;
    const ownServiceFresh = service && service.source === "yours" && !service.stale;
    const base = sample ?? { wait: 0, food: Number.NaN, service: Number.NaN, reports: 0, source: "yours" as const, postedMinutesAgo: 0 };
    const crowdReports = crowd && crowd.source === "yours" && !crowd.stale ? ({ quiet: 0, lively: 4, packed: 8 } as const)[crowd.value] : 0;
    notice = {
      ...base, source: "yours", withSample: !!sample, postedMinutesAgo: Math.min(...freshOwn.map((f) => f!.minutesAgo)),
      wait: ownWaitFresh ? minutesOfBucket(wait!.value) : base.wait,
      waitKnown: ownWaitFresh ? true : sample ? sample.waitKnown : false,
      usual: ownWaitFresh || sample ? base.usual : undefined,
      service: ownServiceFresh ? scoreOfService[service!.value] : base.service,
      reports: Math.max(base.reports + freshMine.length, crowdReports),
    };
  }
  const reads = [crowd, wait, service].filter(Boolean) as FieldRead<unknown>[];
  return { crowd, wait, service, notice, reports: notice?.reports ?? 0, newestMinutes: reads.length ? Math.min(...reads.map((r) => r.minutesAgo)) : null };
}

export const labelOf = {
  crowd: (id: Crowd) => crowdOptions.find((o) => o.id === id)!.label,
  wait: (id: WaitBucket) => waitOptions.find((o) => o.id === id)!.label,
  service: (id: Service) => serviceOptions.find((o) => o.id === id)!.label,
};

export function ageText(minutes: number) {
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.floor(minutes / 60), rest = minutes % 60;
  if (hours < 24) return rest ? `${hours} h ${rest} min ago` : `${hours} h ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? "yesterday" : `${days} days ago`;
}

/** Filters that combine with search. An unknown wait never matches "No wait". */
export type Chip = "all" | "nowait" | "greatservice" | `cuisine:${string}`;
export function matchesChip(chip: Chip, place: Place, live: RightNow) {
  if (chip === "all") return true;
  if (chip === "nowait") return Boolean(live.wait && !live.wait.stale && live.wait.value === "none");
  if (chip === "greatservice") return Boolean(live.service && !live.service.stale && live.service.value === "great");
  return place.cuisinePath === chip.slice("cuisine:".length);
}
export const matchesQuery = (place: Place, query: string) => `${place.name} ${place.cuisine} ${place.address}`.toLowerCase().includes(query.trim().toLowerCase());

export const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
export const keys = { checkIns: "tasteproof-checkins", observations: "tasteproof-observations", ratings: "tasteproof-meal-ratings", likes: "tasteproof-likes", comments: "tasteproof-comments" };

/** Historical food, kept apart from tonight: the recent visit pattern (SAMPLE when sample data is on) and the viewer's own 1 to 10 ratings. */
export function historical(placeId: string, showSample: boolean, ratings: MealRating[]) {
  const visits = historyFor(placeId, showSample, []);
  const mine = ratings.filter((rating) => rating.placeId === placeId);
  const avg = visits.length ? Math.round((visits.reduce((sum, visit) => sum + visit.food, 0) / visits.length) * 10) / 10 : null;
  const mineAvg = mine.length ? Math.round((mine.reduce((sum, rating) => sum + rating.score, 0) / mine.length) * 10) / 10 : null;
  return { avg, count: visits.length, sample: visits.some((visit) => visit.source === "sample"), pattern: patternOf(visits), mineAvg, mineCount: mine.length };
}
export type Historical = ReturnType<typeof historical>;
