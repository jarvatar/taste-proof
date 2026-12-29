import { Bell, Bookmark, BookmarkCheck, Compass, Globe2, Lock, Map as MapIcon, MapPin, Plus, Search, UserRound, UsersRound, UtensilsCrossed, X } from "lucide-react";
import type { ReactNode } from "react";
import { DriverBadges, Sticker } from "@/components/Placard";
import { TasteproofMark } from "@/components/TasteproofMark";
import { photoUrl } from "@/lib/photos";
import { areaOf, busyness, isThin, statusWords, vibeOf, vibeWords, type Friend, type Pattern, type Place } from "@/lib/live";
import { ageText, labelOf, type Audience, type Crowd, type FieldRead, type RightNow, type WaitBucket } from "@/lib/pulse";

export type Tab = "discover" | "map" | "checkin" | "friends" | "food";
export const tabs: { id: Tab; label: string; icon: typeof Compass }[] = [
  { id: "discover", label: "Discover", icon: Compass }, { id: "map", label: "Live map", icon: MapIcon }, { id: "checkin", label: "Check in", icon: Plus },
  { id: "friends", label: "Friends", icon: UsersRound }, { id: "food", label: "My food", icon: UtensilsCrossed },
];

export function SampleStamp() { return <span className="fp-sample">Sample</span>; }

export function AudienceIcon({ audience, size = 14 }: { audience: Audience; size?: number }) {
  const Icon = audience === "public" ? Globe2 : audience === "friends" ? UsersRound : Lock;
  return <Icon size={size} aria-hidden />;
}
export const audienceWords: Record<Audience, string> = { friends: "Friends", public: "Public", me: "Only me" };

/** The photo slot: the dish photo when there is one, otherwise a warm tile with the cuisine. Never pretends to be the restaurant. */
export function PlacePhoto({ place, className = "", showCaption = false }: { place: Place; className?: string; showCaption?: boolean }) {
  const src = photoUrl(place);
  if (!src || !place.photo) return <div className={`fp-photo is-empty ${className}`} aria-hidden><UtensilsCrossed size={26} /><span>{place.cuisinePath}</span></div>;
  return <figure className={`fp-photo ${className}`}>
    <img src={src} alt={`${place.photo.dish}, example photo not taken at ${place.name}`} loading="lazy" />
    {showCaption ? <figcaption><b>{place.photo.dish}</b> · Example photo, not taken here · <a href={place.photo.sourceUrl} target="_blank" rel="noreferrer">{place.photo.credit}</a>, <a href={place.photo.licenseUrl} target="_blank" rel="noreferrer">{place.photo.license}</a>, resized</figcaption>
      : <span className="fp-photo-tag">Example photo</span>}
  </figure>;
}

const crowdTone: Record<Crowd, string> = { quiet: "quiet", lively: "lively", packed: "packed" };
const waitTone = (bucket: WaitBucket) => bucket === "none" || bucket === "under10" ? "quiet" : bucket === "30plus" ? "packed" : "lively";

/** A compact live indicator. Unknown is its own state; it never reads as "No wait". Stale values say so. */
export function LiveChip({ kind, read }: { kind: "crowd" | "wait" | "service"; read: FieldRead<string> | null }) {
  const noun = kind === "crowd" ? "Crowd" : kind === "wait" ? "Wait" : "Service";
  if (!read) return <span className="fp-chip is-unknown"><i aria-hidden>?</i>{noun} unknown</span>;
  const tone = read.stale ? "unknown" : kind === "crowd" ? crowdTone[read.value as Crowd] : kind === "wait" ? waitTone(read.value as WaitBucket) : read.value === "slow" ? "packed" : "quiet";
  const text = kind === "crowd" ? labelOf.crowd(read.value as Crowd) : kind === "wait" ? labelOf.wait(read.value as WaitBucket) : `Service ${labelOf.service(read.value as never).toLowerCase()}`;
  return <span className={`fp-chip is-${tone}`} title={read.stale ? `Last observed ${ageText(read.minutesAgo)}` : undefined}><i aria-hidden className={`dot is-${tone}`} />{text}{read.stale && <em> · {ageText(read.minutesAgo)}</em>}</span>;
}

export function Freshness({ live }: { live: RightNow }) {
  if (live.newestMinutes === null) return <span className="fp-fresh">No reports tonight</span>;
  const sample = [live.crowd, live.wait, live.service].some((read) => read?.source === "sample");
  const reads = [live.crowd, live.wait, live.service].filter(Boolean) as FieldRead<string>[];
  if (reads.every((read) => read.stale)) return <span className="fp-fresh is-stale">Nothing current · last observed {ageText(live.newestMinutes)}</span>;
  return <span className="fp-fresh">Updated {ageText(live.newestMinutes)} · {live.reports} report{live.reports === 1 ? "" : "s"}{sample && <> · <SampleStamp /></>}</span>;
}

/** Status line: the Tasteproof sticker plus words judged against the place's own usual, and why it is off. */
export function StatusLine({ live, pattern }: { live: RightNow; pattern: Pattern | null }) {
  const notice = live.notice;
  const vibe = notice ? vibeOf(notice) : pattern ? pattern.vibe : "none";
  const words = notice ? statusWords(notice) : pattern ? `${pattern.words} (recent history)` : vibeWords.none;
  return <span className={`fp-status vibe-${vibe}`}><Sticker vibe={vibe} size={0} /><b>{words}</b>{notice && <DriverBadges notice={notice} />}{notice && isThin(notice) && <small>few reports</small>}</span>;
}

export function avgFood(pattern: Pattern | null) { return pattern ? pattern.count : 0; }

export function SaveButton({ saved, onToggle, name, compact = false }: { saved: boolean; onToggle: () => void; name: string; compact?: boolean }) {
  return <button type="button" className={`fp-save ${saved ? "is-on" : ""} ${compact ? "is-compact" : ""}`} aria-pressed={saved} aria-label={saved ? `Remove ${name} from my spots` : `Add ${name} to my spots`} onClick={(event) => { event.stopPropagation(); onToggle(); }}>
    {saved ? <BookmarkCheck size={18} aria-hidden /> : <Bookmark size={18} aria-hidden />}{!compact && <span>{saved ? "My spot" : "Save"}</span>}
  </button>;
}

export function Avatar({ friend, size = 32 }: { friend: Pick<Friend, "initials" | "hue" | "name">; size?: number }) {
  return <span className="fp-avatar" style={{ width: size, height: size, background: `hsl(${friend.hue} 55% 42%)`, fontSize: size * 0.36 }} aria-hidden>{friend.initials}</span>;
}

export function Header({ areaName, alerts, onArea, onAlerts }: { areaName: string; alerts: number; onArea: () => void; onAlerts: () => void }) {
  return <header className="fp-header">
    <span className="fp-brand"><TasteproofMark /><b>Tasteproof</b></span>
    <button type="button" className="fp-area" onClick={onArea} aria-label={`Area: ${areaName}. Change area`}><MapPin size={16} aria-hidden /><span>{areaName}</span></button>
    <button type="button" className="fp-icon-btn" onClick={onAlerts} aria-label={alerts ? `Notifications, ${alerts} new` : "Notifications"}><Bell size={20} aria-hidden />{alerts > 0 && <span className="fp-badge">{alerts}</span>}</button>
  </header>;
}

export function SearchBox({ value, onChange, label = "Search restaurants" }: { value: string; onChange: (value: string) => void; label?: string }) {
  return <label className="fp-search"><Search size={18} aria-hidden /><span className="sr-only">{label}</span>
    <input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search by name, cuisine or street" />
    {value && <button type="button" onClick={() => onChange("")} aria-label="Clear search"><X size={16} aria-hidden /></button>}
  </label>;
}

export function ChipRow({ chips, value, onChange, label }: { chips: { id: string; label: string; count?: number }[]; value: string; onChange: (id: string) => void; label: string }) {
  return <div className="fp-chips" role="radiogroup" aria-label={label}>{chips.map((chip) => <button key={chip.id} type="button" role="radio" aria-checked={chip.id === value} className={chip.id === value ? "is-on" : ""} onClick={() => onChange(chip.id)}>{chip.label}{chip.count !== undefined && <small>{chip.count}</small>}</button>)}</div>;
}

export function Segmented<T extends string>({ options, value, onChange, label }: { options: { id: T; label: string }[]; value: T; onChange: (id: T) => void; label: string }) {
  return <div className="fp-seg" role="tablist" aria-label={label}>{options.map((option) => <button key={option.id} type="button" role="tab" aria-selected={option.id === value} className={option.id === value ? "is-on" : ""} onClick={() => onChange(option.id)}>{option.label}</button>)}</div>;
}

export function ChoiceTile({ selected, onClick, children, tone }: { selected: boolean; onClick: () => void; children: ReactNode; tone?: string }) {
  return <button type="button" role="radio" aria-checked={selected} className={`fp-tile ${selected ? "is-on" : ""} ${tone ? `tone-${tone}` : ""}`} onClick={onClick}>{children}</button>;
}

export function EmptyState({ icon, title, children, action }: { icon?: ReactNode; title: string; children?: ReactNode; action?: ReactNode }) {
  return <div className="fp-empty">{icon}<b>{title}</b>{children && <p>{children}</p>}{action}</div>;
}

export function SkeletonCards({ count = 3 }: { count?: number }) {
  return <div className="fp-skeletons" aria-busy="true" aria-label="Loading restaurants">{Array.from({ length: count }, (_, index) => <div key={index} className="fp-skel"><i /><b /><b className="short" /></div>)}</div>;
}

export function BottomNav({ tab, onTab }: { tab: Tab; onTab: (tab: Tab) => void }) {
  return <nav className="fp-nav" aria-label="Main">{tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={`${tab === id ? "is-on" : ""} ${id === "checkin" ? "is-primary" : ""}`} aria-current={tab === id ? "page" : undefined} onClick={() => onTab(id)}><span className="fp-nav-icon"><Icon size={id === "checkin" ? 24 : 21} aria-hidden /></span><span>{label}</span></button>)}</nav>;
}

export function distanceText(place: Place) { return `${place.walkMinutes} min ${place.area === "mission" ? "walk" : "drive"}`; }
export const areaName = (place: Place) => areaOf(place.area).name;
export const busyNameOf = (live: RightNow) => (live.notice ? ["Quiet", "Steady", "Busy"][busyness(live.notice)] : "");
export { UserRound };
