import { photoUrl } from "@/lib/photos";
import { ArrowRight, BookmarkCheck, ConciergeBell, History, Hourglass, Users, Bookmark, Check, Clock3, Copy, Heart, MapPin, Megaphone, Minus, Navigation, TrendingDown, TrendingUp, TriangleAlert, UtensilsCrossed } from "lucide-react";
import { useState, type ReactNode } from "react";
import { areaOf, busyNames, busyness, isThin, Pattern, placeCity, statusWords, deltaIsProblem, deltaText, directionsUrl, DriverId, driversOf, waitDelta, Experience, Friend, Notice, Place, postedLabel, scoreLevel, serviceIsPoor, TimeWindow, Vibe, vibeLevel, vibeOf, vibeWords, waitLabel } from "@/lib/live";

/** One drawn icon per status, each a different shape so the state reads without colour:
 * Hot = flame, Good = check, Mixed = so-so wave, Rough = alert mark, None = question mark. */
export function VibeIcon({ vibe, size = 18 }: { vibe: Vibe; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, className: `vibe-icon is-${vibe}` } as const;
  if (vibe === "hot") return <svg {...common}><path fill="currentColor" d="M12 1.6c.7 3.3 3.1 5 4.8 7.3 1.4 1.9 2.5 3.9 2.5 6.3a7.3 7.3 0 0 1-14.6 0c0-2.7 1.4-4.8 3.1-6.4.2 1.8 1 3 2.3 3.5C9.6 8.5 10.4 4.6 12 1.6z" /><path fill="var(--c2, #FF5A1F)" d="M12 11.6c1.8 1.5 3.3 3 3.3 5.1a3.3 3.3 0 0 1-6.6 0c0-1.6 1-2.8 2-3.6.1.8.5 1.3 1.1 1.5-.2-1.2-.1-2.1.2-3z" /></svg>;
  if (vibe === "good") return <svg {...common}><path fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" d="M5 12.6l4.6 4.5L19 7.4" /></svg>;
  if (vibe === "mixed") return <svg {...common}><path fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" d="M3.6 13.2c1.5-2.6 3.3-2.6 4.8 0s3.3 2.6 4.8 0 3.3-2.6 4.8 0 1.6 1.4 2.4.8" /></svg>;
  if (vibe === "rough") return <svg {...common}><path fill="currentColor" d="M10.2 4.4a1.8 1.8 0 0 1 3.6 0l-.5 9.4a1.3 1.3 0 0 1-2.6 0z" /><circle cx="12" cy="19" r="2" fill="currentColor" /></svg>;
  return <svg {...common}><path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" d="M8.9 9.1a3.1 3.1 0 1 1 4.6 2.7c-1 .55-1.5 1.25-1.5 2.3v.5" /><circle cx="12" cy="18.3" r="1.6" fill="currentColor" /></svg>;
}

/** Why a place has its status: service bell, hourglass, plate with a down arrow, people. */
export function DriverIcon({ id, size = 14 }: { id: DriverId; size?: number }) {
  if (id === "service") return <ConciergeBell size={size} strokeWidth={2.4} aria-hidden />;
  if (id === "wait") return <Hourglass size={size} strokeWidth={2.4} aria-hidden />;
  if (id === "slammed") return <Users size={size} strokeWidth={2.4} aria-hidden />;
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><ellipse cx="10" cy="15" rx="8" ry="4.4" /><ellipse cx="10" cy="14.6" rx="3.6" ry="1.8" /><path d="M19.5 3v8M16.8 8.4l2.7 2.8 2.7-2.8" /></svg>;
}

/** The top one or two drivers, as small labelled pills (or bare dots on map pins). */
export function DriverBadges({ notice, max = 2, bare = false }: { notice: Notice | null; max?: number; bare?: boolean }) {
  const drivers = driversOf(notice).slice(0, max);
  if (!drivers.length) return null;
  return <span className={`drivers ${bare ? "is-bare" : ""}`}>{drivers.map((driver) => <span key={driver.id} className={`driver sev-${driver.severity} is-${driver.id}`} title={driver.label}><DriverIcon id={driver.id} size={bare ? 11 : 13} />{!bare && <span>{driver.label}</span>}</span>)}</span>;
}

/** Wait colour follows the bump over usual, not the raw minutes. */
function waitLevel(notice: Notice) { const delta = waitDelta(notice); if (delta === undefined) return notice.wait < 10 ? "good" : notice.wait < 30 ? "mid" : "bad"; return delta >= 20 ? "bad" : delta > 10 ? "mid" : "good"; }

/** "15 min, +5": the wait with how far it is from usual; a bump over 10 min is flagged. */
export function WaitText({ notice, suffix = "", compact = false }: { notice: Notice | null; suffix?: string; compact?: boolean }) {
  if (!notice) return <>—</>;
  const extra = deltaText(notice);
  const show = extra && (waitDelta(notice) ?? 0) > 0;
  return <span className="wait-text">{waitLabel(notice)}{suffix}{show && <span className={`wait-delta ${deltaIsProblem(notice) ? "is-problem" : ""}`} title="Compared with the usual wait">{compact ? " " : ", "}{extra}</span>}</span>;
}

/** The glossy verdict sticker: colour and face say how the night is going, size says how busy. */
export function Sticker({ vibe, size = 1, className = "" }: { vibe: Vibe; size?: 0 | 1 | 2 | 3; className?: string }) {
  return <span className={`sticker vibe-${vibe} size-${size} ${className}`} aria-hidden><VibeIcon vibe={vibe} size={[16, 19, 24, 34][size]} /></span>;
}

/** Friends at a place: overlapping avatar bubbles (sample people only in this prototype). */
export function FriendStack({ friends, max = 3 }: { friends: Friend[]; max?: number }) {
  if (!friends.length) return null;
  return <span className="friend-stack" aria-hidden>{friends.slice(0, max).map((friend) => <i key={friend.initials} style={{ ["--h" as string]: friend.hue }}>{friend.initials}</i>)}{friends.length > max && <i className="is-more">+{friends.length - max}</i>}</span>;
}
export function friendsLine(friends: Friend[]) { return friends.length === 1 ? `${friends[0].name} is here` : `${friends[0].name} and ${friends.length - 1} friend${friends.length > 2 ? "s" : ""} are here`; }

/** Three bars, filled by how busy the place is. */
export function BusyMeter({ notice }: { notice: Notice | null }) {
  const level = busyness(notice);
  return <span className="busy-meter" role="img" aria-label={notice ? `${busyNames[level]}` : "No reports"}>{[0, 1, 2].map((bar) => <i key={bar} className={notice && bar <= level ? "is-on" : ""} />)}</span>;
}

function Trend({ now, before, kind }: { now: number; before?: number; kind: "wait" | "score" }) {
  if (before === undefined) return <span className="trend is-flat">First read</span>;
  const delta = Math.round((now - before) * 10) / 10;
  if (Math.abs(delta) < 0.1) return <span className="trend is-flat"><Minus size={13} aria-hidden /> Holding</span>;
  const better = kind === "wait" ? delta < 0 : delta > 0;
  const Icon = delta > 0 ? TrendingUp : TrendingDown;
  const words = kind === "wait" ? `${Math.abs(delta)} min ${delta > 0 ? "longer" : "shorter"}` : `${delta > 0 ? "Up" : "Down"} ${Math.abs(delta)}`;
  return <span className={`trend ${better ? "is-better" : "is-worse"}`}><Icon size={13} aria-hidden /> {words}</span>;
}

/** Recent history, for places with few or no reports tonight. Clearly not live. */
export function PatternNote({ pattern, compact = false }: { pattern: Pattern; compact?: boolean }) {
  return <div className={`pattern-note ${compact ? "is-compact" : ""}`}>
    <p className="pattern-head"><History size={15} aria-hidden /><b>Recent history</b><span>not live</span>{pattern.hasSample && <SourceStamp source="sample" />}</p>
    <p className="pattern-line">{pattern.food}.</p>
    {!compact && <p className="pattern-line is-minor">{pattern.service} · {pattern.wait}</p>}
  </div>;
}

export function SourceStamp({ source }: { source: Notice["source"] }) {
  return <span className={`source-stamp ${source === "yours" ? "is-yours" : ""}`}>{source === "yours" ? "Your report" : "Sample"}</span>;
}

const windowWords: Record<TimeWindow, string> = { now: "Tonight", "1h": "An hour ago", "3h": "Three hours ago", week: "Last week" };

/** The place card: verdict sticker, where it is (with directions), the three numbers, who's there, and tips. */
/** A free-licensed photo of a dish the place's source says it serves. Always says it was not taken there. */
export function DishPhoto({ place, compact = false }: { place: Place; compact?: boolean }) {
  const src = photoUrl(place);
  if (!place.photo || !src) return null;
  const { dish, credit, license, licenseUrl, sourceUrl } = place.photo;
  if (compact) return <img className="dish-thumb" src={src} alt={`${dish}, example photo not taken at ${place.name}`} loading="lazy" />;
  return <figure className="dish-photo">
    <img src={src} alt={`${dish}, example photo not taken at ${place.name}`} loading="lazy" />
    <figcaption><b>{dish}</b><span>Example photo, not taken here · <a href={sourceUrl} target="_blank" rel="noreferrer">{credit}</a>, <a href={licenseUrl} target="_blank" rel="noreferrer">{license}</a>, resized</span></figcaption>
  </figure>;
}

export function Placard({ place, notice, window, saved, onReport, onOpen, onSave, restamp, visits = [], friends = [], pattern = null }: {
  place: Place; notice: Notice | null; window: TimeWindow; saved: boolean;
  onReport: () => void; onOpen?: () => void; onSave: () => void; restamp?: string; visits?: Experience[]; friends?: Friend[]; pattern?: Pattern | null;
}) {
  const fromHistory = !notice && Boolean(pattern);
  const vibe = notice ? vibeOf(notice) : pattern ? pattern.vibe : "none";
  const level = vibeLevel(vibe);
  const picked = visits.some((visit) => visit.recommend);
  const tips = visits.filter((visit) => visit.review.trim() || visit.dish.trim()).slice(0, 2);
  const [copied, setCopied] = useState(false);
  function copyAddress() {
    navigator.clipboard?.writeText(`${place.address}, ${placeCity(place)}`).then(() => { setCopied(true); globalThis.setTimeout(() => setCopied(false), 1600); }).catch(() => undefined);
  }
  return <article key={notice?.source === "yours" ? restamp : undefined} className={`placard level-${level} vibe-${vibe} ${fromHistory ? "is-history" : ""} ${notice?.source === "yours" && restamp ? "is-reissued" : ""}`} aria-label={`${place.name}, ${notice ? statusWords(notice) : pattern ? `${pattern.words}, recent history` : vibeWords.none}`}>
    <DishPhoto place={place} />
    <header className="placard-hero">
      <Sticker vibe={vibe} size={3} className={`placard-sticker ${fromHistory ? "is-history" : ""}`} />
      <div className="placard-title">
        <h2>{place.name}</h2>
        <p className="placard-verdict"><b><Sticker vibe={vibe} size={0} />{!notice ? (pattern ? pattern.words : vibeWords.none) : vibe === "hot" ? "Hot tonight" : statusWords(notice)}</b>{notice ? <span><BusyMeter notice={notice} /> {busyNames[busyness(notice)]}</span> : <span>{pattern ? "No reports tonight" : windowWords[window]}</span>}</p>
        {notice && <DriverBadges notice={notice} />}
        <p className="placard-cuisine">{place.cuisine}{place.isSample && <span className="source-stamp is-place">Sample place</span>}{picked && <span className="pick-tag"><Heart size={12} fill="currentColor" aria-hidden /> Your pick</span>}</p>
      </div>
    </header>
    <div className="placard-where">
      <p className="placard-address"><MapPin size={16} aria-hidden /><span><b>{place.address}</b><small>{place.walkMinutes} min {place.area === "mission" ? "walk" : "drive"} · {areaOf(place.area).name}</small></span></p>
      <div className="where-actions">
        <a className="tile-btn" href={directionsUrl(place)} target="_blank" rel="noreferrer"><Navigation size={17} aria-hidden /> Directions</a>
        <button className="tile-btn" type="button" onClick={copyAddress}>{copied ? <><Check size={17} aria-hidden /> Copied</> : <><Copy size={17} aria-hidden /> Copy address</>}</button>
      </div>
    </div>
    {notice ? <>
      <dl className="placard-grid">
        <div className={`stat level-${waitLevel(notice)}`}><dt>Wait</dt><dd>{notice.wait ? notice.wait : "0"}<small>min</small></dd>{notice.usual !== undefined ? <span className={`trend is-usual ${deltaIsProblem(notice) ? "is-worse" : "is-flat"}`}>Usual {notice.usual} min{deltaText(notice) && <b>, {deltaText(notice)}</b>}</span> : <Trend now={notice.wait} before={notice.previous?.wait} kind="wait" />}</div>
        <div className={`stat level-${scoreLevel(notice.food)}`}><dt>Food</dt><dd>{notice.food.toFixed(1)}</dd><Trend now={notice.food} before={notice.previous?.food} kind="score" /></div>
        <div className={`stat level-${scoreLevel(notice.service)}`}><dt>Service</dt><dd>{notice.service.toFixed(1)}</dd><Trend now={notice.service} before={notice.previous?.service} kind="score" /></div>
      </dl>
      {(notice.note || serviceIsPoor(notice)) && <p className={`placard-note ${serviceIsPoor(notice) ? "is-alert" : ""}`}>{serviceIsPoor(notice) ? <TriangleAlert size={17} aria-hidden /> : <Megaphone size={17} aria-hidden />}<span>{serviceIsPoor(notice) && <b>Service is struggling. </b>}{notice.note}</span></p>}
      {isThin(notice) && pattern && <PatternNote pattern={pattern} compact />}
    </> : pattern ? <PatternNote pattern={pattern} /> : <p className="placard-empty">No reports here {window === "now" ? "tonight" : "in this window"}. Yours would be the first, and first reports earn bonus points.</p>}
    {friends.length > 0 && <p className="placard-friends"><FriendStack friends={friends} /><span>{friendsLine(friends)}</span><SourceStamp source="sample" /></p>}
    {notice && <footer className="placard-foot"><span><Clock3 size={14} aria-hidden /> {window === "week" ? "" : `${windowWords[window]} · `}{postedLabel(notice.postedMinutesAgo, window)} · {notice.reports} report{notice.reports === 1 ? "" : "s"}</span><span className="stamps">{notice.withSample && <SourceStamp source="sample" />}<SourceStamp key={restamp} source={notice.source} /></span></footer>}
    <section className="placard-tips" aria-label="Tips and picks">
      <h3>Tips &amp; picks</h3>
      {tips.length ? <ul>{tips.map((visit) => <li key={visit.id}>
        {visit.dish.trim() && <span className="tip-dish"><UtensilsCrossed size={14} aria-hidden /> {visit.dish}{visit.recommend && <Heart size={13} fill="currentColor" aria-label="recommended" />}</span>}
        {visit.review.trim() && <q>{visit.review}</q>}
        <small>You · {visit.savedAt}</small>
      </li>)}</ul> : <p className="quiet">No tips yet. Leave the first one when you report: <b>+10 points</b>.</p>}
    </section>
    <div className="placard-actions">
      <button className="btn btn-report btn-wide" type="button" onClick={onReport}><Megaphone size={19} aria-hidden /> {notice ? "Report from here" : "Be the first to report"}</button>
      <div className="placard-secondary">
        {onOpen && <button className="btn btn-line" type="button" onClick={onOpen}>Details <ArrowRight size={16} aria-hidden /></button>}
        <button className={`btn btn-line ${saved ? "is-on" : ""}`} type="button" onClick={onSave} aria-pressed={saved}>{saved ? <BookmarkCheck size={17} aria-hidden /> : <Bookmark size={17} aria-hidden />} {saved ? "My spot" : "Add to my spots"}</button>
      </div>
    </div>
  </article>;
}

/** One row of a list: verdict tile, name, address, wait. */
export function NoticeRow({ place, notice, selected, onSelect, picked, trailing, friends = [], pattern = null, spot = false }: {
  place: Place; notice: Notice | null; selected?: boolean; onSelect: () => void; picked?: boolean; trailing?: ReactNode; friends?: Friend[]; pattern?: Pattern | null; spot?: boolean;
}) {
  const fromHistory = !notice && Boolean(pattern);
  const vibe = notice ? vibeOf(notice) : pattern ? pattern.vibe : "none";
  return <div className={`notice-row ${selected ? "is-selected" : ""}`}>
    <button type="button" className="notice-row-main" onClick={onSelect} aria-pressed={selected}>
      <span className="notice-tile-slot"><Sticker vibe={vibe} size={busyness(notice)} className={fromHistory ? "is-history" : ""} /></span>
      <span className="notice-row-copy">
        <b>{place.name}{spot && <BookmarkCheck size={13} aria-label="My spot" className="row-spot" />}{picked && <Heart size={13} fill="currentColor" aria-label="Your pick" className="row-pick" />}</b>
        <small className="row-address">{place.address} · {place.walkMinutes} min</small>
        <small className={`row-state vibe-${vibe} ${fromHistory ? "is-history" : ""}`}>{notice ? statusWords(notice) : pattern ? <><History size={12} aria-hidden /> {pattern.words} · recent history</> : vibeWords.none}{notice && <> · <WaitText notice={notice} /></>}{friends.length > 0 && <FriendStack friends={friends} max={2} />}</small>
        {notice && <DriverBadges notice={notice} />}
        {pattern && (!notice || isThin(notice)) && <small className="row-pattern">{notice ? "Few reports tonight. " : ""}{pattern.food}</small>}
      </span>
      <span className={`notice-wait ${fromHistory ? "is-history" : ""}`}><b>{notice ? (notice.wait ? notice.wait : "0") : pattern ? `~${pattern.typicalWait}` : "—"}</b><small>{notice || pattern ? "min" : ""}</small></span>
    </button>
    {trailing}
  </div>;
}

/** An unissued card: the empty state for anything that has nothing yet. */
export function EmptyNotice({ band, title, children, action }: { band: string; title: string; children: ReactNode; action?: ReactNode }) {
  return <article className="placard empty-notice">
    <div className="empty-notice-body"><span className="empty-band" role="img" aria-label={band}><Sticker vibe="none" size={2} /></span><h2>{title}</h2><p>{children}</p>{action}</div>
  </article>;
}

export { waitLabel };
