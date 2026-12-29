/**
 * Tasteproof: a live, crowd-reported read on nearby restaurants. Each restaurant
 * posts tonight's notice; every report re-issues it. Place records are sourced
 * facts, live conditions are labelled sample data, and the viewer's own reports
 * stay separate, dated entries.
 */
import {
  ArrowUpRight, Award, BellRing, Bookmark, BookmarkCheck, Camera, History, Check, ChevronDown, ChevronRight, Crown, FileImage, Flame, Frown, Heart,
  LocateFixed, Map as MapIcon, MapPin, Megaphone, Navigation, Search, Sparkles, Timer, Trophy, UserRound, UsersRound,
  UtensilsCrossed, Wine, X, NotebookPen, List, Zap,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { TasteproofMark } from "@/components/TasteproofMark";
import { SocialHome } from "@/components/SocialHome";
import { LiveMap } from "@/components/LiveMap";
import { DishPhoto, DriverBadges, EmptyNotice, FriendStack, friendsLine, NoticeRow, Placard, SourceStamp, Sticker, WaitText } from "@/components/Placard";
import {
  AreaId, areaOf, areas, hasSlipped, historyFor, Pattern, patternOf, sampleSpots, statusWords, driversOf,
  Badge, badgesFor, busyness, directionsUrl, Experience, Friend, friendsAt, KudoKey, noticeFor, Notice, overallRead, places, pointsFor,
  prettyDate, scoreLevel, streakDays, TimeWindow, totalPoints, Vibe, verdicts, VerdictId, vibeOf, vibeRank, vibeWords, windows,
} from "@/lib/live";

type Tab = "map" | "places" | "circle" | "visits" | "profile";
type SortKey = "vibe" | "wait" | "food" | "service" | "name";
type MapFilter = "all" | "hot" | "short" | "rough";
type Reward = { points: { label: string; points: number }[]; total: number; streak: number; newBadges: Badge[]; place: string; pizzaCount?: number; pizzaEarned?: boolean };

const kudoLabels: { key: KudoKey; label: string }[] = [{ key: "food", label: "Food" }, { key: "service", label: "Service" }, { key: "atmosphere", label: "Atmosphere" }];
const verdictVibes: Record<VerdictId, Vibe> = { great: "hot", good: "good", meh: "mixed", rough: "rough" };
const badgeHues: Record<string, number> = { first: 345, regular: 20, explorer: 190, tipster: 45, scout: 150, streak: 12, pizza: 0 };
const mapFilters: { id: MapFilter; label: string; icon: typeof Flame }[] = [
  { id: "all", label: "All", icon: MapIcon }, { id: "hot", label: "Hot", icon: Flame }, { id: "short", label: "Short wait", icon: Timer }, { id: "rough", label: "Rough", icon: Frown },
];
const waitOptions = [{ value: 0, label: "No wait", short: "None" }, { value: 10, label: "~10 min", short: "~10m" }, { value: 20, label: "~20 min", short: "~20m" }, { value: 30, label: "~30 min", short: "~30m" }, { value: 45, label: "45+ min", short: "45m+" }];
const navItems: { id: Tab; label: string; icon: typeof MapIcon }[] = [
  { id: "map", label: "Map", icon: MapIcon }, { id: "places", label: "Places", icon: List }, { id: "circle", label: "Circle", icon: UsersRound },
  { id: "visits", label: "Visits", icon: NotebookPen }, { id: "profile", label: "You", icon: UserRound },
];
const matchesFilter = (filter: MapFilter, notice: Notice | null) => filter === "all" || (filter === "hot" ? vibeOf(notice) === "hot" : filter === "rough" ? vibeOf(notice) === "rough" : Boolean(notice && notice.wait < 10));

function read<T>(key: string, fallback: T): T { try { const raw = window.localStorage.getItem(key); return raw ? (JSON.parse(raw) as T) : fallback; } catch { return fallback; } }
function write(key: string, value: unknown) { try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } }

/** A 1–5 score set like the wait strip: numbered cells, the picked one filled in its status colour. */
function ScoreStrip({ value, onChange, label }: { value: number; onChange: (score: number) => void; label: string }) {
  return <div className="segmented is-score" role="radiogroup" aria-label={label}>{[1, 2, 3, 4, 5].map((score) => <button key={score} type="button" role="radio" aria-checked={score === value} className={score === value ? `is-on level-${scoreLevel(score)}` : ""} onClick={() => onChange(score)} aria-label={`${score} out of 5`}>{score}</button>)}</div>;
}
/** Read-only score: five pips. */
function Pips({ value, label }: { value: number; label: string }) {
  return <span className="pips" role="img" aria-label={`${label}: ${value} out of 5`}>{[1, 2, 3, 4, 5].map((score) => <i key={score} className={score <= value ? `is-on level-${scoreLevel(value)}` : ""} />)}</span>;
}

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = window.setInterval(() => setNow(new Date()), 30000); return () => window.clearInterval(id); }, []);
  return now.toLocaleString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" });
}

export default function Home() {
  const clock = useClock();
  const [tab, setTab] = useState<Tab>(() => { const hash = window.location.hash.slice(1); return navItems.some((item) => item.id === hash) ? (hash as Tab) : "map"; });
  const [mapFilter, setMapFilter] = useState<MapFilter>("all");
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("now");
  const [showSample, setShowSample] = useState(true);
  const [restamp, setRestamp] = useState("");
  const [selectedPlaceId, setSelectedPlaceId] = useState("delfina");
  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [isCaptureOpen, setIsCaptureOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [overall, setOverall] = useState(0); const [verdict, setVerdict] = useState<VerdictId | null>(null); const [recommend, setRecommend] = useState(false); const [showDetails, setShowDetails] = useState(false); const [isPicking, setIsPicking] = useState(false);
  const [wait, setWait] = useState<number | null>(null);
  const [kudos, setKudos] = useState<Record<KudoKey, number>>({ food: 0, service: 0, atmosphere: 0 });
  const [review, setReview] = useState(""); const [dish, setDish] = useState(""); const [isPizzaDish, setIsPizzaDish] = useState(false);
  const [photoName, setPhotoName] = useState(""); const [photoUrl, setPhotoUrl] = useState("");
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [query, setQuery] = useState(""); const [sortKey, setSortKey] = useState<SortKey>("vibe");
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([]);
  const [cuisineFilter, setCuisineFilter] = useState("All"); const [cocktailFilter, setCocktailFilter] = useState(false);
  const [planningNotes, setPlanningNotes] = useState<Record<string, string>>({});
  const [dinnerDraftPlaceId, setDinnerDraftPlaceId] = useState(""); const [dinnerDraftNote, setDinnerDraftNote] = useState("");
  const [circleComposerExperienceId, setCircleComposerExperienceId] = useState<string | undefined>();
  const [isProofCardOpen, setIsProofCardOpen] = useState(false);
  const [reward, setReward] = useState<Reward | null>(null);
  const [area, setArea] = useState<AreaId>("mission");
  const [dismissedAlerts, setDismissedAlerts] = useState<string[]>([]);

  useEffect(() => {
    setExperiences(read<Experience[]>("tasteproof-prototype-experiences", []));
    setSavedPlaceIds(read<string[]>("tasteproof-prototype-saved-places", []));
    setPlanningNotes(read<Record<string, string>>("tasteproof-prototype-planning-notes", {}));
    setShowSample(read<boolean>("tasteproof-prototype-show-sample", true));
    const savedArea = read<AreaId>("tasteproof-prototype-area", "mission");
    if (areas.some((item) => item.id === savedArea)) { setArea(savedArea); if (savedArea !== "mission") setSelectedPlaceId(places.find((place) => place.area === savedArea)!.id); }
    const draft = read<{ placeId?: string; note?: string }>("tasteproof-prototype-dinner-draft", {});
    setDinnerDraftPlaceId(draft.placeId ?? ""); setDinnerDraftNote(draft.note ?? "");
  }, []);

  const areaInfo = areaOf(area);
  const areaPlaces = useMemo(() => places.filter((place) => place.area === area), [area]);
  const selectedPlace = places.find((place) => place.id === selectedPlaceId) ?? areaPlaces[0];
  const notices = useMemo(() => Object.fromEntries(places.map((place) => [place.id, noticeFor(place.id, timeWindow, showSample, experiences)])) as Record<string, Notice | null>, [timeWindow, showSample, experiences]);
  const nowNotices = useMemo(() => Object.fromEntries(places.map((place) => [place.id, noticeFor(place.id, "now", showSample, experiences)])) as Record<string, Notice | null>, [showSample, experiences]);
  const patterns = useMemo(() => Object.fromEntries(places.map((place) => [place.id, patternOf(historyFor(place.id, showSample, experiences))])) as Record<string, Pattern | null>, [showSample, experiences]);
  // My spots: the places the viewer rotates through. Until they save their own, the suburb shows SAMPLE spots.
  const ownSpots = areaPlaces.filter((place) => savedPlaceIds.includes(place.id)).map((place) => place.id);
  const usingSampleSpots = !ownSpots.length && showSample && sampleSpots[area].length > 0;
  const spotIds = ownSpots.length ? ownSpots : usingSampleSpots ? sampleSpots[area] : [];
  // For your spots, trouble first: rough, mixed, good, then places with only recent history.
  const concernOf = (id: string) => { const vibe = vibeOf(notices[id]); return notices[id] ? ({ rough: 0, mixed: 1, hot: 2, good: 2, none: 4 } as Record<Vibe, number>)[vibe] : patterns[id] ? 3 : 4; };
  const rankOf = (id: string) => notices[id] ? vibeRank(notices[id]) : patterns[id] ? 35 : 50;
  const hotSorted = useMemo(() => [...areaPlaces].sort((a, b) => (areaInfo.kind === "suburb" ? Number(spotIds.includes(b.id)) - Number(spotIds.includes(a.id)) || concernOf(a.id) - concernOf(b.id) : 0) || rankOf(a.id) - rankOf(b.id) || a.walkMinutes - b.walkMinutes), [areaPlaces, notices, patterns, spotIds.join()]);
  const shownPlaces = hotSorted.filter((place) => matchesFilter(mapFilter, notices[place.id]));
  const dimmedIds = areaPlaces.filter((place) => !matchesFilter(mapFilter, notices[place.id])).map((place) => place.id);
  const slipped = spotIds.filter((id) => hasSlipped(nowNoticeOf(id)));
  const alerts = slipped.filter((id) => !dismissedAlerts.includes(id));
  function nowNoticeOf(id: string) { return noticeFor(id, "now", showSample, experiences); }
  const hotNow = areaPlaces.filter((place) => vibeOf(notices[place.id]) === "hot");
  const leadIds = areaInfo.kind === "suburb" ? [...spotIds].sort((a, b) => Number(slipped.includes(b)) - Number(slipped.includes(a)) || concernOf(a) - concernOf(b))
    : (hotNow.length ? hotNow : hotSorted.slice(0, 3)).map((place) => place.id);
  const friendMap = useMemo(() => Object.fromEntries(places.map((place) => [place.id, friendsAt(place.id, showSample)])) as Record<string, Friend[]>, [showSample]);
  const filterCounts = useMemo(() => Object.fromEntries(mapFilters.map(({ id }) => [id, areaPlaces.filter((place) => matchesFilter(id, notices[place.id])).length])) as Record<MapFilter, number>, [notices, areaPlaces]);
  const pickIds = useMemo(() => Array.from(new Set(experiences.filter((experience) => experience.recommend).map((experience) => experience.placeId))), [experiences]);
  const points = useMemo(() => totalPoints(experiences), [experiences]);
  const streak = useMemo(() => streakDays(experiences), [experiences]);
  const badges = useMemo(() => badgesFor(experiences), [experiences]);
  const filteredPlaces = useMemo(() => {
    let scoped = cuisineFilter === "All" ? areaPlaces : areaPlaces.filter((place) => place.cuisinePath === cuisineFilter);
    if (cocktailFilter) scoped = scoped.filter((place) => place.hasOfficialCocktailSample);
    scoped = scoped.filter((place) => `${place.name} ${place.cuisine} ${place.address}`.toLowerCase().includes(query.toLowerCase()));
    return [...scoped].sort((a, b) => {
      if (sortKey === "name") return a.name.localeCompare(b.name);
      const na = nowNotices[a.id], nb = nowNotices[b.id];
      if (sortKey === "vibe") return vibeRank(na) - vibeRank(nb) || a.walkMinutes - b.walkMinutes;
      if (!na || !nb) return na ? -1 : nb ? 1 : a.name.localeCompare(b.name);
      return sortKey === "wait" ? na.wait - nb.wait : sortKey === "food" ? nb.food - na.food : nb.service - na.service;
    });
  }, [cocktailFilter, cuisineFilter, query, sortKey, nowNotices, areaPlaces]);
  const selectedExperiences = experiences.filter((experience) => experience.placeId === selectedPlaceId);
  const uniqueVisitedPlaces = new Set(experiences.map((experience) => experience.placeId)).size;
  const dishPaths = useMemo(() => { const tally = new Map<string, number>(); experiences.filter((experience) => experience.dish.trim()).forEach((experience) => tally.set(experience.dish.trim(), (tally.get(experience.dish.trim()) ?? 0) + 1)); return Array.from(tally.entries()).sort((a, b) => b[1] - a[1]); }, [experiences]);
  const pizzaVisits = useMemo(() => experiences.filter((experience) => experience.pizzaVisit), [experiences]);
  const pizzaPlaceCount = useMemo(() => new Set(pizzaVisits.map((experience) => experience.placeId)).size, [pizzaVisits]);
  const pizzaExpertEarned = pizzaVisits.length >= 3;
  const cuisineFilters = ["All", ...Array.from(new Set(areaPlaces.map((place) => place.cuisinePath)))];
  const comparison = selectedExperiences.length >= 2 ? { latest: selectedExperiences[0], previous: selectedExperiences[1], delta: selectedExperiences[0].overall - selectedExperiences[1].overall } : null;
  const italianCount = experiences.filter((experience) => experience.cuisinePath === "Italian").length;

  function go(next: Tab) { setTab(next); setIsRecordOpen(false); window.history.replaceState(null, "", next === "map" ? window.location.pathname : `#${next}`); window.scrollTo({ top: 0 }); }
  function openRecord(placeId: string) { setSelectedPlaceId(placeId); setIsRecordOpen(true); }
  function openCapture(placeId = selectedPlaceId) { setSelectedPlaceId(placeId); setIsRecordOpen(false); setIsCaptureOpen(true); setIsChecking(false); setIsVerified(false); setOverall(0); setVerdict(null); setRecommend(false); setShowDetails(false); setIsPicking(false); setWait(null); setKudos({ food: 0, service: 0, atmosphere: 0 }); setReview(""); setDish(""); setIsPizzaDish(false); setPhotoName(""); setPhotoUrl(""); }
  function pickVerdict(id: VerdictId) { setVerdict(id); setOverall(verdicts.find((item) => item.id === id)!.overall); }
  const draftPoints = pointsFor({ wait: wait ?? undefined, kudos, review, dish, photoUrl, recommend });
  function selectImage(event: React.ChangeEvent<HTMLInputElement>) { const file = event.currentTarget.files?.[0]; if (!file) return; setPhotoName(file.name); setPhotoUrl(URL.createObjectURL(file)); }
  function switchArea(next: AreaId) {
    setArea(next); write("tasteproof-prototype-area", next); setMapFilter("all"); setCuisineFilter("All"); setCocktailFilter(false);
    setSelectedPlaceId(next === "mission" ? "delfina" : places.find((place) => place.area === next)!.id);
  }
  function toggleSample() { setShowSample((current) => { write("tasteproof-prototype-show-sample", !current); return !current; }); }
  function saveExperience(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!overall || isChecking) return;
    // The check-in is simulated: posting runs it, so a report is two taps (verdict, then post).
    setIsChecking(true);
    window.setTimeout(() => {
      setIsChecking(false); setIsVerified(true);
      const qualifiesPizza = selectedPlace.cuisinePath === "Italian" && isPizzaDish && Boolean(dish.trim());
      const nextPizzaCount = pizzaVisits.length + (qualifiesPizza ? 1 : 0);
      const created: Experience = { id: crypto.randomUUID(), placeId: selectedPlace.id, place: selectedPlace.name, cuisinePath: selectedPlace.cuisinePath, overall, kudos, dish: dish.trim(), review: review.trim(), photoName: photoName || undefined, photoUrl: photoUrl || undefined, pizzaVisit: qualifiesPizza, savedAt: prettyDate(), wait: wait ?? undefined, createdAt: new Date().toISOString(), recommend: recommend || undefined };
      const next = [created, ...experiences];
      const before = new Set(badgesFor(experiences).filter((badge) => badge.earned).map((badge) => badge.id));
      const earned = pointsFor(created);
      setExperiences(next); write("tasteproof-prototype-experiences", next);
      setIsCaptureOpen(false); setTimeWindow("now"); setRestamp(created.id); setMapFilter("all");
      if (tab !== "map" && tab !== "places") go("map");
      setReward({ points: earned.parts, total: earned.total, streak: streakDays(next), newBadges: badgesFor(next).filter((badge) => badge.earned && !before.has(badge.id)), place: selectedPlace.name, ...(qualifiesPizza ? { pizzaCount: nextPizzaCount, pizzaEarned: nextPizzaCount >= 3 } : {}) });
    }, 650);
  }
  function clearExperiences() { try { window.localStorage.removeItem("tasteproof-prototype-experiences"); } catch { /* storage unavailable */ } setExperiences([]); }
  function toggleSavedPlace(placeId: string) { setSavedPlaceIds((current) => { const next = current.includes(placeId) ? current.filter((id) => id !== placeId) : [...current, placeId]; write("tasteproof-prototype-saved-places", next); return next; }); }
  function savePlanningNote(placeId: string, note: string) { setPlanningNotes((current) => { const next = { ...current, [placeId]: note }; write("tasteproof-prototype-planning-notes", next); return next; }); }
  function saveDinnerDraft(placeId: string, note: string) { setDinnerDraftPlaceId(placeId); setDinnerDraftNote(note); write("tasteproof-prototype-dinner-draft", { placeId, note }); }

  const selectedNotice = notices[selectedPlace.id];
  const selectedPattern = selectedNotice ? null : patterns[selectedPlace.id];
  const selectedVibe: Vibe = selectedNotice ? vibeOf(selectedNotice) : selectedPattern ? selectedPattern.vibe : "none";
  const selectedWords = selectedNotice ? statusWords(selectedNotice) : selectedPattern ? selectedPattern.words : vibeWords.none;
  const anySheetOpen = isRecordOpen || isCaptureOpen || isProofCardOpen || Boolean(reward);
  useEffect(() => {
    if (!anySheetOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Close the top-most sheet only.
      if (reward) setReward(null); else if (isCaptureOpen) setIsCaptureOpen(false); else if (isProofCardOpen) setIsProofCardOpen(false); else setIsRecordOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [anySheetOpen, reward, isCaptureOpen, isProofCardOpen]);

  return <div className="app">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar">
      <button className="brand" type="button" onClick={() => go("map")} aria-label="Tasteproof, back to the map"><TasteproofMark className="brand-mark" /><span>Tasteproof</span></button>
      <nav className="topnav" aria-label="Primary">{navItems.map(({ id, label }) => <button key={id} type="button" className={tab === id ? "is-active" : ""} aria-current={tab === id ? "page" : undefined} onClick={() => go(id)}>{label}</button>)}</nav>
      <div className="topbar-end">
        <span className="where"><b>{areaInfo.name}</b><span>{clock}</span></span>
        <button className="points-pill" type="button" onClick={() => go("profile")} aria-label={`${points} points${streak ? `, ${streak}-day streak` : ""}. Open your profile`}><Zap size={15} fill="currentColor" aria-hidden /><b>{points}</b><span className="points-unit">pts</span>{streak > 0 && <span className="points-streak"><Flame size={13} fill="currentColor" aria-hidden />{streak}</span>}</button>
        <button className="btn btn-report topbar-report" type="button" onClick={() => openCapture()}><Megaphone size={18} aria-hidden /> Report</button>
      </div>
    </header>

    <main id="main" className="main">
      {tab === "map" && <section className="map-page" aria-labelledby="map-title">
        <h1 id="map-title" className="sr-only">What's happening near you tonight</h1>
        <div className="map-column">
          <div className="area-switch" role="radiogroup" aria-label="Example area">{areas.map((item) => <button key={item.id} type="button" role="radio" aria-checked={area === item.id} className={area === item.id ? "is-on" : ""} onClick={() => switchArea(item.id)}><b>{item.name}</b><small>{item.kind === "city" ? "City" : "Suburb"}</small></button>)}</div>
          <section className={`lead is-${areaInfo.kind}`} aria-labelledby="lead-title">
            <div className="lead-head"><h2 id="lead-title">{areaInfo.lead}</h2>{(usingSampleSpots || (areaInfo.kind === "city" && showSample)) && <SourceStamp source="sample" />}</div>
            {alerts.map((id) => { const place = places.find((item) => item.id === id)!; const why = driversOf(nowNoticeOf(id)).filter((driver) => driver.severity > 0).map((driver) => driver.label.toLowerCase()).join(", "); return <div key={id} className="spot-alert" role="status">
              <BellRing size={18} aria-hidden />
              <p><b>{place.short} slipped tonight.</b> {why ? `${why[0].toUpperCase()}${why.slice(1)} compared with its usual.` : "Worse than its usual."}</p>
              <button className="link-btn" type="button" onClick={() => setSelectedPlaceId(id)}>See it</button>
              <button className="btn btn-icon" type="button" onClick={() => setDismissedAlerts((current) => [...current, id])} aria-label={`Dismiss the alert for ${place.name}`}><X size={16} /></button>
            </div>; })}
            {leadIds.length ? <div className="lead-strip">{leadIds.map((id) => { const place = places.find((item) => item.id === id)!; const notice = notices[id]; const pattern = notice ? null : patterns[id]; const vibe = notice ? vibeOf(notice) : pattern ? pattern.vibe : "none";
              return <button key={id} type="button" className={`lead-card vibe-${vibe} ${slipped.includes(id) && areaInfo.kind === "suburb" ? "is-slipped" : ""} ${id === selectedPlace.id ? "is-on" : ""}`} onClick={() => setSelectedPlaceId(id)} aria-pressed={id === selectedPlace.id}>
                <span className="map-pin-badge"><Sticker vibe={vibe} size={1} className={pattern ? "is-history" : ""} />{notice && <DriverBadges notice={notice} bare />}</span>
                <span className="lead-copy"><b>{place.short}</b><small>{notice ? statusWords(notice) : pattern ? <><History size={11} aria-hidden /> {pattern.words}</> : "No reports"}</small></span>
              </button>; })}</div>
              : <p className="quiet lead-empty">Save the places you rotate through with <b>Add to my spots</b>. They show here first, with an alert if one slips.</p>}
            {usingSampleSpots && <p className="lead-note">Sample spots. Add your own and they replace these.</p>}
          </section>
          <div className="map-frame">
            <LiveMap places={areaPlaces} area={area} patterns={patterns} notices={notices} selectedId={selectedPlace.id} onSelect={setSelectedPlaceId} issueKey={`${timeWindow}-${showSample}`} showSample={showSample} pickIds={pickIds} dimmedIds={dimmedIds} friends={friendMap}>
              <div className="map-controls">
                <div className="filter-chips" role="radiogroup" aria-label="Show on the map">{mapFilters.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="radio" aria-checked={mapFilter === id} className={`filter-chip is-${id} ${mapFilter === id ? "is-on" : ""}`} onClick={() => setMapFilter(id)}>{id === "hot" || id === "rough" ? <Sticker vibe={id} size={0} className="chip-sticker" /> : <Icon size={15} aria-hidden />}{label}{id !== "all" && <span className="chip-count">{filterCounts[id]}</span>}</button>)}</div>
              </div>
              <div className="map-dock">
                <div className="segmented is-time" role="radiogroup" aria-label="When">{windows.map((item) => <button key={item.id} type="button" role="radio" aria-checked={timeWindow === item.id} className={timeWindow === item.id ? "is-on" : ""} aria-label={item.label} onClick={() => setTimeWindow(item.id)}><span className="label-long" aria-hidden>{item.label}</span><span className="label-short" aria-hidden>{item.short}</span></button>)}</div>
                <button className="map-fab" type="button" aria-label="Show my nearest place" onClick={() => setSelectedPlaceId([...areaPlaces].sort((x, y) => x.walkMinutes - y.walkMinutes)[0].id)}><LocateFixed size={19} aria-hidden /></button>
              </div>
              <div className={`map-peek vibe-${selectedVibe}`}>
                <button type="button" className="map-peek-main" onClick={() => document.getElementById("place-card")?.scrollIntoView({ behavior: "smooth", block: "start" })} aria-label={`${selectedPlace.name}, ${selectedWords}${selectedPattern ? ", recent history" : ""}. Show details`}>
                  <Sticker vibe={selectedVibe} size={2} className={selectedPattern ? "is-history" : ""} />
                  <span className="peek-copy">
                    <b>{selectedPlace.name}</b>
                    <small><MapPin size={12} aria-hidden /> {selectedPlace.address} · {selectedPlace.walkMinutes} min</small>
                    <span className="peek-chips"><span className={`peek-chip vibe-${selectedVibe}`}>{selectedPattern && <History size={12} aria-hidden />}{selectedWords}</span>{selectedNotice ? <span className="peek-chip"><WaitText notice={selectedNotice} /></span> : selectedPattern && <span className="peek-chip">Recent history</span>}{friendMap[selectedPlace.id].length > 0 && <span className="peek-chip is-friends"><FriendStack friends={friendMap[selectedPlace.id]} max={2} /></span>}</span>
                    {selectedNotice && <DriverBadges notice={selectedNotice} />}
                  </span>
                </button>
                <div className="peek-actions">
                  <a className="peek-btn" href={directionsUrl(selectedPlace)} target="_blank" rel="noreferrer" aria-label={`Directions to ${selectedPlace.name}`}><Navigation size={18} aria-hidden /></a>
                  <button className="peek-btn is-report" type="button" onClick={() => openCapture(selectedPlace.id)} aria-label={`Report from ${selectedPlace.name}`}><Megaphone size={18} aria-hidden /></button>
                </div>
              </div>
            </LiveMap>
          </div>
          <ul className="map-key" aria-label="Map key">
            <li><Sticker vibe="hot" size={0} />Hot</li>
            <li><Sticker vibe="good" size={0} />Good</li>
            <li><Sticker vibe="mixed" size={0} />Mixed</li>
            <li><Sticker vibe="rough" size={0} />Rough</li>
            {areaInfo.kind === "suburb" && <li><Sticker vibe="good" size={0} className="is-history" />Recent history</li>}
            <li className="key-size"><span className="key-sizes" aria-hidden><i /><i /><i /></span>Bigger = busier</li>
          </ul>
        </div>
        <aside className="map-rail" id="place-card" aria-label="Selected place">
          <Placard place={selectedPlace} notice={selectedNotice} window={timeWindow} saved={savedPlaceIds.includes(selectedPlace.id)} onReport={() => openCapture(selectedPlace.id)} onOpen={() => openRecord(selectedPlace.id)} onSave={() => toggleSavedPlace(selectedPlace.id)} restamp={restamp} visits={selectedExperiences} friends={friendMap[selectedPlace.id]} pattern={patterns[selectedPlace.id]} />
          <section className="nearby" aria-labelledby="nearby-title">
            <div className="nearby-head"><h2 id="nearby-title">{mapFilter === "hot" ? "Hot right now" : mapFilter === "short" ? "Walk right in" : mapFilter === "rough" ? "Having a rough night" : areaInfo.kind === "suburb" ? "Your spots first" : "Best bets tonight"}</h2>{showSample && <SourceStamp source="sample" />}</div>
            {shownPlaces.length ? <div className="notice-list">{shownPlaces.map((place) => <NoticeRow key={place.id} place={place} notice={notices[place.id]} pattern={patterns[place.id]} spot={spotIds.includes(place.id)} friends={friendMap[place.id]} picked={pickIds.includes(place.id)} selected={place.id === selectedPlace.id} onSelect={() => setSelectedPlaceId(place.id)} />)}</div>
              : <p className="quiet nearby-empty">Nothing matches right now. <button className="link-btn" type="button" onClick={() => setMapFilter("all")}>Show all places</button></p>}
          </section>
          <p className="sample-note">{showSample ? (areaInfo.kind === "suburb" ? <>The Alpharetta places are real restaurants, but tonight's readings and their history are <b>sample data</b>, not real opinions of them. Dish photos are examples, not taken at these places. Your own reports replace the readings.</> : <>Live conditions shown here are <b>sample data</b> for this prototype, not real opinions of these restaurants. Your own reports replace them.</>) : <>Sample conditions are off. Only your own reports appear.</>} <button className="link-btn" type="button" onClick={toggleSample}>{showSample ? "Hide sample data" : "Show sample data"}</button></p>
        </aside>
      </section>}

      {tab === "places" && <section className="page" aria-labelledby="places-title">
        <header className="page-head"><div><h1 id="places-title">Places</h1><p>{area === "mission" ? "Six Mission restaurants with real addresses from their own sites, and how tonight is going at each." : "Six Alpharetta restaurants with addresses from their own sites or listings, judged against their own usual."}</p></div></header>
        <div className="toolbar">
          <label className="search"><Search size={18} aria-hidden /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, cuisine, or street" aria-label="Search places" /></label>
          <label className="sort"><span>Sort</span><select value={sortKey} onChange={(event) => setSortKey(event.target.value as SortKey)}><option value="vibe">Best bets tonight</option><option value="wait">Shortest wait</option><option value="food">Best food tonight</option><option value="service">Best service tonight</option><option value="name">A to Z</option></select></label>
        </div>
        <div className="chips" role="group" aria-label="Filter places">{cuisineFilters.map((filter) => <button type="button" key={filter} className={cuisineFilter === filter ? "is-on" : ""} aria-pressed={cuisineFilter === filter} onClick={() => setCuisineFilter(filter)}>{filter}</button>)}<button type="button" className={cocktailFilter ? "is-on" : ""} aria-pressed={cocktailFilter} onClick={() => setCocktailFilter((current) => !current)}><Wine size={15} aria-hidden /> Cocktails</button></div>
        {cocktailFilter && <p className="field-help">Cocktails uses a dated first-party menu sample. Check current drinks with the restaurant.</p>}
        <div className="place-table" role="list">{filteredPlaces.map((place) => {
          const notice = nowNotices[place.id];
          const personal = experiences.find((experience) => experience.placeId === place.id);
          const vibe = vibeOf(notice);
          return <article className="place-row" role="listitem" key={place.id}>
            <span className={`place-row-status vibe-${vibe}`}><Sticker vibe={vibe} size={notice && busyness(notice) === 2 ? 2 : 1} /><b>{notice ? (notice.wait ? `${notice.wait}m` : "No wait") : "—"}</b><small>{vibeWords[vibe]}</small></span>
            {place.photo && <DishPhoto place={place} compact />}
            <div className="place-row-copy">
              <h3><button type="button" className="link-title" onClick={() => openRecord(place.id)}>{place.name}</button>{pickIds.includes(place.id) && <span className="pick-tag"><Heart size={12} fill="currentColor" aria-hidden /> Your pick</span>}</h3>
              {friendMap[place.id].length > 0 && <p className="row-friends"><FriendStack friends={friendMap[place.id]} max={3} /> {friendsLine(friendMap[place.id])}</p>}
              {notice && <p className="row-drivers"><WaitText notice={notice} suffix=" wait" /><DriverBadges notice={notice} /></p>}
              <p className="row-address"><MapPin size={14} aria-hidden /> <b>{place.address}</b> · {place.walkMinutes} min {place.area === "mission" ? "walk" : "drive"}{place.isSample && <span className="source-stamp is-place">Sample place</span>}</p>
              <p>{place.cuisine}</p>
              {notice && <p className="place-row-scores"><span><i className={`swatch level-${scoreLevel(notice.food)}`} aria-hidden /> Food {notice.food.toFixed(1)}</span><span><i className={`swatch level-${scoreLevel(notice.service)}`} aria-hidden /> Service {notice.service.toFixed(1)}</span>{notice.withSample && <SourceStamp source="sample" />}<SourceStamp source={notice.source} /></p>}
            </div>
            <div className="place-row-actions">
              <button className={`btn btn-icon ${savedPlaceIds.includes(place.id) ? "is-on" : ""}`} type="button" onClick={() => toggleSavedPlace(place.id)} aria-pressed={savedPlaceIds.includes(place.id)} aria-label={savedPlaceIds.includes(place.id) ? `Remove ${place.name} from my spots` : `Add ${place.name} to my spots`}>{savedPlaceIds.includes(place.id) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}</button>
              {personal && <button className="btn btn-line" type="button" onClick={() => { setCircleComposerExperienceId(personal.id); go("circle"); }}>Share</button>}
              <button className="btn btn-report" type="button" onClick={() => openCapture(place.id)}><Megaphone size={17} aria-hidden /> Report</button>
            </div>
          </article>;
        })}
          {filteredPlaces.length === 0 && <EmptyNotice band="No match" title="No places match" action={<button className="btn btn-line" type="button" onClick={() => { setQuery(""); setCuisineFilter("All"); setCocktailFilter(false); }}>Clear filters</button>}>{cocktailFilter ? "No place with a sourced cocktail menu matches. Clear Cocktails or try another search." : "Try another name or cuisine."}</EmptyNotice>}
        </div>
        <p className="sample-note">Names, cuisines, addresses, and links come from each restaurant’s official site{area === "mission" ? "" : " or a public listing"}. {area === "mission" ? "" : "Dish photos are free-licensed examples from Wikimedia Commons, not taken at these places. "}{showSample ? "Waits and scores are sample data." : "Waits and scores appear once you report."}</p>
      </section>}

      {tab === "circle" && <SocialHome places={places} experiences={experiences} savedPlaceIds={savedPlaceIds} draftPlaceId={dinnerDraftPlaceId} draftNote={dinnerDraftNote} composerExperienceId={circleComposerExperienceId} onComposerHandled={() => setCircleComposerExperienceId(undefined)} onDraftPlaceChange={(placeId) => saveDinnerDraft(placeId, dinnerDraftNote)} onDraftNoteChange={(note) => saveDinnerDraft(dinnerDraftPlaceId, note)} onOpenPlace={openRecord} onOpenPlaces={() => go("map")} onCapture={() => openCapture()} />}

      {tab === "visits" && <section className="page" aria-labelledby="visits-title">
        <header className="page-head"><div><h1 id="visits-title">My visits</h1><p>Every report is its own dated page. Go back next week and the record keeps both.</p></div><button className="btn btn-report" type="button" onClick={() => openCapture()}><Megaphone size={18} aria-hidden /> Report</button></header>
        {experiences.length === 0 ? <EmptyNotice band="No notice yet" title="Your first report goes here" action={<button className="btn btn-ink" type="button" onClick={() => go("map")}>Open the map</button>}>Tap Report, pick how tonight is going, and post. Two taps, about ten seconds, and every report earns points.</EmptyNotice>
          : <ol className="visit-list">{experiences.map((experience, index) => <li key={experience.id} className="visit">
            <div className="visit-date"><b>{experience.savedAt}</b><span>Visit {experiences.length - index}</span></div>
            <div className="visit-body">
              <h3><button type="button" className="link-title" onClick={() => openRecord(experience.placeId)}>{experience.place}</button></h3>
              <div className="visit-score"><Pips value={experience.overall} label="Overall" /><b>{experience.overall}/5</b><span>{overallRead(experience.overall)}</span></div>
              <p className="visit-facts">
                {experience.wait !== undefined && <span>Wait {experience.wait ? `${experience.wait} min` : "none"}</span>}
                {kudoLabels.map(({ key, label }) => experience.kudos[key] ? <span key={key}>{label} {experience.kudos[key]}/5</span> : null)}
                {experience.dish && <span><UtensilsCrossed size={14} aria-hidden /> {experience.dish}</span>}
              </p>
              {experience.recommend && <p className="tag-line"><Heart size={14} fill="currentColor" aria-hidden /> You recommend it</p>}
              {experience.pizzaVisit && <p className="tag-line"><Sparkles size={14} aria-hidden /> Counts toward Pizza Expert</p>}
              <p className="visit-points"><Zap size={13} fill="currentColor" aria-hidden /> +{pointsFor(experience).total} points</p>
              {experience.review && <blockquote>{experience.review}</blockquote>}
            </div>
            {experience.photoUrl && <figure className="visit-photo"><img src={experience.photoUrl} alt={`Your photo from ${experience.place}`} /><figcaption><FileImage size={13} aria-hidden /> {experience.photoName}</figcaption></figure>}
          </li>)}</ol>}
        {experiences.length > 0 && <button className="link-btn is-danger" type="button" onClick={clearExperiences}>Clear test history in this browser</button>}
      </section>}

      {tab === "profile" && <section className="page" aria-labelledby="profile-title">
        <header className="page-head profile-head"><div className="identity"><span className="avatar">JJ</span><div><h1 id="profile-title">JJ</h1><p>Titles are earned by showing up, report by report.</p></div></div><button className="btn btn-line" type="button" onClick={() => setIsProofCardOpen(true)}>Preview proof card <ArrowUpRight size={16} /></button></header>
        <dl className="stats">
          <div><dt>Points</dt><dd><Zap size={22} fill="currentColor" aria-hidden className="stat-icon" />{points}</dd></div>
          <div><dt>Streak</dt><dd><Flame size={22} fill={streak ? "currentColor" : "none"} aria-hidden className="stat-icon is-streak" />{streak}<small>{streak === 1 ? " day" : " days"}</small></dd></div>
          <div><dt>Reports</dt><dd>{experiences.length}</dd></div>
          <div><dt>Places</dt><dd>{uniqueVisitedPlaces}</dd></div>
        </dl>
        {experiences.length === 0 && <p className="profile-line">No reports yet. Every report earns at least 10 points, and tips, picks and photos earn more.</p>}
        <section className="panel badges-panel" aria-labelledby="badges-title">
          <h2 id="badges-title">Badges</h2>
          <ul className="badges">{badges.map((badge) => <li key={badge.id} className={badge.earned ? "is-earned" : ""} style={{ ["--h" as string]: badgeHues[badge.id] ?? 20 }}>
            <span className="badge-seal" aria-hidden>{badge.earned ? <Award size={22} /> : <span>{badge.progress}/{badge.goal}</span>}</span>
            <span><b>{badge.name}</b><small>{badge.earned ? "Earned" : badge.rule}</small></span>
          </li>)}</ul>
        </section>
        <div className="profile-grid">
          <section className="panel" aria-labelledby="paths-title">
            <h2 id="paths-title">Taste Maker paths</h2>
            <p className="panel-intro">Five checked-in reports within one cuisine earn its Taste Maker title.</p>
            <ul className="paths">{["Italian", "Mexican", "Thai", "Nepalese"].map((path) => { const count = experiences.filter((experience) => experience.cuisinePath === path).length; const earned = count >= 5; return <li key={path} className={earned ? "is-earned" : ""}>
              <span className="path-name">{earned && <Crown size={16} aria-hidden />}{path}</span>
              <span className="meter" aria-hidden><span style={{ width: `${Math.min(count / 5, 1) * 100}%` }} /></span>
              <span className="path-count">{Math.min(count, 5)}/5</span>
              <button className="link-btn" type="button" onClick={() => { setSelectedPlaceId(path === "Nepalese" ? "base-camp" : path === "Mexican" ? "papalote" : path === "Thai" ? "lers-ros" : "delfina"); go("map"); }}>Find on map</button>
            </li>; })}</ul>
          </section>
          <section className={`panel pizza-panel ${pizzaExpertEarned ? "is-earned" : ""}`} aria-labelledby="pizza-title">
            <h2 id="pizza-title">{pizzaExpertEarned ? <><Crown size={20} aria-hidden /> Pizza Expert</> : "Pizza Expert"}</h2>
            <p className="panel-intro">Three checked-in Italian reports with a named pizza. {pizzaPlaceCount} place{pizzaPlaceCount === 1 ? "" : "s"} so far.</p>
            <div className="steps" aria-label={`${pizzaVisits.length} of 3 pizza reports`}>{[1, 2, 3].map((step) => <span key={step} className={pizzaVisits.length >= step ? "is-done" : ""}>{pizzaVisits.length >= step ? <Check size={16} /> : step}</span>)}</div>
            <button className="btn btn-ink" type="button" onClick={() => openCapture("pizzeria-delfina")}>Report a pizza</button>
          </section>
          <section className="panel" aria-labelledby="dish-title">
            <h2 id="dish-title">Dish routes</h2>
            <p className="panel-intro">Name the same dish on three reports to become the person who knows it.</p>
            {dishPaths.length === 0 ? <p className="quiet">No dish named yet. Add one next time you report.</p> : <ul className="paths">{dishPaths.map(([dishName, count]) => <li key={dishName}><span className="path-name">{dishName}</span><span className="meter" aria-hidden><span style={{ width: `${Math.min(count / 3, 1) * 100}%` }} /></span><span className="path-count">{Math.min(count, 3)}/3</span></li>)}</ul>}
          </section>
          <section className="panel" aria-labelledby="saved-title">
            <h2 id="saved-title">My spots</h2>
            {savedPlaceIds.length ? <ul className="saved">{places.filter((place) => savedPlaceIds.includes(place.id)).map((place) => <li key={place.id}>
              <button className="row-link" type="button" onClick={() => openRecord(place.id)}><BookmarkCheck size={17} aria-hidden /><span><b>{place.name}</b><small>{place.address} · {areaOf(place.area).name}</small></span><ChevronRight size={17} /></button>
              <label className="field"><span className="sr-only">Private note for {place.name}</span><textarea value={planningNotes[place.id] ?? ""} onChange={(event) => savePlanningNote(place.id, event.target.value)} placeholder="Dish to try, who to bring, why go back…" maxLength={180} rows={2} /></label>
            </li>)}</ul> : <p className="quiet">Add the places you rotate through with <b>Add to my spots</b>. They show first on the map, with an alert if one slips.</p>}
          </section>
          <section className="panel" aria-labelledby="settings-title">
            <h2 id="settings-title">Prototype settings</h2>
            <label className="switch"><input type="checkbox" checked={showSample} onChange={toggleSample} /><span className="switch-track" aria-hidden /><span><b>Show sample conditions</b><small>Fills the map with invented waits and scores so the live view reads as intended. They are not real opinions of these restaurants.</small></span></label>
            <p className="field-help">Visit checks are simulated. Nothing leaves this browser.</p>
          </section>
        </div>
      </section>}
    </main>

    <nav className="tabbar" aria-label="Primary">
      {navItems.slice(0, 2).map(({ id, label, icon: Icon }) => <button key={id} type="button" className={tab === id ? "is-active" : ""} aria-current={tab === id ? "page" : undefined} onClick={() => go(id)}><Icon size={21} aria-hidden /><span>{label}</span></button>)}
      <button type="button" className="tab-report" onClick={() => openCapture()}><span className="tab-report-disc"><Megaphone size={24} aria-hidden /></span><span>Report</span></button>
      {navItems.slice(2).map(({ id, label, icon: Icon }) => <button key={id} type="button" className={tab === id ? "is-active" : ""} aria-current={tab === id ? "page" : undefined} onClick={() => go(id)}><Icon size={21} aria-hidden /><span>{label}</span></button>)}
    </nav>

    {isRecordOpen && <div className="overlay" role="presentation" onMouseDown={() => setIsRecordOpen(false)}>
      <aside className="sheet sheet-wide" role="dialog" aria-modal="true" aria-labelledby="record-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="sheet-top"><span id="record-title" className="sheet-title">Place record</span><button className="btn btn-icon" type="button" onClick={() => setIsRecordOpen(false)} aria-label="Close"><X size={20} /></button></div>
        <Placard place={selectedPlace} notice={nowNotices[selectedPlace.id]} window="now" saved={savedPlaceIds.includes(selectedPlace.id)} onReport={() => openCapture(selectedPlace.id)} onSave={() => toggleSavedPlace(selectedPlace.id)} pattern={patterns[selectedPlace.id]} />
        {showSample && <section className="record-section" aria-labelledby="drift-title">
          <h3 id="drift-title">Tonight against the same night last week</h3>
          {(() => { const tonight = noticeFor(selectedPlace.id, "now", true, []); const lastWeek = noticeFor(selectedPlace.id, "week", true, []); if (!tonight || !lastWeek) return null; return <table className="drift">
            <thead><tr><th scope="col"></th><th scope="col">Tonight</th><th scope="col">Last week</th></tr></thead>
            <tbody>
              <tr><th scope="row">Wait</th><td>{tonight.wait} min</td><td>{lastWeek.wait} min</td></tr>
              <tr><th scope="row">Food</th><td>{tonight.food.toFixed(1)}</td><td>{lastWeek.food.toFixed(1)}</td></tr>
              <tr><th scope="row">Service</th><td>{tonight.service.toFixed(1)}</td><td>{lastWeek.service.toFixed(1)}</td></tr>
              <tr><th scope="row">Reports</th><td>{tonight.reports}</td><td>{lastWeek.reports}</td></tr>
            </tbody>
          </table>; })()}
          <SourceStamp source="sample" />
        </section>}
        <section className="record-section" aria-labelledby="yours-title">
          <h3 id="yours-title">Your visits here</h3>
          {selectedExperiences.length ? <ul className="mini-visits">{selectedExperiences.map((experience) => <li key={experience.id}><b>{experience.savedAt}</b><span>{experience.overall}/5 · {overallRead(experience.overall)}</span>{experience.dish && <small>{experience.dish}</small>}</li>)}</ul> : <p className="quiet">None yet. Your first report starts this place’s personal history.</p>}
          <p className="comparison">{comparison ? <><b>{comparison.delta > 0 ? `Up ${comparison.delta}` : comparison.delta < 0 ? `Down ${Math.abs(comparison.delta)}` : "Level"}</b> against your previous visit ({comparison.previous.savedAt}: {comparison.previous.overall}/5).</> : "Report twice to compare your own visits."}</p>
        </section>
        <section className="record-section" aria-labelledby="about-title">
          <h3 id="about-title">About this place</h3>
          <p>{selectedPlace.fieldBrief}</p>
          <ol className="history">{selectedPlace.timeline.map((entry) => <li key={`${entry.stamp}-${entry.label}`}><span>{entry.stamp}</span><div><b>{entry.label}</b><p>{entry.detail}</p></div></li>)}</ol>
          <a className="source-link" href={selectedPlace.sourceUrl} target="_blank" rel="noreferrer">{selectedPlace.sourceName} <ArrowUpRight size={14} /></a>
          <p className="field-help">Prototype scenario: {selectedPlace.scenario}. {selectedPlace.scenarioDetail.replace(/^Prototype (state|test lane): /, "")}</p>
        </section>
      </aside>
    </div>}

    {isCaptureOpen && <div className="overlay" role="presentation" onMouseDown={() => setIsCaptureOpen(false)}>
      <section className="sheet report-sheet" role="dialog" aria-modal="true" aria-labelledby="capture-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="sheet-top"><h2 id="capture-title" className="sheet-title"><Megaphone size={19} aria-hidden /> Report</h2><button className="btn btn-icon" type="button" onClick={() => setIsCaptureOpen(false)} aria-label="Close"><X size={20} /></button></div>
        <div className="report-where">
          <span className="report-where-icon"><LocateFixed size={20} aria-hidden /></span>
          <div><b>{selectedPlace.name}</b><span>You're here · {selectedPlace.address}</span></div>
          <button className="link-btn" type="button" aria-expanded={isPicking} onClick={() => setIsPicking((current) => !current)}>Change</button>
        </div>
        {isPicking && <div className="report-places" role="radiogroup" aria-label="Pick the place">{[...places].sort((a, b) => a.walkMinutes - b.walkMinutes).map((place) => <button key={place.id} type="button" role="radio" aria-checked={place.id === selectedPlace.id} className={place.id === selectedPlace.id ? "is-on" : ""} onClick={() => { setSelectedPlaceId(place.id); setIsPicking(false); setIsPizzaDish(false); }}><b>{place.name}</b><small>{place.address} · {place.walkMinutes} min</small></button>)}</div>}
        <form onSubmit={saveExperience} className="report-form">
          <fieldset className="report-group">
            <legend>How's it tonight?</legend>
            <div className="verdicts" role="radiogroup" aria-label="How's it tonight">{verdicts.map((item) => <button key={item.id} type="button" role="radio" aria-checked={verdict === item.id} className={`verdict vibe-${verdictVibes[item.id]} ${verdict === item.id ? "is-on" : ""}`} onClick={() => pickVerdict(item.id)}><Sticker vibe={verdictVibes[item.id]} size={3} /><span>{item.label}</span></button>)}</div>
          </fieldset>
          <fieldset className="report-group">
            <legend>Wait right now <small>+5</small></legend>
            <div className="segmented is-wide" role="radiogroup" aria-label="Wait right now">{waitOptions.map((option) => <button key={option.value} type="button" role="radio" aria-checked={wait === option.value} className={wait === option.value ? "is-on" : ""} aria-label={option.label} onClick={() => setWait(wait === option.value ? null : option.value)}><span className="label-long" aria-hidden>{option.label}</span><span className="label-short" aria-hidden>{option.short}</span></button>)}</div>
          </fieldset>
          <label className={`recommend-toggle ${recommend ? "is-on" : ""}`}><input type="checkbox" checked={recommend} onChange={() => setRecommend((current) => !current)} /><Heart size={20} fill={recommend ? "currentColor" : "none"} aria-hidden /><span><b>I'd recommend it</b><small>Shows as your pick on the map. +5</small></span></label>
          <button className="details-toggle" type="button" aria-expanded={showDetails} onClick={() => setShowDetails((current) => !current)}><span><b>Add a tip, dish or photo</b><small>Up to +34 more points</small></span><ChevronDown size={20} aria-hidden /></button>
          {showDetails && <div className="report-details">
            <label className="field"><span className="field-label">Tip for the next visitor <small>+10</small></span><textarea value={review} onChange={(event) => setReview(event.target.value)} placeholder="Sit at the counter, order the special, skip the 8pm rush…" maxLength={600} rows={3} /><small className="field-count">{review.length}/600</small></label>
            <label className="field"><span className="field-label">Your pick: the dish to get <small>+5</small></span><input value={dish} onChange={(event) => setDish(event.target.value)} placeholder={selectedPlace.dishPrompt} maxLength={60} /></label>
            {selectedPlace.cuisinePath === "Italian" && <label className="switch"><input type="checkbox" checked={isPizzaDish} onChange={() => setIsPizzaDish((current) => !current)} /><span className="switch-track" aria-hidden /><span><b>This was a pizza</b><small>{isPizzaDish && !dish.trim() ? "Name the pizza above for it to count toward Pizza Expert." : "Three named pizza reports earn Pizza Expert."}</small></span></label>}
            <div className="kudos">{kudoLabels.map(({ key, label }) => <div className="kudo" key={key}><b>{label} <small>+3</small></b><ScoreStrip value={kudos[key]} onChange={(score) => setKudos((current) => ({ ...current, [key]: kudos[key] === score ? 0 : score }))} label={`${label} score`} /></div>)}</div>
            <div className="field">
              {photoUrl ? <div className="photo-preview"><img src={photoUrl} alt="Your selected photo" /><div><b>{photoName}</b><small>Stays in this browser session.</small></div></div>
                : <label className="btn btn-line file-btn"><Camera size={18} /> Add a photo <small>+10</small><input type="file" accept="image/*" onChange={selectImage} /></label>}
            </div>
          </div>}
          <div className="report-submit">
            <button className="btn btn-report btn-wide" type="submit" disabled={!overall || isChecking}>{isChecking ? <>Checking you in…</> : !overall ? "Pick how it's going" : <>Check in &amp; post <span className="submit-points">+{draftPoints.total}</span></>}</button>
            <p className="field-help">{isVerified ? "Checked in." : "Posting runs a simulated check-in (within about 250m). Nothing leaves this browser."}</p>
          </div>
        </form>
      </section>
    </div>}

    {isProofCardOpen && <div className="overlay" role="presentation" onMouseDown={() => setIsProofCardOpen(false)}>
      <section className="sheet sheet-narrow" role="dialog" aria-modal="true" aria-labelledby="proof-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="sheet-top"><span className="sheet-title">Proof card preview</span><button className="btn btn-icon" type="button" onClick={() => setIsProofCardOpen(false)} aria-label="Close"><X size={20} /></button></div>
        <article className="proof-card">
          <header className="placard-band level-none"><b>In progress</b><span>Taste Maker</span></header>
          <div className="proof-body">
            <h2 id="proof-title">JJ</h2>
            <dl className="stats is-compact"><div><dt>Reports</dt><dd>{experiences.length}</dd></div><div><dt>Italian</dt><dd>{italianCount}<small>/5</small></dd></div><div><dt>Pizza</dt><dd>{pizzaVisits.length}<small>/3</small></dd></div></dl>
            <p className="quiet">No title yet. Five checked-in reports in one cuisine unlock the first one. No follower counts, no popularity rank.</p>
          </div>
        </article>
      </section>
    </div>}

    {reward && <div className="overlay" role="presentation" onMouseDown={() => setReward(null)}>
      <section className={`sheet sheet-narrow celebration ${reward.newBadges.length || reward.pizzaEarned ? "is-earned" : ""}`} role="dialog" aria-modal="true" aria-labelledby="reward-title" aria-live="assertive" onMouseDown={(event) => event.stopPropagation()}>
        <span className="celebration-stamp" aria-hidden>{reward.pizzaEarned ? <Crown size={34} /> : reward.newBadges.length ? <Award size={34} /> : <Zap size={34} fill="currentColor" />}</span>
        <h2 id="reward-title">+{reward.total} points</h2>
        <p>Your sticker is on {reward.place} now, so friends see tonight as it is. Thanks for keeping it honest.</p>
        <ul className="reward-lines">{reward.points.map((part) => <li key={part.label}><span>{part.label}</span><b>+{part.points}</b></li>)}</ul>
        <div className="reward-chips">
          <span className="reward-chip"><Flame size={16} fill="currentColor" aria-hidden /> {reward.streak}-day streak</span>
          {reward.newBadges.map((badge) => <span key={badge.id} className="reward-chip is-badge" style={{ ["--h" as string]: badgeHues[badge.id] ?? 20 }}><Award size={16} aria-hidden /> {badge.name}</span>)}
        </div>
        {reward.pizzaCount !== undefined && <div className="reward-pizza"><b>{reward.pizzaEarned ? "Pizza Expert unlocked" : `Pizza report ${reward.pizzaCount} of 3`}</b><div className="steps is-large">{[1, 2, 3].map((step) => <span key={step} className={reward.pizzaCount! >= step ? "is-done" : ""} style={{ animationDelay: `${step * 90}ms` }}>{reward.pizzaCount! >= step ? <Check size={18} /> : step}</span>)}</div></div>}
        <button className="btn btn-ink btn-wide" type="button" onClick={() => setReward(null)}>Done</button>
        <button className="link-btn" type="button" onClick={() => { setReward(null); go("profile"); }}>See your badges</button>
      </section>
    </div>}
  </div>;
}
