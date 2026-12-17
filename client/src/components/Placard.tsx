import { ArrowRight, Bookmark, Check, Clock3, Copy, Heart, MapPin, Megaphone, Minus, Navigation, TrendingDown, TrendingUp, TriangleAlert, UtensilsCrossed } from "lucide-react";
import { useState, type ReactNode } from "react";
import { busyNames, busyness, directionsUrl, Experience, Friend, Notice, Place, postedLabel, scoreLevel, serviceIsPoor, TimeWindow, Vibe, vibeLevel, vibeOf, vibeWords, waitLabel } from "@/lib/live";

/** One glyph per verdict, so the map reads without words: flame, smile, meh, frown. */
/** One drawn icon per verdict, so the state reads from the shape alone:
 * Hot = flame, Good = sun, Mixed = sun behind a cloud, Rough = storm cloud, None = question mark. */
export function VibeIcon({ vibe, size = 18 }: { vibe: Vibe; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, className: `vibe-icon is-${vibe}` } as const;
  if (vibe === "hot") return <svg {...common}><path fill="currentColor" d="M12 1.6c.7 3.3 3.1 5 4.8 7.3 1.4 1.9 2.5 3.9 2.5 6.3a7.3 7.3 0 0 1-14.6 0c0-2.7 1.4-4.8 3.1-6.4.2 1.8 1 3 2.3 3.5C9.6 8.5 10.4 4.6 12 1.6z" /><path fill="var(--c2, #FF5A1F)" d="M12 11.6c1.8 1.5 3.3 3 3.3 5.1a3.3 3.3 0 0 1-6.6 0c0-1.6 1-2.8 2-3.6.1.8.5 1.3 1.1 1.5-.2-1.2-.1-2.1.2-3z" /></svg>;
  if (vibe === "good") return <svg {...common}><g stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1="12" y1="2.6" x2="12" y2="4.9" transform={`rotate(${a} 12 12)`} />)}</g><circle cx="12" cy="12" r="5" fill="currentColor" /></svg>;
  if (vibe === "mixed") return <svg {...common}><g stroke="#fff" strokeWidth="2" strokeLinecap="round"><line x1="9" y1="1.8" x2="9" y2="3.4" /><line x1="2.6" y1="8.4" x2="4.2" y2="8.4" /><line x1="4.4" y1="3.8" x2="5.5" y2="4.9" /><line x1="13.6" y1="3.8" x2="12.5" y2="4.9" /></g><circle cx="9" cy="8.6" r="3.9" fill="var(--c2, #EFA414)" stroke="#fff" strokeWidth="1.6" /><path fill="#fff" stroke="rgba(36,27,23,.28)" strokeWidth=".9" d="M7.6 21h9.6a4.1 4.1 0 0 0 .7-8.15 5.4 5.4 0 0 0-10.2 1.3A3.45 3.45 0 0 0 7.6 21z" /></svg>;
  if (vibe === "rough") return <svg {...common}><path fill="currentColor" d="M6.8 15.6h10.6a4.2 4.2 0 0 0 .7-8.35A5.8 5.8 0 0 0 6.9 8.4a3.6 3.6 0 0 0-.1 7.2z" /><path fill="#FFE27A" stroke="var(--c2, #C62B3A)" strokeWidth="1" strokeLinejoin="round" d="M12.9 12.6l-3.2 5h2.6l-1.4 4.9 4.8-6.2h-2.7l1.6-3.7z" /></svg>;
  return <svg {...common}><path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" d="M8.9 9.1a3.1 3.1 0 1 1 4.6 2.7c-1 .55-1.5 1.25-1.5 2.3v.5" /><circle cx="12" cy="18.3" r="1.6" fill="currentColor" /></svg>;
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

export function SourceStamp({ source }: { source: Notice["source"] }) {
  return <span className={`source-stamp ${source === "yours" ? "is-yours" : ""}`}>{source === "yours" ? "Your report" : "Sample"}</span>;
}

const windowWords: Record<TimeWindow, string> = { now: "Tonight", "1h": "An hour ago", "3h": "Three hours ago", week: "Last week" };

/** The place card: verdict sticker, where it is (with directions), the three numbers, who's there, and tips. */
export function Placard({ place, notice, window, saved, onReport, onOpen, onSave, restamp, visits = [], friends = [] }: {
  place: Place; notice: Notice | null; window: TimeWindow; saved: boolean;
  onReport: () => void; onOpen?: () => void; onSave: () => void; restamp?: string; visits?: Experience[]; friends?: Friend[];
}) {
  const vibe = vibeOf(notice);
  const level = vibeLevel(vibe);
  const picked = visits.some((visit) => visit.recommend);
  const tips = visits.filter((visit) => visit.review.trim() || visit.dish.trim()).slice(0, 2);
  const [copied, setCopied] = useState(false);
  function copyAddress() {
    navigator.clipboard?.writeText(`${place.address}, San Francisco, CA`).then(() => { setCopied(true); globalThis.setTimeout(() => setCopied(false), 1600); }).catch(() => undefined);
  }
  return <article key={notice?.source === "yours" ? restamp : undefined} className={`placard level-${level} vibe-${vibe} ${notice?.source === "yours" && restamp ? "is-reissued" : ""}`} aria-label={`${place.name}, ${vibeWords[vibe]}`}>
    <header className="placard-hero">
      <Sticker vibe={vibe} size={3} className="placard-sticker" />
      <div className="placard-title">
        <h2>{place.name}</h2>
        <p className="placard-verdict"><b><Sticker vibe={vibe} size={0} />{vibe === "hot" ? "Hot tonight" : vibeWords[vibe]}</b>{notice ? <span><BusyMeter notice={notice} /> {busyNames[busyness(notice)]}</span> : <span>{windowWords[window]}</span>}</p>
        <p className="placard-cuisine">{place.cuisine}{picked && <span className="pick-tag"><Heart size={12} fill="currentColor" aria-hidden /> Your pick</span>}</p>
      </div>
    </header>
    <div className="placard-where">
      <p className="placard-address"><MapPin size={16} aria-hidden /><span><b>{place.address}</b><small>{place.walkMinutes} min walk · Mission, SF</small></span></p>
      <div className="where-actions">
        <a className="tile-btn" href={directionsUrl(place)} target="_blank" rel="noreferrer"><Navigation size={17} aria-hidden /> Directions</a>
        <button className="tile-btn" type="button" onClick={copyAddress}>{copied ? <><Check size={17} aria-hidden /> Copied</> : <><Copy size={17} aria-hidden /> Copy address</>}</button>
      </div>
    </div>
    {notice ? <>
      <dl className="placard-grid">
        <div className={`stat level-${notice.wait < 10 ? "good" : notice.wait < 30 ? "mid" : "bad"}`}><dt>Wait</dt><dd>{notice.wait ? notice.wait : "0"}<small>min</small></dd><Trend now={notice.wait} before={notice.previous?.wait} kind="wait" /></div>
        <div className={`stat level-${scoreLevel(notice.food)}`}><dt>Food</dt><dd>{notice.food.toFixed(1)}</dd><Trend now={notice.food} before={notice.previous?.food} kind="score" /></div>
        <div className={`stat level-${scoreLevel(notice.service)}`}><dt>Service</dt><dd>{notice.service.toFixed(1)}</dd><Trend now={notice.service} before={notice.previous?.service} kind="score" /></div>
      </dl>
      {(notice.note || serviceIsPoor(notice)) && <p className={`placard-note ${serviceIsPoor(notice) ? "is-alert" : ""}`}>{serviceIsPoor(notice) ? <TriangleAlert size={17} aria-hidden /> : <Megaphone size={17} aria-hidden />}<span>{serviceIsPoor(notice) && <b>Service is struggling. </b>}{notice.note}</span></p>}
    </> : <p className="placard-empty">No reports here {window === "now" ? "tonight" : "in this window"}. Yours would be the first, and first reports earn bonus points.</p>}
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
        <button className={`btn btn-line ${saved ? "is-on" : ""}`} type="button" onClick={onSave} aria-pressed={saved}><Bookmark size={17} fill={saved ? "currentColor" : "none"} aria-hidden /> {saved ? "Saved" : "Save"}</button>
      </div>
    </div>
  </article>;
}

/** One row of a list: verdict tile, name, address, wait. */
export function NoticeRow({ place, notice, selected, onSelect, picked, trailing, friends = [] }: {
  place: Place; notice: Notice | null; selected?: boolean; onSelect: () => void; picked?: boolean; trailing?: ReactNode; friends?: Friend[];
}) {
  const vibe = vibeOf(notice);
  return <div className={`notice-row ${selected ? "is-selected" : ""}`}>
    <button type="button" className="notice-row-main" onClick={onSelect} aria-pressed={selected}>
      <span className="notice-tile-slot"><Sticker vibe={vibe} size={busyness(notice)} /></span>
      <span className="notice-row-copy">
        <b>{place.name}{picked && <Heart size={13} fill="currentColor" aria-label="Your pick" className="row-pick" />}</b>
        <small className="row-address">{place.address} · {place.walkMinutes} min</small>
        <small className={`row-state vibe-${vibe}`}>{vibeWords[vibe]}{notice && <> · {busyNames[busyness(notice)]}</>}{friends.length > 0 && <FriendStack friends={friends} max={2} />}</small>
      </span>
      <span className="notice-wait"><b>{notice ? (notice.wait ? notice.wait : "0") : "—"}</b><small>{notice ? "min" : ""}</small></span>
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
