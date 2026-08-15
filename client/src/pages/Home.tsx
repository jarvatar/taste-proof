/**
 * Tasteproof design reminder: Neighbourhood Field Notes favors an editorial
 * map-and-notes composition. Evidence, provenance, and the primary visit action
 * take precedence over hype, ratings, and generic directory design.
 */
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronRight,
  Compass,
  FileText,
  LocateFixed,
  MapPin,
  Navigation,
  PencilLine,
  Search,
  ShieldCheck,
  Sparkles,
  TimerReset,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { TasteproofMark } from "@/components/TasteproofMark";

type Tab = "explore" | "notes" | "account";
type Place = {
  id: string;
  name: string;
  cuisine: string;
  walk: string;
  district: string;
  tone: string;
  source: string;
};

type SavedNote = {
  place: string;
  signal: string;
  text: string;
  savedAt: string;
};

const places: Place[] = [
  { id: "linden", name: "Linden & Salt", cuisine: "Seasonal small plates", walk: "4 min walk", district: "Market edge", tone: "celadon", source: "Route note · refreshed today" },
  { id: "saffron", name: "Saffron House", cuisine: "Regional Indian", walk: "7 min walk", district: "Mission", tone: "paper", source: "Route note · refreshed today" },
  { id: "bowl", name: "Bowl & Broth", cuisine: "Hand-pulled noodles", walk: "9 min walk", district: "Valencia", tone: "ink", source: "Route note · refreshed today" },
];

const signals = [
  { id: "return", label: "I would return", icon: Bookmark },
  { id: "value", label: "Worth the table", icon: Sparkles },
  { id: "detail", label: "A detail worth keeping", icon: PencilLine },
];

function prettyDate(date = new Date()) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("explore");
  const [selectedPlaceId, setSelectedPlaceId] = useState("linden");
  const [isRecordOpen, setIsRecordOpen] = useState(false);
  const [isCaptureOpen, setIsCaptureOpen] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [selectedSignal, setSelectedSignal] = useState("");
  const [noteText, setNoteText] = useState("");
  const [savedNote, setSavedNote] = useState<SavedNote | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const stored = window.localStorage.getItem("tasteproof-prototype-note");
    if (stored) setSavedNote(JSON.parse(stored) as SavedNote);
  }, []);

  const selectedPlace = places.find((place) => place.id === selectedPlaceId) ?? places[0];
  const results = useMemo(
    () =>
      places.filter((place) =>
        `${place.name} ${place.cuisine} ${place.district}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  function openRecord(placeId: string) {
    setSelectedPlaceId(placeId);
    setIsRecordOpen(true);
  }

  function openCapture() {
    setIsRecordOpen(false);
    setIsCaptureOpen(true);
    setIsChecking(false);
    setIsVerified(false);
    setSelectedSignal("");
    setNoteText("");
  }

  function testVisitCheck() {
    setIsChecking(true);
    window.setTimeout(() => {
      setIsChecking(false);
      setIsVerified(true);
    }, 1050);
  }

  function saveNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isVerified || !selectedSignal) return;
    const created: SavedNote = {
      place: selectedPlace.name,
      signal: signals.find((signal) => signal.id === selectedSignal)?.label ?? "Field note",
      text: noteText.trim(),
      savedAt: prettyDate(),
    };
    window.localStorage.setItem("tasteproof-prototype-note", JSON.stringify(created));
    setSavedNote(created);
    setIsCaptureOpen(false);
    setTab("notes");
  }

  function clearSavedNote() {
    window.localStorage.removeItem("tasteproof-prototype-note");
    setSavedNote(null);
  }

  return (
    <div className="tasteproof-shell">
      <header className="site-header">
        <button className="brand-lockup" type="button" onClick={() => { setTab("explore"); setIsRecordOpen(false); }} aria-label="Tasteproof home">
          <TasteproofMark className="brand-mark" />
          <span>
            <strong>Tasteproof</strong>
            <small>Field notes for where you eat</small>
          </span>
        </button>
        <div className="header-location"><MapPin size={15} /> Mission District <ChevronRight size={15} /></div>
        <button className="header-action" type="button" onClick={() => setIsCaptureOpen(true)}>
          <PencilLine size={17} /> <span>New note</span>
        </button>
      </header>

      <main className="app-canvas">
        {tab === "explore" && (
          <section className="explore-view" aria-label="Explore nearby places">
            <aside className="explore-rail">
              <p className="eyebrow"><Compass size={14} /> Neighbourhood record</p>
              <h1>Eat somewhere worth remembering.</h1>
              <p className="rail-intro">Collect an honest note while you are still there. The place record starts with your visit, not a star average.</p>

              <div className="evidence-snapshot" aria-label="Pilot evidence rules">
                <span className="record-stamp"><ShieldCheck size={15} /> Evidence rule</span>
                <div><b>250m table check</b><small>Required before a take can count</small></div>
                <div><b>Today’s pilot route</b><small>Mission District · M-07</small></div>
              </div>

              <label className="search-box">
                <Search size={18} />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a place" aria-label="Find a place" />
              </label>

              <div className="place-list" aria-label="Nearby places">
                {results.map((place, index) => (
                  <button
                    key={place.id}
                    className={`place-list-item ${place.id === selectedPlaceId ? "is-selected" : ""}`}
                    type="button"
                    onClick={() => openRecord(place.id)}
                  >
                    <span className={`place-index tone-${place.tone}`}>0{index + 1}</span>
                    <span className="place-list-copy">
                      <strong>{place.name}</strong>
                      <small>{place.walk} · {place.district}</small>
                      <em><ShieldCheck size={11} /> Check required · {place.source}</em>
                    </span>
                    <ChevronRight size={18} />
                  </button>
                ))}
                {results.length === 0 && <p className="empty-search">No prototype place matches that search.</p>}
              </div>

              <div className="proof-legend"><ShieldCheck size={17} /><span><b>Proof first.</b> Visits are checked before a note can count.</span></div>
            </aside>

            <section className="map-stage" aria-label="Illustrated neighbourhood map">
              <img className="map-art" src="/manus-storage/tasteproof-neighbourhood-map_15cf7f92.jpg" alt="Editorial map texture for the Mission District" />
              <div className="map-grid" aria-hidden="true" />
              <div className="map-label map-label-top">24TH / VALENCIA</div>
              <div className="map-label map-label-bottom">YOU ARE HERE · TEST MODE</div>
              <div className="map-coordinate coordinate-one">N 37°45.12′ · W 122°25.33′</div>
              <div className="map-coordinate coordinate-two">M-07 / FIELD GRID</div>
              <div className="receipt-fragment"><span>PLACE LOG</span><b>01—03</b><small>CHECK AT TABLE</small></div>
              <div className="route-line route-one" aria-hidden="true" />
              <div className="route-line route-two" aria-hidden="true" />
              {places.map((place, index) => (
                <button
                  key={place.id}
                  className={`map-pin pin-${index + 1} ${place.id === selectedPlaceId ? "is-active" : ""}`}
                  type="button"
                  onClick={() => openRecord(place.id)}
                  aria-label={`Open ${place.name}`}
                >
                  <MapPin size={19} fill="currentColor" />
                  <span>{place.name}</span>
                </button>
              ))}
              <div className="you-are-here"><span /><LocateFixed size={18} /> Your test location</div>
              <div className="map-toolbox">
                <button type="button" aria-label="Recenter prototype map"><Navigation size={19} /></button>
                <button type="button" aria-label="Map layer details"><span>+</span></button>
              </div>
              <div className="map-microcard">
                <span className="stamp-icon"><Check size={13} /></span>
                <div><b>Real visit, better record.</b><small>Prototype uses a simulated check.</small></div>
              </div>
            </section>
          </section>
        )}

        {tab === "notes" && (
          <section className="notes-view" aria-label="Your field notes">
            <div className="notes-intro">
              <p className="eyebrow"><FileText size={14} /> Personal archive</p>
              <h1>Your field notes.</h1>
              <p>These test notes live only in this browser. A production review would be sent to moderation after server-side visit validation.</p>
              <button className="ink-button" type="button" onClick={() => setIsCaptureOpen(true)}><PencilLine size={17} /> Add another note</button>
            </div>
            <div className="notes-canvas">
              {savedNote ? (
                <article className="saved-note-card">
                  <div className="saved-note-top"><span className="paper-tag">SAVED IN THIS BROWSER</span><span>{savedNote.savedAt}</span></div>
                  <p className="note-place"><MapPin size={18} /> {savedNote.place}</p>
                  <h2>{savedNote.signal}</h2>
                  {savedNote.text ? <p className="note-body">“{savedNote.text}”</p> : <p className="note-body muted-note">No written note was added.</p>}
                  <div className="note-status"><TimerReset size={16} /> Awaiting moderation in a production workflow</div>
                  <button className="text-button" type="button" onClick={clearSavedNote}>Clear saved note</button>
                </article>
              ) : (
                <article className="empty-note-card">
                  <div className="empty-note-icon"><PencilLine size={29} /></div>
                  <h2>Nothing filed yet.</h2>
                  <p>Choose a nearby place, run the test visit check, then save your first field note.</p>
                  <button className="saffron-button" type="button" onClick={() => setTab("explore")}>Explore places <ArrowUpRight size={17} /></button>
                </article>
              )}
              <figure className="table-figure"><img src="/manus-storage/tasteproof-table-detail_db122da1.jpg" alt="Restaurant table detail" /><figcaption>Write it down while the details remain.</figcaption></figure>
            </div>
          </section>
        )}

        {tab === "account" && (
          <section className="account-view" aria-label="Prototype settings">
            <div className="account-stamp"><TasteproofMark /><span>TEST<br />BUILD</span></div>
            <div>
              <p className="eyebrow"><ShieldCheck size={14} /> Privacy by design</p>
              <h1>Nothing leaves this browser.</h1>
              <p>This handoff prototype simulates the check-in flow. It never requests location permission, sends a review, or creates an account.</p>
              <div className="account-list">
                <div><Check size={18} /> Test note persisted with local browser storage</div>
                <div><Check size={18} /> Visit check labelled as simulated</div>
                <div><Check size={18} /> No seeded reviews or ratings shown</div>
              </div>
            </div>
          </section>
        )}
      </main>

      <nav className="bottom-nav" aria-label="Primary navigation">
        <button className={tab === "explore" ? "is-active" : ""} type="button" onClick={() => setTab("explore")}><Compass size={20} /><span>Explore</span></button>
        <button className={tab === "notes" ? "is-active" : ""} type="button" onClick={() => setTab("notes")}><FileText size={20} /><span>Field notes</span></button>
        <button className={tab === "account" ? "is-active" : ""} type="button" onClick={() => setTab("account")}><ShieldCheck size={20} /><span>About</span></button>
      </nav>

      {isRecordOpen && (
        <div className="overlay" role="presentation" onMouseDown={() => setIsRecordOpen(false)}>
          <aside className="record-sheet" role="dialog" aria-modal="true" aria-label={`${selectedPlace.name} record`} onMouseDown={(event) => event.stopPropagation()}>
            <button className="sheet-close" type="button" onClick={() => setIsRecordOpen(false)} aria-label="Close place record"><X size={20} /></button>
            <div className="record-image"><img src="/manus-storage/tasteproof-discovery-hero_10329f82.jpg" alt="Restaurant discovery setting" /><span className="paper-tag">PLACE RECORD · PILOT</span></div>
            <div className="record-content">
              <p className="eyebrow">{selectedPlace.district} · {selectedPlace.walk}</p>
              <h2>{selectedPlace.name}</h2>
              <p className="record-cuisine">{selectedPlace.cuisine}</p>
              <div className="evidence-row"><span><ShieldCheck size={16} /> Visit-based notes</span><span><TimerReset size={16} /> Trend needs more history</span></div>
              <section className="empty-evidence"><span className="empty-evidence-num">0</span><div><b>No verified takes yet.</b><p>The record becomes more useful when people add notes from the table, not from memory days later.</p></div></section>
              <button className="saffron-button wide" type="button" onClick={openCapture}><PencilLine size={18} /> Add a location-checked take</button>
              <button className="text-button centered" type="button" onClick={() => setIsRecordOpen(false)}>Keep exploring</button>
            </div>
          </aside>
        </div>
      )}

      {isCaptureOpen && (
        <div className="overlay capture-overlay" role="presentation" onMouseDown={() => setIsCaptureOpen(false)}>
          <section className="capture-sheet" role="dialog" aria-modal="true" aria-label="Add a location-checked take" onMouseDown={(event) => event.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="capture-header"><button className="back-button" type="button" onClick={() => setIsCaptureOpen(false)}><ArrowLeft size={19} /> Cancel</button><span className="paper-tag">TEST FLOW</span></div>
            <p className="eyebrow"><MapPin size={14} /> {selectedPlace.name}</p>
            <h2>Leave a note while the table is still warm.</h2>
            <p className="capture-intro">This prototype runs a simulated 250m visit check. It does not access your device location.</p>

            <div className={`verification-box ${isVerified ? "is-verified" : ""}`}>
              <div className="verification-icon">{isVerified ? <Check size={22} /> : <LocateFixed size={22} />}</div>
              <div>
                <b>{isVerified ? "Simulated visit check passed" : "Confirm the visit before you write"}</b>
                <p>{isVerified ? "Prototype result: 68m from the saved doorway. Production will verify this server-side." : "Use the test control to imitate the app’s foreground location step."}</p>
              </div>
              {!isVerified && <button type="button" onClick={testVisitCheck} disabled={isChecking}>{isChecking ? "Checking…" : "Test visit check"}</button>}
            </div>

            <form onSubmit={saveNote}>
              <fieldset className="signal-field" disabled={!isVerified}>
                <legend>What stays with you?</legend>
                <div className="signal-options">
                  {signals.map((signal) => {
                    const Icon = signal.icon;
                    return <button key={signal.id} type="button" className={selectedSignal === signal.id ? "is-selected" : ""} onClick={() => setSelectedSignal(signal.id)} aria-pressed={selectedSignal === signal.id}><Icon size={19} /><span>{signal.label}</span></button>;
                  })}
                </div>
              </fieldset>
              <label className="note-input"><span>Optional detail</span><textarea value={noteText} onChange={(event) => setNoteText(event.target.value)} placeholder="A dish, a texture, a moment you want to recall later…" maxLength={280} disabled={!isVerified} /><small>{noteText.length}/280</small></label>
              <button className="saffron-button wide" type="submit" disabled={!isVerified || !selectedSignal}>Save field note <ArrowUpRight size={18} /></button>
            </form>
            <p className="capture-footnote"><ShieldCheck size={14} /> For a real app, coordinates and accuracy are captured at submission and verified again on the server.</p>
          </section>
        </div>
      )}
    </div>
  );
}
