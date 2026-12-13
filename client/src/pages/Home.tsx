/**
 * Tasteproof: a live, crowd-reported read on nearby restaurants. Each restaurant
 * posts tonight's notice; every report re-issues it. Place records are sourced
 * facts, live conditions are labelled sample data, and the viewer's own reports
 * stay separate, dated entries.
 */
import {
  ArrowLeft, ArrowUpRight, Bookmark, Camera, Check, ChevronRight, Crown, FileImage,
  LocateFixed, Map as MapIcon, TriangleAlert, Plus, Search, Sparkles, Trophy, UserRound, UsersRound,
  UtensilsCrossed, Wine, X, NotebookPen, List,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { TasteproofMark } from "@/components/TasteproofMark";
import { SocialHome } from "@/components/SocialHome";
import { LiveMap } from "@/components/LiveMap";
import { EmptyNotice, NoticeRow, Placard, SourceStamp } from "@/components/Placard";
import {
  busyLevel, busyWords, Experience, KudoKey, Lens, legend, lenses, noticeFor, Notice, overallRead, places,
  prettyDate, scoreLevel, TimeWindow, windows,
} from "@/lib/live";

type Tab = "map" | "places" | "circle" | "visits" | "profile";
type SortKey = "wait" | "food" | "service" | "name";

const kudoLabels: { key: KudoKey; label: string }[] = [{ key: "food", label: "Food" }, { key: "service", label: "Service" }, { key: "atmosphere", label: "Atmosphere" }];
const waitOptions = [{ value: 0, label: "No wait", short: "None" }, { value: 10, label: "~10 min", short: "~10m" }, { value: 20, label: "~20 min", short: "~20m" }, { value: 30, label: "~30 min", short: "~30m" }, { value: 45, label: "45+ min", short: "45m+" }];
const navItems: { id: Tab; label: string; icon: typeof MapIcon }[] = [
  { id: "map", label: "Map", icon: MapIcon }, { id: "places", label: "Places", icon: List }, { id: "circle", label: "Circle", icon: UsersRound },
  { id: "visits", label: "My visits", icon: NotebookPen }, { id: "profile", label: "You", icon: UserRound },
];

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
  const [lens, setLens] = useState<Lens>("busy");
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("now");
  const [showSample, setShowSample] = useState(true);
  const [restamp, setRestamp] = useState("");
  const [selectedPlaceId, setSelectedPlaceId] = useState("delfina");
  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [isCaptureOpen, setIsCaptureOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [overall, setOverall] = useState(0);
  const [wait, setWait] = useState<number | null>(null);
  const [kudos, setKudos] = useState<Record<KudoKey, number>>({ food: 0, service: 0, atmosphere: 0 });
  const [review, setReview] = useState(""); const [dish, setDish] = useState(""); const [isPizzaDish, setIsPizzaDish] = useState(false);
  const [photoName, setPhotoName] = useState(""); const [photoUrl, setPhotoUrl] = useState("");
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [query, setQuery] = useState(""); const [sortKey, setSortKey] = useState<SortKey>("wait");
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>([]);
  const [cuisineFilter, setCuisineFilter] = useState("All"); const [cocktailFilter, setCocktailFilter] = useState(false);
  const [planningNotes, setPlanningNotes] = useState<Record<string, string>>({});
  const [dinnerDraftPlaceId, setDinnerDraftPlaceId] = useState(""); const [dinnerDraftNote, setDinnerDraftNote] = useState("");
  const [circleComposerExperienceId, setCircleComposerExperienceId] = useState<string | undefined>();
  const [isProofCardOpen, setIsProofCardOpen] = useState(false);
  const [pizzaCelebration, setPizzaCelebration] = useState<{ count: number; earned: boolean } | null>(null);

  useEffect(() => {
    setExperiences(read<Experience[]>("tasteproof-prototype-experiences", []));
    setSavedPlaceIds(read<string[]>("tasteproof-prototype-saved-places", []));
    setPlanningNotes(read<Record<string, string>>("tasteproof-prototype-planning-notes", {}));
    setShowSample(read<boolean>("tasteproof-prototype-show-sample", true));
    const draft = read<{ placeId?: string; note?: string }>("tasteproof-prototype-dinner-draft", {});
    setDinnerDraftPlaceId(draft.placeId ?? ""); setDinnerDraftNote(draft.note ?? "");
  }, []);

  const selectedPlace = places.find((place) => place.id === selectedPlaceId) ?? places[0];
  const notices = useMemo(() => Object.fromEntries(places.map((place) => [place.id, noticeFor(place.id, timeWindow, showSample, experiences)])) as Record<string, Notice | null>, [timeWindow, showSample, experiences]);
  const nowNotices = useMemo(() => Object.fromEntries(places.map((place) => [place.id, noticeFor(place.id, "now", showSample, experiences)])) as Record<string, Notice | null>, [showSample, experiences]);
  const lensSorted = useMemo(() => [...places].sort((a, b) => {
    const na = notices[a.id], nb = notices[b.id];
    if (!na || !nb) return na ? -1 : nb ? 1 : 0;
    return lens === "busy" ? na.wait - nb.wait : lens === "food" ? nb.food - na.food : nb.service - na.service;
  }), [notices, lens]);
  const filteredPlaces = useMemo(() => {
    let scoped = cuisineFilter === "All" ? places : places.filter((place) => place.cuisinePath === cuisineFilter);
    if (cocktailFilter) scoped = scoped.filter((place) => place.hasOfficialCocktailSample);
    scoped = scoped.filter((place) => `${place.name} ${place.cuisine} ${place.address}`.toLowerCase().includes(query.toLowerCase()));
    return [...scoped].sort((a, b) => {
      if (sortKey === "name") return a.name.localeCompare(b.name);
      const na = nowNotices[a.id], nb = nowNotices[b.id];
      if (!na || !nb) return na ? -1 : nb ? 1 : a.name.localeCompare(b.name);
      return sortKey === "wait" ? na.wait - nb.wait : sortKey === "food" ? nb.food - na.food : nb.service - na.service;
    });
  }, [cocktailFilter, cuisineFilter, query, sortKey, nowNotices]);
  const selectedExperiences = experiences.filter((experience) => experience.placeId === selectedPlaceId);
  const uniqueVisitedPlaces = new Set(experiences.map((experience) => experience.placeId)).size;
  const dishPaths = useMemo(() => { const tally = new Map<string, number>(); experiences.filter((experience) => experience.dish.trim()).forEach((experience) => tally.set(experience.dish.trim(), (tally.get(experience.dish.trim()) ?? 0) + 1)); return Array.from(tally.entries()).sort((a, b) => b[1] - a[1]); }, [experiences]);
  const pizzaVisits = useMemo(() => experiences.filter((experience) => experience.pizzaVisit), [experiences]);
  const pizzaPlaceCount = useMemo(() => new Set(pizzaVisits.map((experience) => experience.placeId)).size, [pizzaVisits]);
  const pizzaExpertEarned = pizzaVisits.length >= 3;
  const cuisineFilters = ["All", ...Array.from(new Set(places.map((place) => place.cuisinePath)))];
  const comparison = selectedExperiences.length >= 2 ? { latest: selectedExperiences[0], previous: selectedExperiences[1], delta: selectedExperiences[0].overall - selectedExperiences[1].overall } : null;
  const italianCount = experiences.filter((experience) => experience.cuisinePath === "Italian").length;

  function go(next: Tab) { setTab(next); setIsRecordOpen(false); window.history.replaceState(null, "", next === "map" ? window.location.pathname : `#${next}`); window.scrollTo({ top: 0 }); }
  function openRecord(placeId: string) { setSelectedPlaceId(placeId); setIsRecordOpen(true); }
  function openCapture(placeId = selectedPlaceId) { setSelectedPlaceId(placeId); setIsRecordOpen(false); setIsCaptureOpen(true); setIsChecking(false); setIsVerified(false); setOverall(0); setWait(null); setKudos({ food: 0, service: 0, atmosphere: 0 }); setReview(""); setDish(""); setIsPizzaDish(false); setPhotoName(""); setPhotoUrl(""); }
  function testVisitCheck() { setIsChecking(true); window.setTimeout(() => { setIsChecking(false); setIsVerified(true); }, 900); }
  function selectImage(event: React.ChangeEvent<HTMLInputElement>) { const file = event.currentTarget.files?.[0]; if (!file) return; setPhotoName(file.name); setPhotoUrl(URL.createObjectURL(file)); }
  function toggleSample() { setShowSample((current) => { write("tasteproof-prototype-show-sample", !current); return !current; }); }
  function saveExperience(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isVerified || !overall) return;
    const qualifiesPizza = selectedPlace.cuisinePath === "Italian" && isPizzaDish && Boolean(dish.trim());
    const nextPizzaCount = pizzaVisits.length + (qualifiesPizza ? 1 : 0);
    const created: Experience = { id: crypto.randomUUID(), placeId: selectedPlace.id, place: selectedPlace.name, cuisinePath: selectedPlace.cuisinePath, overall, kudos, dish: dish.trim(), review: review.trim(), photoName: photoName || undefined, photoUrl: photoUrl || undefined, pizzaVisit: qualifiesPizza, savedAt: prettyDate(), wait: wait ?? undefined, createdAt: new Date().toISOString() };
    const next = [created, ...experiences];
    setExperiences(next); write("tasteproof-prototype-experiences", next);
    setIsCaptureOpen(false); setTimeWindow("now"); setRestamp(created.id);
    if (qualifiesPizza) { setTab("profile"); setPizzaCelebration({ count: nextPizzaCount, earned: nextPizzaCount >= 3 }); } else { go("map"); }
  }
  function clearExperiences() { try { window.localStorage.removeItem("tasteproof-prototype-experiences"); } catch { /* storage unavailable */ } setExperiences([]); }
  function toggleSavedPlace(placeId: string) { setSavedPlaceIds((current) => { const next = current.includes(placeId) ? current.filter((id) => id !== placeId) : [...current, placeId]; write("tasteproof-prototype-saved-places", next); return next; }); }
  function savePlanningNote(placeId: string, note: string) { setPlanningNotes((current) => { const next = { ...current, [placeId]: note }; write("tasteproof-prototype-planning-notes", next); return next; }); }
  function saveDinnerDraft(placeId: string, note: string) { setDinnerDraftPlaceId(placeId); setDinnerDraftNote(note); write("tasteproof-prototype-dinner-draft", { placeId, note }); }

  const selectedNotice = notices[selectedPlace.id];

  return <div className="app">
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="topbar">
      <button className="brand" type="button" onClick={() => go("map")} aria-label="Tasteproof, back to the map"><TasteproofMark className="brand-mark" /><span>Tasteproof</span></button>
      <nav className="topnav" aria-label="Primary">{navItems.map(({ id, label }) => <button key={id} type="button" className={tab === id ? "is-active" : ""} aria-current={tab === id ? "page" : undefined} onClick={() => go(id)}>{label}</button>)}</nav>
      <div className="topbar-end">
        <span className="where"><b>Mission, SF</b><span>{clock}</span></span>
        <button className="btn btn-ink topbar-report" type="button" aria-label="Post a report" onClick={() => openCapture()}><Plus size={18} aria-hidden /> <span aria-hidden>Post a report</span></button>
      </div>
    </header>

    <main id="main" className="main">
      {tab === "map" && <section className="map-page" aria-labelledby="map-title">
        <h1 id="map-title" className="sr-only">Live notices near you</h1>
        <div className="map-column">
          <div className="map-controls">
            <div className="segmented" role="radiogroup" aria-label="Time">{windows.map((item) => <button key={item.id} type="button" role="radio" aria-checked={timeWindow === item.id} className={timeWindow === item.id ? "is-on" : ""} aria-label={item.label} onClick={() => setTimeWindow(item.id)}><span className="label-long" aria-hidden>{item.label}</span><span className="label-short" aria-hidden>{item.short}</span></button>)}</div>
            <div className="segmented is-lens" role="radiogroup" aria-label="Colour the map by">{lenses.map((item) => <button key={item.id} type="button" role="radio" aria-checked={lens === item.id} className={lens === item.id ? "is-on" : ""} onClick={() => setLens(item.id)}>{item.label}</button>)}</div>
          </div>
          <div className="map-frame">
            <LiveMap places={places} notices={notices} lens={lens} selectedId={selectedPlace.id} onSelect={setSelectedPlaceId} issueKey={`${lens}-${timeWindow}-${showSample}`} showSample={showSample} />
          </div>
          <div className="map-legend" aria-label="Map key">
            {legend[lens].map((item) => <span key={item.level}><i className={`swatch level-${item.level}`} aria-hidden /> <span className="label-long">{item.label}</span><span className="label-short">{item.label.split(" · ")[0]}</span></span>)}
            <span><i className="flag-key" aria-hidden><TriangleAlert size={11} strokeWidth={2.5} /></i> <span className="label-long">Service struggling</span><span className="label-short">Service</span></span>
          </div>
        </div>
        <aside className="map-rail" aria-label="Selected place">
          <Placard place={selectedPlace} notice={selectedNotice} window={timeWindow} saved={savedPlaceIds.includes(selectedPlace.id)} onReport={() => openCapture(selectedPlace.id)} onOpen={() => openRecord(selectedPlace.id)} onSave={() => toggleSavedPlace(selectedPlace.id)} restamp={restamp} />
          <section className="nearby" aria-labelledby="nearby-title">
            <div className="nearby-head"><h2 id="nearby-title">Nearby, by {lens === "busy" ? "shortest wait" : lens === "food" ? "best food" : "best service"}</h2>{showSample && <SourceStamp source="sample" />}</div>
            <div className="notice-list">{lensSorted.map((place) => <NoticeRow key={place.id} place={place} notice={notices[place.id]} lens={lens} selected={place.id === selectedPlace.id} onSelect={() => setSelectedPlaceId(place.id)} />)}</div>
          </section>
          <p className="sample-note">{showSample ? <>Live conditions shown here are <b>sample data</b> for this prototype, not real opinions of these restaurants. Your own reports replace them.</> : <>Sample conditions are off. Only your own reports appear.</>} <button className="link-btn" type="button" onClick={toggleSample}>{showSample ? "Hide sample data" : "Show sample data"}</button></p>
        </aside>
      </section>}

      {tab === "places" && <section className="page" aria-labelledby="places-title">
        <header className="page-head"><div><h1 id="places-title">Places</h1><p>Six source-linked Mission restaurants, with tonight’s notice on each.</p></div></header>
        <div className="toolbar">
          <label className="search"><Search size={18} aria-hidden /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, cuisine, or street" aria-label="Search places" /></label>
          <label className="sort"><span>Sort</span><select value={sortKey} onChange={(event) => setSortKey(event.target.value as SortKey)}><option value="wait">Shortest wait</option><option value="food">Best food tonight</option><option value="service">Best service tonight</option><option value="name">A to Z</option></select></label>
        </div>
        <div className="chips" role="group" aria-label="Filter places">{cuisineFilters.map((filter) => <button type="button" key={filter} className={cuisineFilter === filter ? "is-on" : ""} aria-pressed={cuisineFilter === filter} onClick={() => setCuisineFilter(filter)}>{filter}</button>)}<button type="button" className={cocktailFilter ? "is-on" : ""} aria-pressed={cocktailFilter} onClick={() => setCocktailFilter((current) => !current)}><Wine size={15} aria-hidden /> Cocktails</button></div>
        {cocktailFilter && <p className="field-help">Cocktails uses a dated first-party menu sample. Check current drinks with the restaurant.</p>}
        <div className="place-table" role="list">{filteredPlaces.map((place) => {
          const notice = nowNotices[place.id];
          const personal = experiences.find((experience) => experience.placeId === place.id);
          const level = notice ? busyLevel(notice.wait) : "none";
          return <article className="place-row" role="listitem" key={place.id}>
            <span className={`place-row-status level-${level}`}><b>{notice ? `${notice.wait}m` : "—"}</b><small>{busyWords[level]}</small></span>
            <div className="place-row-copy">
              <h3><button type="button" className="link-title" onClick={() => openRecord(place.id)}>{place.name}</button></h3>
              <p>{place.cuisine} · {place.address} · {place.walkMinutes} min walk</p>
              {notice && <p className="place-row-scores"><span><i className={`swatch level-${scoreLevel(notice.food)}`} aria-hidden /> Food {notice.food.toFixed(1)}</span><span><i className={`swatch level-${scoreLevel(notice.service)}`} aria-hidden /> Service {notice.service.toFixed(1)}</span>{notice.withSample && <SourceStamp source="sample" />}<SourceStamp source={notice.source} /></p>}
            </div>
            <div className="place-row-actions">
              <button className={`btn btn-icon ${savedPlaceIds.includes(place.id) ? "is-on" : ""}`} type="button" onClick={() => toggleSavedPlace(place.id)} aria-pressed={savedPlaceIds.includes(place.id)} aria-label={savedPlaceIds.includes(place.id) ? `Remove ${place.name} from saved` : `Save ${place.name}`}><Bookmark size={18} fill={savedPlaceIds.includes(place.id) ? "currentColor" : "none"} /></button>
              {personal && <button className="btn btn-line" type="button" onClick={() => { setCircleComposerExperienceId(personal.id); go("circle"); }}>Share</button>}
              <button className="btn btn-ink" type="button" onClick={() => openCapture(place.id)}>Report</button>
            </div>
          </article>;
        })}
          {filteredPlaces.length === 0 && <EmptyNotice band="No match" title="No places match" action={<button className="btn btn-line" type="button" onClick={() => { setQuery(""); setCuisineFilter("All"); setCocktailFilter(false); }}>Clear filters</button>}>{cocktailFilter ? "No place with a sourced cocktail menu matches. Clear Cocktails or try another search." : "Try another name or cuisine."}</EmptyNotice>}
        </div>
        <p className="sample-note">Names, cuisines, addresses, and links come from each restaurant’s official site. {showSample ? "Waits and scores are sample data." : "Waits and scores appear once you report."}</p>
      </section>}

      {tab === "circle" && <SocialHome places={places} experiences={experiences} savedPlaceIds={savedPlaceIds} draftPlaceId={dinnerDraftPlaceId} draftNote={dinnerDraftNote} composerExperienceId={circleComposerExperienceId} onComposerHandled={() => setCircleComposerExperienceId(undefined)} onDraftPlaceChange={(placeId) => saveDinnerDraft(placeId, dinnerDraftNote)} onDraftNoteChange={(note) => saveDinnerDraft(dinnerDraftPlaceId, note)} onOpenPlace={openRecord} onOpenPlaces={() => go("map")} onCapture={() => openCapture()} />}

      {tab === "visits" && <section className="page" aria-labelledby="visits-title">
        <header className="page-head"><div><h1 id="visits-title">My visits</h1><p>Every report is its own dated page. Go back next week and the record keeps both.</p></div><button className="btn btn-ink" type="button" onClick={() => openCapture()}><Plus size={18} /> Post a report</button></header>
        {experiences.length === 0 ? <EmptyNotice band="No notice yet" title="Your first report goes here" action={<button className="btn btn-ink" type="button" onClick={() => go("map")}>Open the map</button>}>Pick a place on the map, check in, and say how tonight is going. It takes about ten seconds.</EmptyNotice>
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
              {experience.pizzaVisit && <p className="tag-line"><Sparkles size={14} aria-hidden /> Counts toward Pizza Expert</p>}
              {experience.review && <blockquote>{experience.review}</blockquote>}
            </div>
            {experience.photoUrl && <figure className="visit-photo"><img src={experience.photoUrl} alt={`Your photo from ${experience.place}`} /><figcaption><FileImage size={13} aria-hidden /> {experience.photoName}</figcaption></figure>}
          </li>)}</ol>}
        {experiences.length > 0 && <button className="link-btn is-danger" type="button" onClick={clearExperiences}>Clear test history in this browser</button>}
      </section>}

      {tab === "profile" && <section className="page" aria-labelledby="profile-title">
        <header className="page-head profile-head"><div className="identity"><span className="avatar">JJ</span><div><h1 id="profile-title">JJ</h1><p>Titles are earned by showing up, report by report.</p></div></div><button className="btn btn-line" type="button" onClick={() => setIsProofCardOpen(true)}>Preview proof card <ArrowUpRight size={16} /></button></header>
        {experiences.length === 0 && savedPlaceIds.length === 0 ? <p className="profile-line">No reports yet. Your first one starts every path below.</p> : <dl className="stats">
          <div><dt>Reports filed</dt><dd>{experiences.length}</dd></div>
          <div><dt>Places reported</dt><dd>{uniqueVisitedPlaces}</dd></div>
          <div><dt>Saved</dt><dd>{savedPlaceIds.length}</dd></div>
          <div><dt>Pizza Expert</dt><dd>{pizzaVisits.length}<small>/3</small></dd></div>
        </dl>}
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
          <section className={`panel pizza-panel ${pizzaExpertEarned ? "is-earned" : ""} ${pizzaCelebration ? "is-celebrating" : ""}`} aria-labelledby="pizza-title">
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
            <h2 id="saved-title">Saved for later</h2>
            {savedPlaceIds.length ? <ul className="saved">{places.filter((place) => savedPlaceIds.includes(place.id)).map((place) => <li key={place.id}>
              <button className="row-link" type="button" onClick={() => openRecord(place.id)}><Bookmark size={17} fill="currentColor" aria-hidden /><span><b>{place.name}</b><small>{place.address}</small></span><ChevronRight size={17} /></button>
              <label className="field"><span className="sr-only">Private note for {place.name}</span><textarea value={planningNotes[place.id] ?? ""} onChange={(event) => savePlanningNote(place.id, event.target.value)} placeholder="Dish to try, who to bring, why go back…" maxLength={180} rows={2} /></label>
            </li>)}</ul> : <p className="quiet">Tap the bookmark on any notice to keep a place here.</p>}
          </section>
          <section className="panel" aria-labelledby="settings-title">
            <h2 id="settings-title">Prototype settings</h2>
            <label className="switch"><input type="checkbox" checked={showSample} onChange={toggleSample} /><span className="switch-track" aria-hidden /><span><b>Show sample conditions</b><small>Fills the map with invented waits and scores so the live view reads as intended. They are not real opinions of these restaurants.</small></span></label>
            <p className="field-help">Visit checks are simulated. Nothing leaves this browser.</p>
          </section>
        </div>
      </section>}
    </main>

    <nav className="tabbar" aria-label="Primary">{navItems.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={tab === id ? "is-active" : ""} aria-current={tab === id ? "page" : undefined} onClick={() => go(id)}><Icon size={21} aria-hidden /><span>{label}</span></button>)}</nav>

    {isRecordOpen && <div className="overlay" role="presentation" onMouseDown={() => setIsRecordOpen(false)}>
      <aside className="sheet sheet-wide" role="dialog" aria-modal="true" aria-labelledby="record-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="sheet-top"><span id="record-title" className="sheet-title">Place record</span><button className="btn btn-icon" type="button" onClick={() => setIsRecordOpen(false)} aria-label="Close"><X size={20} /></button></div>
        <Placard place={selectedPlace} notice={nowNotices[selectedPlace.id]} window="now" saved={savedPlaceIds.includes(selectedPlace.id)} onReport={() => openCapture(selectedPlace.id)} onSave={() => toggleSavedPlace(selectedPlace.id)} />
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
      <section className="sheet" role="dialog" aria-modal="true" aria-labelledby="capture-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="sheet-top"><button className="link-btn" type="button" onClick={() => setIsCaptureOpen(false)}><ArrowLeft size={18} /> Cancel</button><span className="sheet-meta">{selectedPlace.address}</span></div>
        <h2 id="capture-title" className="capture-title">How’s {selectedPlace.name} tonight?</h2>
        <div className={`checkin ${isVerified ? "is-done" : ""}`}>
          <span className="checkin-icon">{isVerified ? <Check size={22} /> : <LocateFixed size={22} />}</span>
          <div><b>{isVerified ? "Checked in" : "Check in first"}</b><p>{isVerified ? "Simulated check-in passed. This report will count." : "Reports count when you’re within about 250m. This prototype simulates the check."}</p></div>
          {!isVerified && <button className="btn btn-ink" type="button" onClick={testVisitCheck} disabled={isChecking}>{isChecking ? "Checking…" : "Check in"}</button>}
        </div>
        <form onSubmit={saveExperience}>
          <fieldset disabled={!isVerified} className="capture-group">
            <legend>Wait right now</legend>
            <div className="segmented is-wide" role="radiogroup" aria-label="Wait right now">{waitOptions.map((option) => <button key={option.value} type="button" role="radio" aria-checked={wait === option.value} className={wait === option.value ? "is-on" : ""} aria-label={option.label} onClick={() => setWait(option.value)}><span className="label-long" aria-hidden>{option.label}</span><span className="label-short" aria-hidden>{option.short}</span></button>)}</div>
          </fieldset>
          <fieldset disabled={!isVerified} className="capture-group">
            <legend>Overall, this visit</legend>
            <ScoreStrip value={overall} onChange={setOverall} label="Overall score" />
            <p className="field-help" aria-live="polite">{overall ? overallRead(overall) : "Required. Score this table, tonight."}</p>
          </fieldset>
          <fieldset disabled={!isVerified} className="capture-group">
            <legend>Food, service, atmosphere <small>Optional</small></legend>
            <div className="kudos">{kudoLabels.map(({ key, label }) => <div className="kudo" key={key}><b>{label}</b><ScoreStrip value={kudos[key]} onChange={(score) => setKudos((current) => ({ ...current, [key]: kudos[key] === score ? 0 : score }))} label={`${label} score`} /></div>)}</div>
          </fieldset>
          <fieldset disabled={!isVerified} className="capture-group">
            <legend>Anything to remember <small>Optional</small></legend>
            <label className="field"><span className="field-label">Dish</span><input value={dish} onChange={(event) => setDish(event.target.value)} placeholder={selectedPlace.dishPrompt} maxLength={60} /></label>
            {selectedPlace.cuisinePath === "Italian" && <label className="switch"><input type="checkbox" checked={isPizzaDish} onChange={() => setIsPizzaDish((current) => !current)} /><span className="switch-track" aria-hidden /><span><b>This was a pizza</b><small>{isPizzaDish && !dish.trim() ? "Name the pizza above for it to count toward Pizza Expert." : "Three named pizza reports earn Pizza Expert."}</small></span></label>}
            <label className="field"><span className="field-label">Note</span><textarea value={review} onChange={(event) => setReview(event.target.value)} placeholder="What changed since last time? The dish, the service, the table…" maxLength={600} rows={3} /><small className="field-count">{review.length}/600</small></label>
            <div className="field">
              {photoUrl ? <div className="photo-preview"><img src={photoUrl} alt="Your selected photo" /><div><b>{photoName}</b><small>Stays in this browser session.</small></div></div>
                : <label className="btn btn-line file-btn"><Camera size={18} /> Add a photo<input type="file" accept="image/*" onChange={selectImage} /></label>}
            </div>
          </fieldset>
          <button className="btn btn-ink btn-wide" type="submit" disabled={!isVerified || !overall}>{!isVerified ? "Check in to post" : !overall ? "Add an overall score to post" : "Post report"}</button>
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

    {pizzaCelebration && <div className="overlay" role="presentation" onMouseDown={() => setPizzaCelebration(null)}>
      <section className={`sheet sheet-narrow celebration ${pizzaCelebration.earned ? "is-earned" : ""}`} role="dialog" aria-modal="true" aria-labelledby="celebrate-title" aria-live="assertive" onMouseDown={(event) => event.stopPropagation()}>
        <span className="celebration-stamp" aria-hidden>{pizzaCelebration.earned ? <Crown size={34} /> : <Trophy size={34} />}</span>
        <h2 id="celebrate-title">{pizzaCelebration.earned ? "Pizza Expert unlocked" : "Pizza report stamped"}</h2>
        <p>{pizzaCelebration.earned ? "Three checked-in pizza reports. The title is yours." : `That’s ${pizzaCelebration.count} of 3. Keep going.`}</p>
        <div className="steps is-large">{[1, 2, 3].map((step) => <span key={step} className={pizzaCelebration.count >= step ? "is-done" : ""} style={{ animationDelay: `${step * 90}ms` }}>{pizzaCelebration.count >= step ? <Check size={18} /> : step}</span>)}</div>
        <button className="btn btn-ink btn-wide" type="button" onClick={() => setPizzaCelebration(null)}>{pizzaCelebration.earned ? "See your title" : "Keep collecting"}</button>
        <button className="link-btn" type="button" onClick={() => { setPizzaCelebration(null); go("visits"); }}>View this visit</button>
      </section>
    </div>}
  </div>;
}
