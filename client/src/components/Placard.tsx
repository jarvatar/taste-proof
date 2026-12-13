import { ArrowRight, Bookmark, Clock3, Minus, TrendingDown, TrendingUp, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { busyLevel, busyWords, Lens, lensLevel, lensValue, Notice, Place, postedLabel, scoreLevel, serviceIsPoor, TimeWindow } from "@/lib/live";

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

/** The full window notice for one place. */
export function Placard({ place, notice, window, saved, onReport, onOpen, onSave, restamp }: {
  place: Place; notice: Notice | null; window: TimeWindow; saved: boolean;
  onReport: () => void; onOpen?: () => void; onSave: () => void; restamp?: string;
}) {
  const level = notice ? busyLevel(notice.wait) : "none";
  return <article key={notice?.source === "yours" ? restamp : undefined} className={`placard ${notice?.source === "yours" && restamp ? "is-reissued" : ""}`} aria-label={`${place.name} live notice`}>
    <header className={`placard-band level-${level}`}>
      <b>{busyWords[level]}</b>
      <span>{window === "now" ? "Tonight" : window === "week" ? "Last week" : window === "1h" ? "An hour ago" : "Three hours ago"}</span>
    </header>
    <div className="placard-head">
      <h2>{place.name}</h2>
      <p>{place.cuisine} · {place.address} · {place.walkMinutes} min walk</p>
    </div>
    {notice ? <>
      <dl className="placard-grid">
        <div><dt>Wait</dt><dd><span className={`swatch level-${busyLevel(notice.wait)}`} aria-hidden />{notice.wait}<small>min</small></dd><Trend now={notice.wait} before={notice.previous?.wait} kind="wait" /></div>
        <div><dt>Food</dt><dd><span className={`swatch level-${scoreLevel(notice.food)}`} aria-hidden />{notice.food.toFixed(1)}</dd><Trend now={notice.food} before={notice.previous?.food} kind="score" /></div>
        <div><dt>Service</dt><dd><span className={`swatch level-${scoreLevel(notice.service)}`} aria-hidden />{notice.service.toFixed(1)}</dd><Trend now={notice.service} before={notice.previous?.service} kind="score" /></div>
      </dl>
      {(notice.note || serviceIsPoor(notice)) && <p className={`placard-note ${serviceIsPoor(notice) ? "is-alert" : ""}`}>{serviceIsPoor(notice) && <TriangleAlert size={16} aria-hidden />}<span>{serviceIsPoor(notice) && <b>Service is struggling. </b>}{notice.note}</span></p>}
      <footer className="placard-foot"><span><Clock3 size={14} aria-hidden /> {postedLabel(notice.postedMinutesAgo, window)} · {notice.reports} report{notice.reports === 1 ? "" : "s"}</span><span className="stamps">{notice.withSample && <SourceStamp source="sample" />}<SourceStamp key={restamp} source={notice.source} /></span></footer>
    </> : <p className="placard-empty">Nobody has posted from here in this window. Your report would be the first notice.</p>}
    <div className="placard-actions">
      <button className="btn btn-ink btn-wide" type="button" onClick={onReport}>{notice ? "Post a report from here" : "Be the first to report"}</button>
      <div className="placard-secondary">
        {onOpen && <button className="btn btn-line" type="button" onClick={onOpen}>Open record <ArrowRight size={16} aria-hidden /></button>}
        <button className={`btn btn-line ${saved ? "is-on" : ""}`} type="button" onClick={onSave} aria-pressed={saved}><Bookmark size={17} fill={saved ? "currentColor" : "none"} aria-hidden /> {saved ? "Saved" : "Save"}</button>
      </div>
    </div>
  </article>;
}

/** A one-line notice used in lists. */
export function NoticeRow({ place, notice, lens, selected, onSelect, trailing }: {
  place: Place; notice: Notice | null; lens: Lens; selected?: boolean; onSelect: () => void; trailing?: ReactNode;
}) {
  const level = lensLevel(notice, lens);
  return <div className={`notice-row ${selected ? "is-selected" : ""}`}>
    <button type="button" className="notice-row-main" onClick={onSelect} aria-pressed={selected}>
      <span className={`notice-chip level-${level}`}>{lensValue(notice, lens)}</span>
      <span className="notice-row-copy"><b>{place.name}</b><small>{notice ? `${busyWords[busyLevel(notice.wait)]} · Food ${notice.food.toFixed(1)} · Service ${notice.service.toFixed(1)}` : `${place.cuisinePath} · no reports yet`}</small></span>
      {serviceIsPoor(notice) && <span className="service-flag" title="Service is struggling"><TriangleAlert size={14} aria-hidden /><span className="sr-only">Service is struggling</span></span>}
    </button>
    {trailing}
  </div>;
}

/** An unissued placard: the empty state for anything that has no notice yet. */
export function EmptyNotice({ band, title, children, action }: { band: string; title: string; children: ReactNode; action?: ReactNode }) {
  return <article className="placard empty-notice">
    <header className="placard-band level-none"><b>{band}</b></header>
    <div className="empty-notice-body"><h2>{title}</h2><p>{children}</p>{action}</div>
  </article>;
}
