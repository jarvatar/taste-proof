/**
 * Tasteproof, photo-first redesign. Decide where to eat right now; keep a record of where you ate.
 * Food over time and tonight's conditions stay separate. Place facts are sourced; live readings,
 * visit history and friends are SAMPLE unless they are the viewer's own entries.
 */
import { CheckCircle2, Star, Zap } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AreaPicker, Alerts, CheckInFlow, Detail, Layer, RateFlow, ReportFlow, type ReportDraft } from "@/components/pulse/flows";
import { Discover, Friends, MapScreen, MyFood, type DiscoverState, type FoodTab, type MapState } from "@/components/pulse/screens";
import { BottomNav, Header, tabs, type Tab } from "@/components/pulse/ui";
import type { Ctx, Post } from "@/components/pulse/ctx";
import { AreaId, areaOf, areas, friendsAt, hasSlipped, places, sampleFriendMinutes, sampleSpots, type Friend, type Pattern } from "@/lib/live";
import { historical, keys, newId, rightNow, type Audience, type CheckIn, type Comment, type MealRating, type Observation } from "@/lib/pulse";

function read<T>(key: string, fallback: T): T { try { const raw = window.localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; } }
function write(key: string, value: unknown) { try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } }
function usePersisted<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback));
  const set = useCallback((next: T | ((prev: T) => T)) => setValue((prev) => { const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next; write(key, v); return v; }), [key]);
  return [value, set] as const;
}

type Flow =
  | { kind: "checkin"; placeId?: string }
  | { kind: "checkedin"; placeId: string; checkInId: string; audience: Audience; reported: boolean; rated: boolean }
  | { kind: "report"; placeId: string; checkInId?: string; then?: Flow }
  | { kind: "rate"; placeId: string; checkInId?: string; then?: Flow }
  | { kind: "area" } | { kind: "alerts" } | null;

/** For testing the failure state: ?fail=1 makes the first report submit fail. */
let failNext = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("fail") === "1";

export default function Home() {
  const [tab, setTab] = useState<Tab>(() => { const hash = window.location.hash.slice(1); return tabs.some((t) => t.id === hash) && hash !== "checkin" ? (hash as Tab) : "discover"; });
  const [area, setArea] = usePersisted<AreaId>("tasteproof-prototype-area", "alpharetta");
  const [showSample, setShowSample] = usePersisted<boolean>("tasteproof-prototype-show-sample", true);
  const [saved, setSaved] = usePersisted<string[]>("tasteproof-prototype-saved-places", []);
  const [checkIns, setCheckIns] = usePersisted<CheckIn[]>(keys.checkIns, []);
  const [observations, setObservations] = usePersisted<Observation[]>(keys.observations, []);
  const [ratings, setRatings] = usePersisted<MealRating[]>(keys.ratings, []);
  const [likes, setLikes] = usePersisted<string[]>(keys.likes, []);
  const [comments, setComments] = usePersisted<Comment[]>(keys.comments, []);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [flow, setFlow] = useState<Flow>(null);
  const [draft, setDraft] = useState<ReportDraft>({ note: "" });
  const [discover, setDiscover] = useState<DiscoverState>({ query: "", chip: "all", tab: "foryou" });
  const [mapState, setMapState] = useState<MapState>({ chip: "all", view: "map", selected: "" });
  const [foodTab, setFoodTab] = useState<FoodTab>("visited");
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => { const id = window.setTimeout(() => setLoading(false), 450); return () => window.clearTimeout(id); }, []);
  useEffect(() => { const id = window.setInterval(() => setNow(Date.now()), 30000); return () => window.clearInterval(id); }, []);
  useEffect(() => { if (window.location.hash.slice(1) !== tab) window.history.replaceState(null, "", `#${tab}`); }, [tab]);
  useEffect(() => { if (!areas.some((a) => a.id === area)) setArea("alpharetta"); }, [area, setArea]);

  const areaInfo = areaOf(area);
  const areaPlaces = useMemo(() => places.filter((p) => p.area === area), [area]);
  const live = useMemo(() => Object.fromEntries(places.map((p) => [p.id, rightNow(p.id, showSample, observations, now)])), [showSample, observations, now]);
  const history = useMemo(() => Object.fromEntries(places.map((p) => [p.id, historical(p.id, showSample, ratings)])), [showSample, ratings]);
  const patterns = useMemo(() => Object.fromEntries(places.map((p) => [p.id, live[p.id].notice ? null : history[p.id].pattern])) as Record<string, Pattern | null>, [live, history]);
  const ownSpots = areaPlaces.filter((p) => saved.includes(p.id)).map((p) => p.id);
  const usingSampleSpots = !ownSpots.length && showSample && sampleSpots[area].length > 0;
  const spotIds = ownSpots.length ? ownSpots : usingSampleSpots ? sampleSpots[area] : [];
  const slipped = spotIds.filter((id) => hasSlipped(live[id].notice));
  const friendsHere = useMemo(() => Object.fromEntries(places.map((p) => [p.id, friendsAt(p.id, showSample)]).filter(([, f]) => (f as Friend[]).length)) as Record<string, Friend[]>, [showSample]);

  // Feed: your own visits shared with friends or the public, plus SAMPLE friend check-ins. Only-me visits never appear.
  const posts = useMemo<Post[]>(() => {
    const own: Post[] = checkIns.filter((c) => c.audience !== "me").map((c) => ({ id: c.id, placeId: c.placeId, minutesAgo: Math.round((now - Date.parse(c.at)) / 60000), author: null, audience: c.audience, rating: ratings.find((r) => r.checkInId === c.id), sample: false }));
    const sample: Post[] = Object.entries(friendsHere).flatMap(([placeId, friends]) => friends.map((friend, i) => ({ id: `sample-${placeId}-${friend.initials}`, placeId, minutesAgo: sampleFriendMinutes[placeId]?.[i] ?? 30, author: friend, audience: "friends" as Audience, sample: true })));
    return [...own, ...sample].sort((a, b) => a.minutesAgo - b.minutesAgo);
  }, [checkIns, ratings, friendsHere, now]);

  const toggleSave = (id: string) => setSaved((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  const ctx: Ctx = {
    area, areaInfo, areaPlaces, showSample, live, history, patterns, saved, spotIds, usingSampleSpots, slipped,
    checkIns, observations, ratings, likes, comments, posts, friendsHere,
    openPlace: (id) => { setFlow(null); setDetailId(id); if (tab === "map") setMapState((s) => ({ ...s, selected: id })); },
    toggleSave,
    startCheckIn: (placeId) => setFlow({ kind: "checkin", placeId }),
    startReport: (placeId, checkInId) => { setDraft({ note: "" }); setFlow({ kind: "report", placeId, checkInId }); },
    startRating: (placeId, checkInId) => setFlow({ kind: "rate", placeId, checkInId }),
    confirmObservation: (placeId, from) => {
      const base = from === "sample" ? { crowd: live[placeId].crowd?.value, wait: live[placeId].wait?.value, service: live[placeId].service?.value } : { crowd: from.crowd, wait: from.wait, service: from.service };
      setObservations((prev) => [{ id: newId(), placeId, at: new Date().toISOString(), ...base, confirms: from === "sample" ? "sample" : from.id }, ...prev]);
      setNow(Date.now());
    },
    toggleLike: (postId) => setLikes((prev) => prev.includes(postId) ? prev.filter((x) => x !== postId) : [...prev, postId]),
    addComment: (postId, text) => setComments((prev) => [...prev, { id: newId(), postId, at: new Date().toISOString(), text }]),
    setShowSample, openArea: () => setFlow({ kind: "area" }),
  };

  const submitReport = async (placeId: string, checkInId: string | undefined, d: ReportDraft) => {
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    if (failNext) { failNext = false; throw new Error("Simulated network failure"); }
    const obs: Observation = { id: newId(), placeId, checkInId, at: new Date().toISOString(), note: d.note.trim() || undefined };
    if (d.crowd) obs.crowd = d.crowd;
    if (d.wait) obs.wait = d.wait;
    if (d.service && d.service !== "unobserved") obs.service = d.service;
    setObservations((prev) => [obs, ...prev]);
    setNow(Date.now());
    setDraft({ note: "" });
  };

  const goTab = (next: Tab) => { if (next === "checkin") { setFlow({ kind: "checkin" }); return; } setDetailId(null); if (next !== tab) { setTab(next); window.scrollTo(0, 0); } };
  const detailPlace = detailId ? places.find((p) => p.id === detailId) : undefined;
  const flowPlace = flow && "placeId" in flow && flow.placeId ? places.find((p) => p.id === flow.placeId) : undefined;
  const layered = Boolean(detailPlace || flow);

  return <div className="fp-app">
    <div className="fp-base" inert={layered || undefined} aria-hidden={layered || undefined}>
      <Header areaName={areaInfo.name} alerts={slipped.length} onArea={() => setFlow({ kind: "area" })} onAlerts={() => setFlow({ kind: "alerts" })} />
      <main className="fp-main" aria-label={tabs.find((t) => t.id === tab)?.label}>
        {tab === "discover" && <Discover ctx={ctx} state={discover} setState={(next) => setDiscover((s) => ({ ...s, ...next }))} loading={loading} onMap={() => goTab("map")} />}
        {tab === "map" && <MapScreen ctx={ctx} state={{ ...mapState, selected: areaPlaces.some((p) => p.id === mapState.selected) ? mapState.selected : areaPlaces[0].id }} setState={(next) => setMapState((s) => ({ ...s, ...next }))} />}
        {tab === "friends" && <Friends ctx={ctx} />}
        {tab === "food" && <MyFood ctx={ctx} tab={foodTab} setTab={setFoodTab} allPlaces={places} />}
      </main>
      <BottomNav tab={tab} onTab={goTab} />
    </div>

    {detailPlace && !flow && <Detail ctx={ctx} place={detailPlace} onClose={() => setDetailId(null)} />}
    {flow?.kind === "checkin" && <CheckInFlow ctx={ctx} allPlaces={places} initialPlaceId={flow.placeId} onClose={() => setFlow(null)} onDone={(placeId, audience) => {
      const c: CheckIn = { id: newId(), placeId, audience, at: new Date().toISOString() };
      setCheckIns((prev) => [c, ...prev]); setNow(Date.now());
      setFlow({ kind: "checkedin", placeId, checkInId: c.id, audience, reported: false, rated: false });
    }} />}
    {flow?.kind === "checkedin" && flowPlace && <Layer title="Checked in" label="Close" onClose={() => setFlow(null)}>
      <div className="fp-success"><CheckCircle2 size={44} aria-hidden /><h3>You're at {flowPlace.short}</h3>
        <p>{flow.audience === "me" ? "Saved to your own history only." : flow.audience === "friends" ? "Your friends can see this visit." : "This visit is public."}</p>
        {flow.reported && <p>Live report sent. Thanks.</p>}
        {!flow.reported && <button type="button" className="fp-btn is-wide" onClick={() => { setDraft({ note: "" }); setFlow({ kind: "report", placeId: flow.placeId, checkInId: flow.checkInId, then: { ...flow, reported: true } }); }}><Zap size={18} aria-hidden /> Add a quick live report</button>}
        {!flow.rated && <button type="button" className="fp-btn is-quiet is-wide" onClick={() => setFlow({ kind: "rate", placeId: flow.placeId, checkInId: flow.checkInId, then: { ...flow, rated: true } })}><Star size={18} aria-hidden /> Rate your meal</button>}
        <button type="button" className="fp-btn is-quiet is-wide" onClick={() => setFlow(null)}>Done</button></div>
    </Layer>}
    {flow?.kind === "report" && flowPlace && <ReportFlow place={flowPlace} checkedIn={Boolean(flow.checkInId)} draft={draft} setDraft={setDraft}
      onClose={() => setFlow(flow.then ? { ...(flow.then as Extract<Flow, { kind: "checkedin" }>), reported: observations.some((o) => o.checkInId === flow.checkInId) } : null)}
      onSubmit={(d) => submitReport(flow.placeId, flow.checkInId, d)} />}
    {flow?.kind === "rate" && flowPlace && <RateFlow place={flowPlace} onClose={() => setFlow(flow.then ? { ...(flow.then as Extract<Flow, { kind: "checkedin" }>), rated: false } : null)} onSave={(score, dish, notes) => {
      setRatings((prev) => [{ id: newId(), placeId: flow.placeId, checkInId: flow.checkInId, at: new Date().toISOString(), score, dish: dish || undefined, notes: notes || undefined }, ...prev]);
      setFlow(null); setDetailId(null); setFoodTab("ratings"); setTab("food"); window.scrollTo(0, 0);
    }} />}
    {flow?.kind === "area" && <AreaPicker current={area} options={areas} onPick={(id) => { setArea(id as AreaId); setMapState((s) => ({ ...s, selected: "" })); setFlow(null); }} onClose={() => setFlow(null)} />}
    {flow?.kind === "alerts" && <Alerts ctx={ctx} onClose={() => setFlow(null)} />}
  </div>;
}
