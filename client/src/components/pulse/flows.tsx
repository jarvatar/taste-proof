import { ArrowLeft, Check, CheckCircle2, ExternalLink, History, MapPin, Navigation, RotateCcw, Search, Star } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { DriverBadges, PatternNote } from "@/components/Placard";
import { directionsUrl, driversOf, type Place } from "@/lib/live";
import { ageText, audiences, crowdOptions, labelOf, matchesQuery, serviceOptions, waitOptions, type Audience, type Crowd, type Service, type WaitBucket } from "@/lib/pulse";
import type { Ctx } from "./ctx";
import { AudienceIcon, ChoiceTile, distanceText, EmptyState, Freshness, LiveChip, PlacePhoto, SampleStamp, SaveButton, SearchBox, StatusLine } from "./ui";

/** A full-screen layer with its own back button; Escape closes it. Focus moves to its heading. */
export function Layer({ title, onClose, children, label = "Back", footer }: { title: string; onClose: () => void; children: ReactNode; label?: string; footer?: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus(); const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey); }, [onClose]);
  return <div className="fp-layer" role="dialog" aria-modal="true" aria-labelledby="layer-title">
    <div className="fp-layer-bar"><button type="button" className="fp-icon-btn" onClick={onClose} aria-label={label}><ArrowLeft size={22} aria-hidden /></button><h2 id="layer-title" tabIndex={-1} ref={ref}>{title}</h2></div>
    <div className="fp-layer-body">{children}</div>
    {footer && <div className="fp-layer-foot">{footer}</div>}
  </div>;
}

export function Detail({ ctx, place, onClose }: { ctx: Ctx; place: Place; onClose: () => void }) {
  const live = ctx.live[place.id];
  const hist = ctx.history[place.id];
  const mine = ctx.observations.filter((o) => o.placeId === place.id).sort((a, b) => Date.parse(b.at) - Date.parse(a.at)).slice(0, 4);
  const visits = ctx.checkIns.filter((c) => c.placeId === place.id).length;
  const sampleRead = [live.crowd, live.wait, live.service].some((r) => r?.source === "sample");
  return <Layer title={place.name} onClose={onClose} footer={<>
    <button type="button" className="fp-btn" onClick={() => ctx.startCheckIn(place.id)}><MapPin size={18} aria-hidden /> Check in</button>
    <button type="button" className="fp-btn is-quiet" onClick={() => ctx.startRating(place.id)}><Star size={18} aria-hidden /> Rate a meal</button>
  </>}>
    <PlacePhoto place={place} className="is-hero" showCaption />
    <div className="fp-detail-head">
      <div><h1>{place.name}</h1><p className="fp-meta">{place.cuisine} · {distanceText(place)}</p><p className="fp-meta">{place.address}</p></div>
      <SaveButton saved={ctx.saved.includes(place.id)} onToggle={() => ctx.toggleSave(place.id)} name={place.name} />
    </div>
    <p className="fp-links"><a href={directionsUrl(place)} target="_blank" rel="noreferrer"><Navigation size={15} aria-hidden /> Directions</a>{place.sourceUrl && <a href={place.sourceUrl} target="_blank" rel="noreferrer"><ExternalLink size={15} aria-hidden /> {place.sourceName}</a>}</p>

    <section className="fp-panel" aria-labelledby="food-h">
      <h2 id="food-h">Food, over time</h2>
      {hist.avg !== null ? <p className="fp-big"><b>{hist.avg.toFixed(1)}</b><span>out of 5 from {hist.count} recent visit{hist.count === 1 ? "" : "s"}</span>{hist.sample && <SampleStamp />}</p> : <p className="fp-note">No food history yet. This only fills in from real visits.</p>}
      {hist.pattern && <PatternNote pattern={hist.pattern} compact />}
      {hist.mineAvg !== null && <p className="fp-note">Your meals here: {hist.mineAvg}/10 average over {hist.mineCount}.</p>}
    </section>

    <section className="fp-panel is-now" aria-labelledby="now-h">
      <h2 id="now-h">Right now</h2>
      {live.newestMinutes === null ? <EmptyState title="No reports tonight">Nobody has reported here in the last hour. Check in and add what you see.</EmptyState> : <>
        <StatusLine live={live} pattern={null} />
        {live.notice && driversOf(live.notice).length > 0 && <p className="fp-note">Judged against this place's own usual night.</p>}
        <dl className="fp-now-grid">
          {(["crowd", "wait", "service"] as const).map((key) => { const read = live[key]; return <div key={key}><dt>{key === "crowd" ? "Crowd" : key === "wait" ? "Wait" : "Service"}</dt><dd><LiveChip kind={key} read={read as never} /></dd><dd className="fp-age">{read ? `${read.stale ? "Last observed" : "Observed"} ${ageText(read.minutesAgo)} · ${read.source === "sample" ? "sample" : "your report"}` : "No report"}</dd></div>; })}
        </dl>
        <Freshness live={live} />
      </>}
      <button type="button" className="fp-btn is-quiet" onClick={() => ctx.startReport(place.id)}>Report what you see</button>
    </section>

    <section className="fp-panel" aria-labelledby="obs-h">
      <h2 id="obs-h">Recent observations</h2>
      {mine.length || sampleRead ? <ul className="fp-obs">
        {mine.map((o) => <li key={o.id}><span><b>You</b> · {ageText(Math.round((Date.now() - Date.parse(o.at)) / 60000))}{o.confirms && " · confirmed"}</span>
          <span className="fp-chip-row">{o.crowd && <span className="fp-tag">{labelOf.crowd(o.crowd)}</span>}{o.wait && <span className="fp-tag">{labelOf.wait(o.wait)}</span>}{o.service && <span className="fp-tag">Service {labelOf.service(o.service).toLowerCase()}</span>}</span>
          {o.note && <q>{o.note}</q>}
          <button type="button" className="fp-btn is-quiet is-small" onClick={() => ctx.confirmObservation(place.id, o)}><Check size={15} aria-hidden /> Still accurate</button></li>)}
        {sampleRead && <li><span><b>Sample reading</b> · {ageText(4)} <SampleStamp /></span>
          <span className="fp-chip-row">{live.crowd?.source === "sample" && <span className="fp-tag">{labelOf.crowd(live.crowd.value)}</span>}{live.wait?.source === "sample" && <span className="fp-tag">{labelOf.wait(live.wait.value)}</span>}{live.service?.source === "sample" && <span className="fp-tag">Service {labelOf.service(live.service.value).toLowerCase()}</span>}</span>
          {live.notice?.note && <q>{live.notice.note}</q>}
          <button type="button" className="fp-btn is-quiet is-small" onClick={() => ctx.confirmObservation(place.id, "sample")}><Check size={15} aria-hidden /> Still accurate</button></li>}
      </ul> : <p className="fp-note">No observations yet.</p>}
    </section>
    <p className="fp-note">You've checked in here {visits} time{visits === 1 ? "" : "s"}. Place facts come from the source above; photos are examples, not taken here.</p>
  </Layer>;
}

/** Check in: pick a place, choose who sees it, done. The live report and rating come after, both optional. */
export function CheckInFlow({ ctx, allPlaces, initialPlaceId, onClose, onDone }: { ctx: Ctx; allPlaces: Place[]; initialPlaceId?: string; onClose: () => void; onDone: (placeId: string, audience: Audience) => void }) {
  const [placeId, setPlaceId] = useState(initialPlaceId ?? "");
  const [query, setQuery] = useState("");
  const [audience, setAudience] = useState<Audience>(() => (window.localStorage.getItem("tasteproof-last-audience") as Audience) || "friends");
  const place = allPlaces.find((p) => p.id === placeId);
  const nearby = ctx.areaPlaces.filter((p) => matchesQuery(p, query)).sort((a, b) => a.walkMinutes - b.walkMinutes);
  if (!place) return <Layer title="Check in" onClose={onClose}>
    <SearchBox value={query} onChange={setQuery} label="Search for the restaurant you're at" />
    <h3 className="fp-sub">{query ? "Matches" : "Nearby"}</h3>
    {nearby.length ? <ul className="fp-list">{nearby.map((p) => <li key={p.id}><button type="button" onClick={() => setPlaceId(p.id)}><PlacePhoto place={p} className="is-thumb" /><span><b>{p.name}</b><small>{p.cuisine} · {distanceText(p)}</small></span></button></li>)}</ul>
      : <EmptyState icon={<Search size={26} aria-hidden />} title="No match nearby" action={<button type="button" className="fp-btn is-quiet" onClick={() => setQuery("")}>Clear search</button>}>Only places in {ctx.areaInfo.name} are listed in this prototype.</EmptyState>}
  </Layer>;
  return <Layer title="Check in" onClose={onClose} footer={<button type="button" className="fp-btn is-wide" onClick={() => { window.localStorage.setItem("tasteproof-last-audience", audience); onDone(place.id, audience); }}>Check in at {place.short}</button>}>
    <div className="fp-confirm"><PlacePhoto place={place} className="is-thumb" /><div><b>{place.name}</b><small>{place.address}</small></div>{!initialPlaceId && <button type="button" className="fp-btn is-quiet is-small" onClick={() => setPlaceId("")}>Change</button>}</div>
    <fieldset className="fp-field"><legend>Who can see this visit?</legend>
      <div role="radiogroup" aria-label="Who can see this visit" className="fp-tiles is-stack">{audiences.map((a) => <ChoiceTile key={a.id} selected={audience === a.id} onClick={() => setAudience(a.id)}><AudienceIcon audience={a.id} size={20} /><span><b>{a.label}</b><small>{a.hint}</small></span></ChoiceTile>)}</div>
    </fieldset>
    <p className="fp-note">After you check in you can add a quick live report and rate your meal. Both are optional.</p>
  </Layer>;
}

export type ReportDraft = { crowd?: Crowd; wait?: WaitBucket; service?: Service; note: string };
/** Live report: crowd, wait, service. At least one. Each field saves with its own time. No food question here. */
export function ReportFlow({ place, checkedIn, onClose, onSubmit, draft, setDraft }: { place: Place; checkedIn: boolean; onClose: () => void; onSubmit: (draft: ReportDraft) => Promise<void>; draft: ReportDraft; setDraft: (draft: ReportDraft) => void }) {
  const [state, setState] = useState<"edit" | "sending" | "failed" | "done">("edit");
  const ready = Boolean(draft.crowd || draft.wait || (draft.service && draft.service !== "unobserved"));
  const send = async () => { if (!ready || state === "sending") return; setState("sending"); try { await onSubmit(draft); setState("done"); } catch { setState("failed"); } };
  if (state === "done") return <Layer title="Report sent" onClose={onClose} label="Close"><div className="fp-success"><CheckCircle2 size={44} aria-hidden /><h3>Thanks. {place.short} is updated.</h3><p>Only the fields you picked changed. The rest keep their own times.</p><button type="button" className="fp-btn" onClick={onClose}>Done</button></div></Layer>;
  const toggle = <K extends keyof ReportDraft>(key: K, value: ReportDraft[K]) => setDraft({ ...draft, [key]: draft[key] === value ? undefined : value });
  return <Layer title={`What's it like at ${place.short}?`} onClose={onClose} footer={<>
    {state === "failed" && <p className="fp-error" role="alert">Couldn't send. Your answers are kept. <button type="button" className="fp-link" onClick={send}><RotateCcw size={14} aria-hidden /> Retry</button></p>}
    <button type="button" className="fp-btn is-wide" disabled={!ready || state === "sending"} aria-disabled={!ready || state === "sending"} onClick={send}>{state === "sending" ? "Sending…" : ready ? "Send report" : "Pick at least one"}</button>
    <button type="button" className="fp-btn is-quiet is-wide" onClick={onClose}>{checkedIn ? "Skip" : "Cancel"}</button>
  </>}>
    {checkedIn && <p className="fp-banner"><Check size={16} aria-hidden /> You're checked in. A quick report helps people deciding where to eat.</p>}
    <fieldset className="fp-field"><legend>Crowd</legend><div role="radiogroup" aria-label="Crowd" className="fp-tiles">{crowdOptions.map((o) => <ChoiceTile key={o.id} tone={o.id} selected={draft.crowd === o.id} onClick={() => toggle("crowd", o.id)}>{o.label}</ChoiceTile>)}</div></fieldset>
    <fieldset className="fp-field"><legend>Wait for a table</legend><div role="radiogroup" aria-label="Wait for a table" className="fp-tiles">{waitOptions.map((o) => <ChoiceTile key={o.id} selected={draft.wait === o.id} onClick={() => toggle("wait", o.id)}>{o.label}</ChoiceTile>)}</div></fieldset>
    <fieldset className="fp-field"><legend>Service so far</legend><div role="radiogroup" aria-label="Service so far" className="fp-tiles">{serviceOptions.map((o) => <ChoiceTile key={o.id} selected={draft.service === o.id} onClick={() => toggle("service", o.id)}>{o.label}</ChoiceTile>)}</div></fieldset>
    <label className="fp-field"><span className="fp-label">Note (optional)</span><textarea rows={2} maxLength={140} value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} placeholder="e.g. bar seats open" /></label>
    <p className="fp-note">Rate the food later, once it arrives.</p>
  </Layer>;
}

export function RateFlow({ place, onClose, onSave }: { place: Place; onClose: () => void; onSave: (score: number, dish: string, notes: string) => void }) {
  const [score, setScore] = useState(0); const [dish, setDish] = useState(""); const [notes, setNotes] = useState("");
  return <Layer title="Rate your meal" onClose={onClose} footer={<button type="button" className="fp-btn is-wide" disabled={!score} onClick={() => onSave(score, dish.trim(), notes.trim())}>{score ? "Save to My food" : "Pick a score"}</button>}>
    <div className="fp-confirm"><PlacePhoto place={place} className="is-thumb" /><div><b>{place.name}</b><small>Just for you. It doesn't change tonight's status.</small></div></div>
    <fieldset className="fp-field"><legend>How was it, 1 to 10?</legend><div role="radiogroup" aria-label="Meal rating, 1 to 10" className="fp-scale">{Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <button key={n} type="button" role="radio" aria-checked={score === n} aria-label={`${n} out of 10`} className={score === n ? "is-on" : ""} onClick={() => setScore(n)}>{n}</button>)}</div>
      <p className="fp-scale-ends"><span>Not again</span><span>Unforgettable</span></p></fieldset>
    <label className="fp-field"><span className="fp-label">Dish (optional)</span><input value={dish} onChange={(e) => setDish(e.target.value)} placeholder="What did you order?" /></label>
    <label className="fp-field"><span className="fp-label">Notes (optional)</span><textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Anything to remember next time" /></label>
  </Layer>;
}

export function AreaPicker({ current, options, onPick, onClose }: { current: string; options: { id: string; name: string; city: string }[]; onPick: (id: string) => void; onClose: () => void }) {
  return <Layer title="Choose an area" onClose={onClose}>
    <p className="fp-note">Location access isn't used in this prototype. Pick an area by hand.</p>
    <div role="radiogroup" aria-label="Area" className="fp-tiles is-stack">{options.map((o) => <ChoiceTile key={o.id} selected={o.id === current} onClick={() => onPick(o.id)}><MapPin size={20} aria-hidden /><span><b>{o.name}</b><small>{o.city}</small></span></ChoiceTile>)}</div>
  </Layer>;
}

export function Alerts({ ctx, onClose }: { ctx: Ctx; onClose: () => void }) {
  return <Layer title="Notifications" onClose={onClose}>
    {ctx.slipped.length ? <ul className="fp-list">{ctx.slipped.map((id) => { const place = ctx.areaPlaces.find((p) => p.id === id)!; return <li key={id}><button type="button" onClick={() => ctx.openPlace(id)}><History size={22} aria-hidden /><span><b>{place.name} slipped tonight</b><small><DriverBadges notice={ctx.live[id].notice} /></small><small>Compared with its usual. {ctx.usingSampleSpots ? "Sample spot." : "One of your spots."}</small></span></button></li>; })}</ul>
      : <EmptyState title="Nothing new">You'll hear here when one of your spots slips compared with its usual.</EmptyState>}
  </Layer>;
}
