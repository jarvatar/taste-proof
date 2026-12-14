import { ArrowRight, Bookmark, CircleDashed, Clock3, Flame, Frown, Heart, MapPin, Meh, Megaphone, Minus, Smile, TrendingDown, TrendingUp, TriangleAlert, UtensilsCrossed } from "lucide-react";
import type { ReactNode } from "react";
import { busyNames, busyness, Experience, Notice, Place, postedLabel, scoreLevel, serviceIsPoor, TimeWindow, Vibe, vibeLevel, vibeOf, vibeWords, waitLabel } from "@/lib/live";

/** One glyph per verdict, so the map reads without words: flame, smile, meh, frown. */
export function VibeIcon({ vibe, size = 18 }: { vibe: Vibe; size?: number }) {
  const Icon = vibe === "hot" ? Flame : vibe === "good" ? Smile : vibe === "mixed" ? Meh : vibe === "rough" ? Frown : CircleDashed;
  return <Icon size={size} strokeWidth={2.4} aria-hidden fill={vibe === "hot" ? "currentColor" : "none"} />;
}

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

/** The place card: verdict band, where it is, the three numbers, and what visitors left behind. */
export function Placard({ place, notice, window, saved, onReport, onOpen, onSave, restamp, visits = [] }: {
  place: Place; notice: Notice | null; window: TimeWindow; saved: boolean;
  onReport: () => void; onOpen?: () => void; onSave: () => void; restamp?: string; visits?: Experience[];
}) {
  const vibe = vibeOf(notice);
  const level = vibeLevel(vibe);
  const picked = visits.some((visit) => visit.recommend);
  const tips = visits.filter((visit) => visit.review.trim() || visit.dish.trim()).slice(0, 2);
  return <article key={notice?.source === "yours" ? restamp : undefined} className={`placard ${notice?.source === "yours" && restamp ? "is-reissued" : ""}`} aria-label={`${place.name}, ${vibeWords[vibe]}`}>
    <header className={`placard-band level-${level} vibe-${vibe}`}>
      <span className="band-verdict"><span className="band-icon"><VibeIcon vibe={vibe} size={26} /></span><b>{vibeWords[vibe]}</b></span>
      <span className="band-when">{notice ? <><BusyMeter notice={notice} /> {busyNames[busyness(notice)]}</> : windowWords[window]}</span>
    </header>
    <div className="placard-head">
      <h2>{place.name}{picked && <span className="pick-tag"><Heart size={13} fill="currentColor" aria-hidden /> Your pick</span>}</h2>
      <p className="placard-address"><MapPin size={15} aria-hidden /><span><b>{place.address}</b> · {place.walkMinutes} min walk</span></p>
      <p className="placard-cuisine">{place.cuisine}</p>
    </div>
    {notice ? <>
      <dl className="placard-grid">
        <div><dt>Wait</dt><dd><span className={`swatch level-${notice.wait < 10 ? "good" : notice.wait < 30 ? "mid" : "bad"}`} aria-hidden />{notice.wait}<small>min</small></dd><Trend now={notice.wait} before={notice.previous?.wait} kind="wait" /></div>
        <div><dt>Food</dt><dd><span className={`swatch level-${scoreLevel(notice.food)}`} aria-hidden />{notice.food.toFixed(1)}</dd><Trend now={notice.food} before={notice.previous?.food} kind="score" /></div>
        <div><dt>Service</dt><dd><span className={`swatch level-${scoreLevel(notice.service)}`} aria-hidden />{notice.service.toFixed(1)}</dd><Trend now={notice.service} before={notice.previous?.service} kind="score" /></div>
      </dl>
      
      {(notice.note || serviceIsPoor(notice)) && <p className={`placard-note ${serviceIsPoor(notice) ? "is-alert" : ""}`}>{serviceIsPoor(notice) ? <TriangleAlert size={16} aria-hidden /> : <Megaphone size={16} aria-hidden />}<span>{serviceIsPoor(notice) && <b>Service is struggling. </b>}{notice.note}</span></p>}
      <footer className="placard-foot"><span><Clock3 size={14} aria-hidden /> {window === "week" ? "" : `${windowWords[window]} · `}{postedLabel(notice.postedMinutesAgo, window)} · {notice.reports} report{notice.reports === 1 ? "" : "s"}</span><span className="stamps">{notice.withSample && <SourceStamp source="sample" />}<SourceStamp key={restamp} source={notice.source} /></span></footer>
    </> : <p className="placard-empty">No reports here {window === "now" ? "tonight" : "in this window"}. Yours would be the first, and first reports earn bonus points.</p>}
    <section className="placard-tips" aria-label="Tips and picks">
      <h3>Tips &amp; picks</h3>
      {tips.length ? <ul>{tips.map((visit) => <li key={visit.id}>
        {visit.dish.trim() && <span className="tip-dish"><UtensilsCrossed size={13} aria-hidden /> {visit.dish}{visit.recommend && <Heart size={12} fill="currentColor" aria-label="recommended" />}</span>}
        {visit.review.trim() && <q>{visit.review}</q>}
        <small>You · {visit.savedAt}</small>
      </li>)}</ul> : <p className="quiet">No tips yet. Leave the first one when you report: +10 points.</p>}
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
export function NoticeRow({ place, notice, selected, onSelect, picked, trailing }: {
  place: Place; notice: Notice | null; selected?: boolean; onSelect: () => void; picked?: boolean; trailing?: ReactNode;
}) {
  const vibe = vibeOf(notice);
  return <div className={`notice-row ${selected ? "is-selected" : ""}`}>
    <button type="button" className="notice-row-main" onClick={onSelect} aria-pressed={selected}>
      <span className="notice-tile-slot"><span className={`notice-tile level-${vibeLevel(vibe)} vibe-${vibe} size-${busyness(notice)}`}><VibeIcon vibe={vibe} size={20} /></span></span>
      <span className="notice-row-copy">
        <b>{place.name}{picked && <Heart size={13} fill="currentColor" aria-label="Your pick" className="row-pick" />}</b>
        <small className="row-address">{place.address} · {place.walkMinutes} min</small>
        <small className="row-state">{vibeWords[vibe]}{notice && <> · {busyNames[busyness(notice)]}</>}</small>
      </span>
      <span className="notice-wait"><b>{notice ? (notice.wait ? notice.wait : "0") : "—"}</b><small>{notice ? "min" : ""}</small></span>
    </button>
    {trailing}
  </div>;
}

/** An unissued card: the empty state for anything that has nothing yet. */
export function EmptyNotice({ band, title, children, action }: { band: string; title: string; children: ReactNode; action?: ReactNode }) {
  return <article className="placard empty-notice">
    <header className="placard-band level-none"><b>{band}</b></header>
    <div className="empty-notice-body"><h2>{title}</h2><p>{children}</p>{action}</div>
  </article>;
}

export { waitLabel };
