/**
 * Tasteproof design reminder: Neighbourhood Field Notes with a Taste Loop.
 * The interface turns each verified visit into a playful, documented experience.
 * Saffron marks check-ins, earned stamps, and the one primary next action.
 */
import {
  ArrowLeft,
  ArrowUpRight,
  Camera,
  Check,
  ChevronRight,
  Compass,
  Crown,
  FileImage,
  FileText,
  Footprints,
  LocateFixed,
  MapPin,
  Navigation,
  PencilLine,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  TimerReset,
  Trophy,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { TasteproofMark } from "@/components/TasteproofMark";

type Tab = "explore" | "visits" | "passport";
type KudoKey = "food" | "service" | "atmosphere";
type Place = {
  id: string;
  name: string;
  cuisine: string;
  cuisinePath: string;
  walk: string;
  district: string;
  tone: string;
  dishPrompt: string;
};
type Experience = {
  id: string;
  placeId: string;
  place: string;
  cuisinePath: string;
  overall: number;
  kudos: Record<KudoKey, number>;
  dish: string;
  review: string;
  photoName?: string;
  photoUrl?: string;
  savedAt: string;
};

const places: Place[] = [
  { id: "linden", name: "Linden & Salt", cuisine: "Italian · seasonal pasta", cuisinePath: "Italian", walk: "4 min walk", district: "Market edge", tone: "celadon", dishPrompt: "Name the pasta or dish you tried" },
  { id: "saffron", name: "Saffron House", cuisine: "Regional Indian", cuisinePath: "Indian", walk: "7 min walk", district: "Mission", tone: "paper", dishPrompt: "Name the dish you came for" },
  { id: "bowl", name: "Bowl & Broth", cuisine: "Hand-pulled noodles", cuisinePath: "Noodles", walk: "9 min walk", district: "Valencia", tone: "ink", dishPrompt: "Name the bowl you tried" },
];

const kudoLabels: { key: KudoKey; label: string; icon: typeof UtensilsCrossed }[] = [
  { key: "food", label: "Food", icon: UtensilsCrossed },
  { key: "service", label: "Service", icon: Sparkles },
  { key: "atmosphere", label: "Atmosphere", icon: Footprints },
];

function prettyDate(date = new Date()) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function overallRead(score: number) {
  return ["", "Not for me", "A few bright spots", "Glad I tried it", "Worth another table", "A keeper"][score] ?? "";
}

function TasteScore({ value, onChange, compact = false, label }: { value: number; onChange?: (score: number) => void; compact?: boolean; label: string }) {
  return (
    <div className={`taste-score ${compact ? "is-compact" : ""}`} aria-label={label}>
      {[1, 2, 3, 4, 5].map((score) => (
        <button key={score} type="button" className={score <= value ? "is-picked" : ""} onClick={() => onChange?.(score)} disabled={!onChange} aria-label={`${score} out of 5`}>
          <Star size={compact ? 14 : 21} fill={score <= value ? "currentColor" : "none"} />
          {!compact && <span>{score}</span>}
        </button>
      ))}
    </div>
  );
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("explore");
  const [selectedPlaceId, setSelectedPlaceId] = useState("linden");
  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [isCaptureOpen, setIsCaptureOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [overall, setOverall] = useState(0);
  const [kudos, setKudos] = useState<Record<KudoKey, number>>({ food: 0, service: 0, atmosphere: 0 });
  const [review, setReview] = useState("");
  const [dish, setDish] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const stored = window.localStorage.getItem("tasteproof-prototype-experiences");
    if (stored) setExperiences(JSON.parse(stored) as Experience[]);
  }, []);

  const selectedPlace = places.find((place) => place.id === selectedPlaceId) ?? places[0];
  const results = useMemo(() => places.filter((place) => `${place.name} ${place.cuisine} ${place.district}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const selectedExperiences = experiences.filter((experience) => experience.placeId === selectedPlaceId);
  const cuisineVisits = experiences.filter((experience) => experience.cuisinePath === selectedPlace.cuisinePath).length;
  const dishPaths = useMemo(() => {
    const tally = new Map<string, number>();
    experiences.filter((experience) => experience.dish.trim()).forEach((experience) => tally.set(experience.dish.trim(), (tally.get(experience.dish.trim()) ?? 0) + 1));
    return Array.from(tally.entries()).sort((a, b) => b[1] - a[1]);
  }, [experiences]);

  function openRecord(placeId: string) {
    setSelectedPlaceId(placeId);
    setIsRecordOpen(true);
  }

  function openCapture() {
    setIsRecordOpen(false);
    setIsCaptureOpen(true);
    setIsChecking(false);
    setIsVerified(false);
    setOverall(0);
    setKudos({ food: 0, service: 0, atmosphere: 0 });
    setReview("");
    setDish("");
    setPhotoName("");
    setPhotoUrl("");
  }

  function testVisitCheck() {
    setIsChecking(true);
    window.setTimeout(() => {
      setIsChecking(false);
      setIsVerified(true);
    }, 900);
  }

  function selectImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    setPhotoUrl(URL.createObjectURL(file));
  }

  function saveExperience(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isVerified || !overall) return;
    const created: Experience = {
      id: crypto.randomUUID(),
      placeId: selectedPlace.id,
      place: selectedPlace.name,
      cuisinePath: selectedPlace.cuisinePath,
      overall,
      kudos,
      dish: dish.trim(),
      review: review.trim(),
      photoName: photoName || undefined,
      photoUrl: photoUrl || undefined,
      savedAt: prettyDate(),
    };
    const next = [created, ...experiences];
    setExperiences(next);
    window.localStorage.setItem("tasteproof-prototype-experiences", JSON.stringify(next));
    setIsCaptureOpen(false);
    setTab("visits");
  }

  function clearExperiences() {
    window.localStorage.removeItem("tasteproof-prototype-experiences");
    setExperiences([]);
  }

  return (
    <div className="tasteproof-shell taste-loop-shell">
      <header className="site-header">
        <button className="brand-lockup" type="button" onClick={() => { setTab("explore"); setIsRecordOpen(false); }} aria-label="Tasteproof home">
          <TasteproofMark className="brand-mark" />
          <span><strong>Tasteproof</strong><small>Checked at the table. Kept for later.</small></span>
        </button>
        <div className="header-location"><MapPin size={15} /> Mission District <ChevronRight size={15} /></div>
        <button className="header-action" type="button" onClick={openCapture}><Plus size={18} /> <span>Log a visit</span></button>
      </header>

      <main className="app-canvas">
        {tab === "explore" && (
          <section className="explore-view" aria-label="Explore nearby places">
            <aside className="explore-rail">
              <p className="eyebrow"><ShieldCheck size={14} /> Verified field route · Today</p>
              <h1>You were here. Keep the record.</h1>
              <p className="rail-intro">Check in at the table, then score this exact visit. Every dated page stays alongside the next one.</p>

              <div className="route-passport" aria-label="Prototype Taste Passport">
                <span className="passport-stamp"><Trophy size={16} /></span>
                <div><b>Taste Passport ledger</b><small>{experiences.length} date-stamped local record{experiences.length === 1 ? "" : "s"}</small></div>
                <button type="button" onClick={() => setTab("passport")}>Read ledger <ChevronRight size={15} /></button>
              </div>

              <label className="search-box"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a place" aria-label="Find a place" /></label>
              <div className="place-list" aria-label="Nearby places">
                {results.map((place, index) => (
                  <button key={place.id} className={`place-list-item ${place.id === selectedPlaceId ? "is-selected" : ""}`} type="button" onClick={() => openRecord(place.id)}>
                    <span className={`place-index tone-${place.tone}`}>0{index + 1}</span>
                    <span className="place-list-copy"><strong>{place.name}</strong><small>{place.walk} · {place.district}</small><em><span className="mini-stamp"><ShieldCheck size={10} /></span> Check in at table · Field grid M-07</em></span>
                    <ChevronRight size={18} />
                  </button>
                ))}
                {results.length === 0 && <p className="empty-search">No prototype place matches that search.</p>}
              </div>
              <div className="proof-legend"><ShieldCheck size={17} /><span><b>Visit evidence stays in order.</b> A new score sits beside the last checked-in experience.</span></div>
            </aside>

            <section className="map-stage" aria-label="Illustrated neighbourhood map">
              <img className="map-art" src="/manus-storage/tasteproof-neighbourhood-map_15cf7f92.jpg" alt="Editorial map texture for the Mission District" />
              <div className="map-grid" aria-hidden="true" />
              <div className="map-label map-label-top">24TH / VALENCIA</div><div className="map-label map-label-bottom">YOU ARE HERE · TEST MODE</div>
              <div className="map-coordinate coordinate-one">N 37°45.12′ · W 122°25.33′</div><div className="map-coordinate coordinate-two">M-07 / FIELD GRID</div>
              <div className="receipt-fragment"><span>TASTE LOG</span><b>{String(experiences.length).padStart(2, "0")}</b><small>VISITS SAVED</small></div>
              <div className="route-line route-one" aria-hidden="true" /><div className="route-line route-two" aria-hidden="true" />
              {places.map((place, index) => <button key={place.id} className={`map-pin pin-${index + 1} ${place.id === selectedPlaceId ? "is-active" : ""}`} type="button" onClick={() => openRecord(place.id)} aria-label={`Open ${place.name}`}><MapPin size={19} fill="currentColor" /><span>{place.name}</span></button>)}
              <div className="you-are-here"><span /><LocateFixed size={18} /> Your test location</div>
              <div className="map-toolbox"><button type="button" aria-label="Recenter prototype map"><Navigation size={19} /></button><button type="button" aria-label="Map layer details"><span>+</span></button></div>
              <div className="map-microcard"><span className="stamp-icon"><ShieldCheck size={13} /></span><div><b>Verified visit, new page.</b><small>Test mode checks the 250m table radius.</small></div></div>
            </section>
          </section>
        )}

        {tab === "visits" && (
          <section className="visits-view" aria-label="Your logged experiences">
            <div className="visits-intro"><p className="eyebrow"><FileText size={14} /> Your living restaurant journal</p><h1>Every visit gets its own page.</h1><p>Come back to the same place next week and log a different mood, dish, or table. Tasteproof keeps the story in sequence.</p><button className="ink-button" type="button" onClick={openCapture}><Plus size={17} /> Log today’s visit</button></div>
            <div className="visit-timeline">
              {experiences.length === 0 ? <article className="empty-note-card"><div className="empty-note-icon"><PencilLine size={29} /></div><h2>First page waiting.</h2><p>Pick a nearby place, pass the prototype visit check, then add the score and kudos that belong to this meal.</p><button className="saffron-button" type="button" onClick={() => setTab("explore")}>Find a table <ArrowUpRight size={17} /></button></article> : experiences.map((experience, index) => (
                <article key={experience.id} className="experience-card">
                  <div className="experience-date"><span>VISIT {String(experiences.length - index).padStart(2, "0")}</span><b>{experience.savedAt}</b></div>
                  <div className="experience-main"><p className="note-place"><MapPin size={17} /> {experience.place}</p><div className="experience-scoreline"><TasteScore value={experience.overall} label="Overall score" compact /><strong>{experience.overall}/5</strong><span>{overallRead(experience.overall)}</span></div>{experience.dish && <p className="dish-line"><UtensilsCrossed size={15} /> {experience.dish}</p>}{experience.review ? <p className="review-copy">“{experience.review}”</p> : <p className="review-copy muted-note">Score and kudos saved without a full review.</p>}</div>
                  <div className="kudo-summary">{kudoLabels.map(({ key, label, icon: Icon }) => experience.kudos[key] ? <span key={key}><Icon size={14} /> {label} {experience.kudos[key]}/5</span> : null)}</div>
                  {experience.photoUrl ? <div className="visit-photo"><img src={experience.photoUrl} alt={`User-selected upload for ${experience.place}`} /><small><FileImage size={13} /> {experience.photoName}</small></div> : null}
                </article>
              ))}
              {experiences.length > 0 && <button className="text-button clear-history" type="button" onClick={clearExperiences}>Clear browser test history</button>}
            </div>
          </section>
        )}

        {tab === "passport" && (
          <section className="passport-view" aria-label="Taste Maker progress">
            <section className="passport-hero"><div className="passport-title"><span className="passport-big-mark"><ShieldCheck size={35} /></span><p className="eyebrow">Taste Passport · evidence ledger</p><h1>Earn the title by showing up.</h1><p>Expertise is not a follower count. It is a dated pattern of location-checked restaurant experiences and repeat observations.</p></div><div className="passport-count"><b>{String(experiences.length).padStart(2, "0")}</b><span>date-stamped local<br />records in this browser</span></div></section>
            <section className="path-section"><div className="path-section-heading"><p className="eyebrow"><Trophy size={14} /> Cuisine pathways</p><h2>Build a point of view, bite by bite.</h2><p>Log five dated, local, verified visits within a cuisine to earn a Taste Maker title in this prototype.</p></div><div className="path-cards">{["Italian", "Indian", "Noodles"].map((path) => { const count = experiences.filter((experience) => experience.cuisinePath === path).length; const earned = count >= 5; return <article key={path} className={`path-card ${earned ? "is-earned" : ""}`}><div className="path-icon">{earned ? <Crown size={20} /> : <ShieldCheck size={20} />}</div><p>{earned ? "Taste Maker earned" : "Verified cuisine route"}</p><h3>{path} {earned ? "Taste Maker" : "Taste Maker path"}</h3><div className="progress-track"><span style={{ width: `${Math.min(count / 5, 1) * 100}%` }} /></div><small>{count} of 5 local verified visits</small><button type="button" onClick={() => { setSelectedPlaceId(path === "Italian" ? "linden" : path === "Indian" ? "saffron" : "bowl"); setTab("explore"); }}>Check in for {path.toLowerCase()} <ChevronRight size={14} /></button></article>; })}</div></section>
            <section className="dish-path-section"><div><p className="eyebrow"><Sparkles size={14} /> Dish detail routes</p><h2>Become the person who knows the dish.</h2><p>Repeat the same named dish at any restaurant three times to earn a Dish Expert title. The path starts when you name a dish in a logged visit.</p></div><div className="dish-path-list">{dishPaths.length === 0 ? <div className="dish-empty"><UtensilsCrossed size={22} /><b>No dish path has started.</b><span>Log a visit and name a dish to begin one.</span></div> : dishPaths.map(([dishName, count]) => <div className="dish-row" key={dishName}><span className="dish-chip">{dishName}</span><div className="progress-track"><span style={{ width: `${Math.min(count / 3, 1) * 100}%` }} /></div><small>{count} of 3 visits</small></div>)}</div></section>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Primary navigation"><button className={tab === "explore" ? "is-active" : ""} type="button" onClick={() => setTab("explore")}><Compass size={20} /><span>Discover</span></button><button className={tab === "visits" ? "is-active" : ""} type="button" onClick={() => setTab("visits")}><FileText size={20} /><span>My visits</span></button><button className={tab === "passport" ? "is-active" : ""} type="button" onClick={() => setTab("passport")}><Trophy size={20} /><span>Passport</span></button></nav>

      {isRecordOpen && <div className="overlay" role="presentation" onMouseDown={() => setIsRecordOpen(false)}><aside className="record-sheet" role="dialog" aria-modal="true" aria-label={`${selectedPlace.name} record`} onMouseDown={(event) => event.stopPropagation()}><button className="sheet-close" type="button" onClick={() => setIsRecordOpen(false)} aria-label="Close place record"><X size={20} /></button><div className="record-image"><img src="/manus-storage/tasteproof-discovery-hero_10329f82.jpg" alt="Restaurant discovery setting" /><span className="paper-tag">PLACE RECORD · PILOT</span></div><div className="record-content"><p className="eyebrow">{selectedPlace.district} · {selectedPlace.walk}</p><h2>{selectedPlace.name}</h2><p className="record-cuisine">{selectedPlace.cuisine}</p><div className="evidence-row"><span><ShieldCheck size={16} /> Visit-based stories</span><span><TimerReset size={16} /> New visit, new page</span></div><section className="place-loop-summary"><span className="empty-evidence-num">{selectedExperiences.length}</span><div><b>{selectedExperiences.length ? "Your visits are collecting." : "No visit pages yet."}</b><p>{selectedExperiences.length ? "Your next score will sit beside these experiences, never overwrite them." : "Log this meal now, then come back on another day and tell the next version of the story."}</p></div></section><button className="saffron-button wide" type="button" onClick={openCapture}><Plus size={18} /> Log this visit</button><button className="text-button centered" type="button" onClick={() => setIsRecordOpen(false)}>Keep exploring</button></div></aside></div>}

      {isCaptureOpen && <div className="overlay capture-overlay" role="presentation" onMouseDown={() => setIsCaptureOpen(false)}><section className="capture-sheet taste-capture-sheet" role="dialog" aria-modal="true" aria-label="Log a new experience" onMouseDown={(event) => event.stopPropagation()}><div className="sheet-handle" /><div className="capture-header"><button className="back-button" type="button" onClick={() => setIsCaptureOpen(false)}><ArrowLeft size={19} /> Cancel</button><span className="paper-tag">NEW EXPERIENCE</span></div><p className="eyebrow"><MapPin size={14} /> {selectedPlace.name}</p><h2>How was this visit?</h2><p className="capture-intro">A new entry captures this exact meal. You can return next time and make another one.</p><div className={`verification-box ${isVerified ? "is-verified" : ""}`}><div className="verification-icon">{isVerified ? <Check size={22} /> : <LocateFixed size={22} />}</div><div><b>{isVerified ? "Table check complete" : "Check in before you score"}</b><p>{isVerified ? "Test result: this visit is ready to count toward your Taste Passport." : "The prototype imitates the foreground location step. It does not access your device location."}</p></div>{!isVerified && <button type="button" onClick={testVisitCheck} disabled={isChecking}>{isChecking ? "Checking…" : "Test visit check"}</button>}</div>
        <form onSubmit={saveExperience}>
          <fieldset className="overall-field" disabled={!isVerified}><legend><span>01</span> Your overall read</legend><TasteScore value={overall} onChange={setOverall} label="Overall experience score" /><p>{overall ? overallRead(overall) : "Pick the score that matches this table, today."}</p></fieldset>
          <fieldset className="kudos-field" disabled={!isVerified}><legend><span>02</span> Leave a few kudos <small>Optional</small></legend><div className="kudos-grid">{kudoLabels.map(({ key, label, icon: Icon }) => <div className="kudo-block" key={key}><div><Icon size={17} /><b>{label}</b></div><TasteScore value={kudos[key]} onChange={(score) => setKudos((current) => ({ ...current, [key]: score }))} compact label={`${label} score`} /></div>)}</div></fieldset>
          <fieldset className="story-field" disabled={!isVerified}><legend><span>03</span> Add the part you will remember <small>Optional</small></legend><label className="dish-input"><UtensilsCrossed size={17} /><input value={dish} onChange={(event) => setDish(event.target.value)} placeholder={selectedPlace.dishPrompt} maxLength={60} /></label><label className="note-input"><span>Full review</span><textarea value={review} onChange={(event) => setReview(event.target.value)} placeholder="What shifted your opinion this time? The dish, the service, the corner table…" maxLength={600} /><small>{review.length}/600</small></label><div className="photo-picker"><input id="visit-photo" type="file" accept="image/*" onChange={selectImage} /><label htmlFor="visit-photo"><Camera size={18} /><span>{photoName ? "Photo selected" : "Add a photo"}</span></label>{photoName && <small><FileImage size={13} /> {photoName} stays in this browser session.</small>}{photoUrl && <img src={photoUrl} alt="Newly selected review upload preview" />}</div></fieldset>
          <button className="saffron-button wide" type="submit" disabled={!isVerified || !overall}>Stamp this visit <ArrowUpRight size={18} /></button>
        </form><p className="capture-footnote"><ShieldCheck size={14} /> A production app should capture accuracy and coordinates at submission, verify them server-side, then send any full review or image through moderation.</p></section></div>}
    </div>
  );
}
