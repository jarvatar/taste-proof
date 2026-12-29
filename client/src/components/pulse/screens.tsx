import { ArrowRight, BellRing, Heart, History, List, Map as MapIcon, MessageCircle, SearchX, Send, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import { LiveMap } from "@/components/LiveMap";
import { DriverBadges, Sticker } from "@/components/Placard";
import { driversOf, statusWords, vibeOf, vibeRank, type Notice, type Place } from "@/lib/live";
import { ageText, matchesChip, matchesQuery, type Chip } from "@/lib/pulse";
import type { Ctx, Post } from "./ctx";
import { AudienceIcon, audienceWords, Avatar, ChipRow, distanceText, EmptyState, Freshness, LiveChip, PlacePhoto, SampleStamp, SaveButton, SearchBox, Segmented, SkeletonCards, StatusLine } from "./ui";

export type DiscoverTab = "foryou" | "now" | "following";
export type DiscoverState = { query: string; chip: Chip; tab: DiscoverTab };
export type MapState = { chip: Chip; view: "map" | "list"; selected: string };

export function chipsFor(ctx: Ctx, query: string) {
  const base = ctx.areaPlaces.filter((place) => matchesQuery(place, query));
  const count = (chip: Chip) => base.filter((place) => matchesChip(chip, place, ctx.live[place.id])).length;
  const cuisines = Array.from(new Set(ctx.areaPlaces.map((place) => place.cuisinePath)));
  return [{ id: "all", label: "All", count: count("all") }, { id: "nowait", label: "No wait", count: count("nowait") }, { id: "greatservice", label: "Great service", count: count("greatservice") },
    ...cuisines.map((cuisine) => ({ id: `cuisine:${cuisine}`, label: cuisine, count: count(`cuisine:${cuisine}` as Chip) }))];
}

function filtered(ctx: Ctx, query: string, chip: Chip) {
  const rank = (place: Place) => (ctx.live[place.id].notice ? vibeRank(ctx.live[place.id].notice) : ctx.history[place.id].pattern ? 35 : 50);
  return ctx.areaPlaces.filter((place) => matchesQuery(place, query) && matchesChip(chip, place, ctx.live[place.id]))
    .sort((a, b) => (ctx.areaInfo.kind === "suburb" ? Number(ctx.spotIds.includes(b.id)) - Number(ctx.spotIds.includes(a.id)) : 0) || rank(a) - rank(b) || a.walkMinutes - b.walkMinutes);
}

function Rating({ ctx, place }: { ctx: Ctx; place: Place }) {
  const h = ctx.history[place.id];
  if (h.avg === null && h.mineAvg === null) return <span className="fp-rating is-none">No food history yet</span>;
  return <span className="fp-rating">{h.avg !== null && <><b>{h.avg.toFixed(1)}</b> food · {h.count} recent visit{h.count === 1 ? "" : "s"}{h.sample && <> <SampleStamp /></>}</>}{h.mineAvg !== null && <span className="fp-mine">You: {h.mineAvg}/10</span>}</span>;
}

/** Editorial card for For you: photo first, then the place, its food history, and tonight kept separate. */
export function PlaceCard({ ctx, place }: { ctx: Ctx; place: Place }) {
  const live = ctx.live[place.id];
  return <article className={`fp-card ${ctx.slipped.includes(place.id) ? "is-slipped" : ""}`}>
    <button type="button" className="fp-card-hit" onClick={() => ctx.openPlace(place.id)} aria-label={`Open ${place.name}`} />
    <PlacePhoto place={place} />
    <div className="fp-card-body">
      <div className="fp-card-title"><h3>{place.name}</h3><SaveButton saved={ctx.saved.includes(place.id)} onToggle={() => ctx.toggleSave(place.id)} name={place.name} compact /></div>
      <p className="fp-meta">{place.cuisine} · {distanceText(place)}{ctx.spotIds.includes(place.id) && <span className="fp-spot">{ctx.usingSampleSpots ? "Sample spot" : "My spot"}</span>}</p>
      <Rating ctx={ctx} place={place} />
      <div className="fp-tonight"><StatusLine live={live} pattern={ctx.history[place.id].pattern} />
        <div className="fp-chip-row"><LiveChip kind="wait" read={live.wait} /><LiveChip kind="crowd" read={live.crowd} /></div>
        <Freshness live={live} />
      </div>
    </div>
  </article>;
}

/** Compact comparison row for Right now and the map's list view. */
export function NowRow({ ctx, place, onOpen }: { ctx: Ctx; place: Place; onOpen?: () => void }) {
  const live = ctx.live[place.id];
  return <li className="fp-row"><button type="button" onClick={onOpen ?? (() => ctx.openPlace(place.id))}>
    <span className="fp-row-head"><b>{place.name}</b><small>{distanceText(place)}</small></span>
    <StatusLine live={live} pattern={ctx.history[place.id].pattern} />
    <span className="fp-chip-row"><LiveChip kind="wait" read={live.wait} /><LiveChip kind="crowd" read={live.crowd} /><LiveChip kind="service" read={live.service} /></span>
    <Freshness live={live} />
  </button></li>;
}

function SpotLead({ ctx }: { ctx: Ctx }) {
  const suburb = ctx.areaInfo.kind === "suburb";
  const ids = suburb ? [...ctx.spotIds].sort((a, b) => Number(ctx.slipped.includes(b)) - Number(ctx.slipped.includes(a))) : ctx.areaPlaces.filter((place) => vibeOf(ctx.live[place.id].notice) === "hot").map((place) => place.id);
  if (!ids.length) return suburb ? <section className="fp-lead"><h2>Your spots tonight</h2><p className="fp-note">Save the places you go to and they show up here first, with an alert if one slips.</p></section> : null;
  return <section className="fp-lead" aria-labelledby="lead-title">
    <div className="fp-section-head"><h2 id="lead-title">{ctx.areaInfo.lead}</h2>{(ctx.usingSampleSpots || !suburb) && ctx.showSample && <SampleStamp />}</div>
    {suburb && ctx.slipped.map((id) => { const place = ctx.areaPlaces.find((p) => p.id === id)!; const notice = ctx.live[id].notice; return <button key={id} type="button" className="fp-alert" onClick={() => ctx.openPlace(id)}><BellRing size={18} aria-hidden /><span><b>{place.short} slipped tonight.</b> {driversOf(notice).filter((d) => d.severity > 0).map((d) => d.label).join(", ")} compared with its usual.</span><ArrowRight size={16} aria-hidden /></button>; })}
    <div className="fp-lead-strip">{ids.map((id) => { const place = ctx.areaPlaces.find((p) => p.id === id)!; const live = ctx.live[id]; const pattern = ctx.history[id].pattern; const vibe = live.notice ? vibeOf(live.notice) : pattern ? pattern.vibe : "none";
      return <button key={id} type="button" className={`fp-lead-card ${ctx.slipped.includes(id) ? "is-slipped" : ""}`} onClick={() => ctx.openPlace(id)}><Sticker vibe={vibe} size={1} /><span><b>{place.short}</b><small>{live.notice ? statusWords(live.notice) : pattern ? pattern.words : "No reports"}</small></span></button>; })}</div>
    {suburb && ctx.usingSampleSpots && <p className="fp-note">Sample spots. Save your own and they replace these.</p>}
  </section>;
}

function NoResults({ onReset }: { onReset: () => void }) {
  return <EmptyState icon={<SearchX size={28} aria-hidden />} title="No places match" action={<button type="button" className="fp-btn is-quiet" onClick={onReset}>Clear search and filters</button>}>Try another word or a different filter. Places with an unknown wait never count as "No wait".</EmptyState>;
}

export function Discover({ ctx, state, setState, loading, onMap }: { ctx: Ctx; state: DiscoverState; setState: (next: Partial<DiscoverState>) => void; loading: boolean; onMap: () => void }) {
  const list = filtered(ctx, state.query, state.chip);
  const out = Object.entries(ctx.friendsHere).flatMap(([placeId, friends]) => ctx.areaPlaces.some((p) => p.id === placeId) ? friends.map((friend) => ({ friend, placeId })) : []);
  const reset = () => setState({ query: "", chip: "all" });
  return <div className="fp-screen">
    <SearchBox value={state.query} onChange={(query) => setState({ query })} />
    {out.length > 0 && <div className="fp-friends-strip" aria-label="Friends out tonight (sample)">{out.map(({ friend, placeId }) => <button key={`${friend.name}-${placeId}`} type="button" onClick={() => ctx.openPlace(placeId)}><Avatar friend={friend} size={40} /><small>{friend.name}</small></button>)}<SampleStamp /></div>}
    <Segmented<DiscoverTab> label="Discover views" value={state.tab} onChange={(tab) => setState({ tab })} options={[{ id: "foryou", label: "For you" }, { id: "now", label: "Right now" }, { id: "following", label: "Following" }]} />
    {state.tab !== "following" && <ChipRow label="Filters" chips={chipsFor(ctx, state.query)} value={state.chip} onChange={(chip) => setState({ chip: chip as Chip })} />}
    {loading ? <SkeletonCards /> : state.tab === "foryou" ? <>
      {!state.query && state.chip === "all" && <SpotLead ctx={ctx} />}
      {list.length ? <div className="fp-cards">{list.map((place) => <PlaceCard key={place.id} ctx={ctx} place={place} />)}</div> : <NoResults onReset={reset} />}
    </> : state.tab === "now" ? (list.length ? <ul className="fp-rows" aria-label="Right now">{list.map((place) => <NowRow key={place.id} ctx={ctx} place={place} />)}</ul> : <NoResults onReset={reset} />)
      : <Feed ctx={ctx} posts={ctx.posts.filter((post) => post.author)} empty="Nobody you follow has checked in nearby yet." />}
    <button type="button" className="fp-map-fab" onClick={onMap}><MapIcon size={18} aria-hidden /> Live map</button>
  </div>;
}

export function MapScreen({ ctx, state, setState }: { ctx: Ctx; state: MapState; setState: (next: Partial<MapState>) => void }) {
  const notices = useMemo(() => Object.fromEntries(ctx.areaPlaces.map((p) => [p.id, ctx.live[p.id].notice])) as Record<string, Notice | null>, [ctx.live, ctx.areaPlaces]);
  const dimmed = ctx.areaPlaces.filter((p) => !matchesChip(state.chip, p, ctx.live[p.id])).map((p) => p.id);
  const selected = ctx.areaPlaces.find((p) => p.id === state.selected) ?? ctx.areaPlaces[0];
  const live = ctx.live[selected.id];
  const chips = chipsFor(ctx, "").slice(0, 3);
  return <div className="fp-screen is-map">
    <div className="fp-map-bar"><ChipRow label="Map filters" chips={chips} value={state.chip} onChange={(chip) => setState({ chip: chip as Chip })} />
      <Segmented<"map" | "list"> label="Map or list" value={state.view} onChange={(view) => setState({ view })} options={[{ id: "map", label: "Map" }, { id: "list", label: "List" }]} /></div>
    {state.view === "map" ? <div className="fp-map-frame">
      <LiveMap places={ctx.areaPlaces} notices={notices} selectedId={selected.id} onSelect={(id) => setState({ selected: id })} issueKey="" showSample={ctx.showSample} pickIds={[]} dimmedIds={dimmed} friends={ctx.friendsHere} patterns={ctx.patterns} area={ctx.area} insetTop={24} insetBottom={250}>
        <div className="fp-preview" aria-live="polite">
          <div className="fp-preview-top"><div><h3>{selected.name}</h3><p className="fp-meta">{selected.cuisine} · {distanceText(selected)}</p></div><SaveButton saved={ctx.saved.includes(selected.id)} onToggle={() => ctx.toggleSave(selected.id)} name={selected.name} compact /></div>
          <StatusLine live={live} pattern={ctx.history[selected.id].pattern} />
          <div className="fp-chip-row"><LiveChip kind="wait" read={live.wait} /><LiveChip kind="service" read={live.service} /></div>
          <div className="fp-preview-foot"><Rating ctx={ctx} place={selected} /><Freshness live={live} /></div>
          <button type="button" className="fp-btn" onClick={() => ctx.openPlace(selected.id)}>See details <ArrowRight size={16} aria-hidden /></button>
        </div>
      </LiveMap>
    </div> : <ul className="fp-rows">{ctx.areaPlaces.filter((p) => !dimmed.includes(p.id)).map((place) => <NowRow key={place.id} ctx={ctx} place={place} />)}</ul>}
    {state.view === "list" && dimmed.length === ctx.areaPlaces.length && <NoResults onReset={() => setState({ chip: "all" })} />}
  </div>;
}

function PostCard({ ctx, post }: { ctx: Ctx; post: Post }) {
  const place = [...ctx.areaPlaces, ...[]].find((p) => p.id === post.placeId);
  const [draft, setDraft] = useState("");
  const [open, setOpen] = useState(false);
  if (!place) return null;
  const liked = ctx.likes.includes(post.id);
  const comments = ctx.comments.filter((c) => c.postId === post.id);
  const name = post.author ? post.author.name : "You";
  return <article className="fp-post">
    <header>{post.author ? <Avatar friend={post.author} /> : <Avatar friend={{ initials: "You", hue: 12, name: "You" }} />}<span><b>{name}</b> checked in at <button type="button" className="fp-link" onClick={() => ctx.openPlace(place.id)}>{place.name}</button><small>{ageText(post.minutesAgo)} · <AudienceIcon audience={post.audience} size={12} /> {audienceWords[post.audience]}{post.sample && <> · <SampleStamp /></>}</small></span></header>
    <button type="button" className="fp-post-photo" onClick={() => ctx.openPlace(place.id)} aria-label={`Open ${place.name}`}><PlacePhoto place={place} /></button>
    {post.rating && <p className="fp-post-text"><b>{post.rating.score}/10</b>{post.rating.dish && <> · {post.rating.dish}</>}{post.rating.notes && <span>{post.rating.notes}</span>}</p>}
    <div className="fp-post-actions">
      <button type="button" aria-pressed={liked} className={liked ? "is-on" : ""} onClick={() => ctx.toggleLike(post.id)}><Heart size={18} fill={liked ? "currentColor" : "none"} aria-hidden /> {liked ? "Liked" : "Like"}</button>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}><MessageCircle size={18} aria-hidden /> Comment{comments.length ? ` (${comments.length})` : ""}</button>
      <SaveButton saved={ctx.saved.includes(place.id)} onToggle={() => ctx.toggleSave(place.id)} name={place.name} />
    </div>
    {open && <div className="fp-comments">{comments.map((c) => <p key={c.id}><b>You</b> {c.text}</p>)}
      <form onSubmit={(event) => { event.preventDefault(); if (draft.trim()) { ctx.addComment(post.id, draft.trim()); setDraft(""); } }}><label className="sr-only" htmlFor={`c-${post.id}`}>Write a comment</label><input id={`c-${post.id}`} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write a comment" /><button type="submit" aria-label="Send comment"><Send size={16} aria-hidden /></button></form></div>}
  </article>;
}

function Feed({ ctx, posts, empty }: { ctx: Ctx; posts: Post[]; empty: string }) {
  const shown = posts.filter((post) => ctx.areaPlaces.some((p) => p.id === post.placeId));
  if (!shown.length) return <EmptyState icon={<UsersRound size={28} aria-hidden />} title="No posts yet" action={<button type="button" className="fp-btn is-quiet" onClick={() => ctx.setShowSample(true)}>Find friends</button>}>{empty} Finding friends needs accounts, which this prototype doesn't have yet.</EmptyState>;
  return <div className="fp-feed">{shown.map((post) => <PostCard key={post.id} ctx={ctx} post={post} />)}</div>;
}

export function Friends({ ctx }: { ctx: Ctx }) {
  return <div className="fp-screen">
    <div className="fp-section-head"><h1>Friends</h1></div>
    <p className="fp-note">Check-ins your friends shared, and yours that you shared with friends or the public. Only-me visits stay in My food.{ctx.showSample && " Friend check-ins here are sample data: names only, no opinions."}</p>
    <Feed ctx={ctx} posts={ctx.posts} empty="When friends check in, their visits show up here." />
  </div>;
}

export type FoodTab = "visited" | "want" | "ratings";
export function MyFood({ ctx, tab, setTab, allPlaces }: { ctx: Ctx; tab: FoodTab; setTab: (tab: FoodTab) => void; allPlaces: Place[] }) {
  const byId = (id: string) => allPlaces.find((p) => p.id === id)!;
  const visitedIds = new Set(ctx.checkIns.map((c) => c.placeId));
  const want = ctx.saved.filter((id) => !visitedIds.has(id));
  return <div className="fp-screen">
    <section className="fp-profile"><Avatar friend={{ initials: "You", hue: 12, name: "You" }} size={56} /><div><h1>My food</h1>
      <p className="fp-stats"><span><b>{ctx.checkIns.length}</b> visit{ctx.checkIns.length === 1 ? "" : "s"}</span><span><b>{ctx.saved.length}</b> saved</span><span><b>{ctx.ratings.length}</b> rated</span></p></div></section>
    <Segmented<FoodTab> label="My food" value={tab} onChange={setTab} options={[{ id: "visited", label: "Visited" }, { id: "want", label: "Want to try" }, { id: "ratings", label: "Ratings" }]} />
    {tab === "visited" ? (ctx.checkIns.length ? <ul className="fp-list">{ctx.checkIns.map((c) => { const place = byId(c.placeId); const rating = ctx.ratings.find((r) => r.checkInId === c.id);
      return <li key={c.id}><button type="button" onClick={() => ctx.openPlace(place.id)}><PlacePhoto place={place} className="is-thumb" /><span><b>{place.name}</b><small>{new Date(c.at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} · <AudienceIcon audience={c.audience} size={12} /> {audienceWords[c.audience]}</small>{rating && <small>Rated {rating.score}/10{rating.dish ? ` · ${rating.dish}` : ""}</small>}</span></button>
        {!rating && <button type="button" className="fp-btn is-quiet is-small" onClick={() => ctx.startRating(place.id, c.id)}>Rate</button>}</li>; })}</ul>
      : <EmptyState title="No visits yet" action={<button type="button" className="fp-btn" onClick={() => ctx.startCheckIn()}>Check in somewhere</button>}>Check in when you sit down. You can keep a visit to yourself with Only me.</EmptyState>)
    : tab === "want" ? (want.length ? <ul className="fp-list">{want.map((id) => { const place = byId(id); return <li key={id}><button type="button" onClick={() => ctx.openPlace(id)}><PlacePhoto place={place} className="is-thumb" /><span><b>{place.name}</b><small>{place.cuisine} · {distanceText(place)}</small></span></button><SaveButton saved onToggle={() => ctx.toggleSave(id)} name={place.name} compact /></li>; })}</ul>
      : <EmptyState title="Nothing saved to try" >Save a place you haven't been to and it waits here. Places you save are also your spots on the map.</EmptyState>)
    : (ctx.ratings.length ? <ul className="fp-list">{ctx.ratings.map((r) => { const place = byId(r.placeId); return <li key={r.id}><button type="button" onClick={() => ctx.openPlace(place.id)}><span className="fp-score">{r.score}<small>/10</small></span><span><b>{place.name}</b>{r.dish && <small>{r.dish}</small>}{r.notes && <small className="fp-quote">{r.notes}</small>}<small>{new Date(r.at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</small></span></button></li>; })}</ul>
      : <EmptyState title="No meals rated yet">After a visit, rate the meal from 1 to 10. Ratings are yours; they don't change tonight's status.</EmptyState>)}
    <label className="fp-switch"><input type="checkbox" checked={ctx.showSample} onChange={(e) => ctx.setShowSample(e.target.checked)} /><span><b>Show sample data</b><small>Readings, history and friends marked SAMPLE are made up for this prototype.</small></span></label>
  </div>;
}

export { History, List };
export const vibeFor = (notice: Notice | null) => vibeOf(notice);
export { DriverBadges };
