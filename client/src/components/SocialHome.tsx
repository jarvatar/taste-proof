/** Circle uses only the account owner's own dining moments. Posts remain private; image and audience controls are preview-only. */
import { Camera, ChevronRight, ImagePlus, MapPin, Plus, Send, Trash2, UtensilsCrossed, X } from "lucide-react";
import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { EmptyNotice } from "@/components/Placard";

type SocialPlace = { id: string; name: string; cuisine: string; address: string };
type SocialExperience = { id: string; place: string; dish: string; photoUrl?: string; photoName?: string; savedAt: string };
type LocalCirclePost = { id: string; experienceId: string; caption: string; createdAt: string };
type Props = {
  places: SocialPlace[]; experiences: SocialExperience[]; savedPlaceIds: string[]; draftPlaceId: string; draftNote: string;
  composerExperienceId?: string; onComposerHandled?: () => void; onDraftPlaceChange: (placeId: string) => void;
  onDraftNoteChange: (note: string) => void; onOpenPlace: (placeId: string) => void; onOpenPlaces: () => void; onCapture: () => void;
};
const POST_STORAGE_KEY = "tasteproof-prototype-circle-posts";

function ComposerModal({ experiences, initialExperienceId, onClose, onPost }: { experiences: SocialExperience[]; initialExperienceId: string; onClose: () => void; onPost: (input: { experienceId: string; caption: string }) => void }) {
  const [experienceId, setExperienceId] = useState(initialExperienceId);
  const [caption, setCaption] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewName, setPreviewName] = useState("");
  const [audiencePreview, setAudiencePreview] = useState("Private");
  function chooseImage(event: ChangeEvent<HTMLInputElement>) { const file = event.currentTarget.files?.[0]; if (!file) return; setPreviewName(file.name); setPreviewUrl(URL.createObjectURL(file)); }
  return <div className="overlay" role="presentation" onMouseDown={onClose}>
    <section className="sheet" role="dialog" aria-modal="true" aria-labelledby="composer-title" onMouseDown={(event) => event.stopPropagation()}>
      <div className="sheet-top"><h2 id="composer-title">Share to Circle</h2><button className="btn btn-icon" type="button" onClick={onClose} aria-label="Close composer"><X size={20} /></button></div>
      <div className="field">
        <span className="field-label" id="moment-label">Which visit?</span>
        <div className="choice-list" role="radiogroup" aria-labelledby="moment-label">{experiences.map((experience) => <button key={experience.id} className={experienceId === experience.id ? "is-selected" : ""} type="button" role="radio" aria-checked={experienceId === experience.id} onClick={() => setExperienceId(experience.id)}>
          {experience.photoUrl ? <img src={experience.photoUrl} alt="" /> : <span className="choice-icon"><UtensilsCrossed size={18} /></span>}
          <span><b>{experience.place}</b><small>{experience.dish || "A favorite bite"} · {experience.savedAt}</small></span>
        </button>)}</div>
      </div>
      <label className="field"><span className="field-label">Say a little something</span><textarea value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="The bite, the mood, the reason you’d go back…" maxLength={220} /><small className="field-count">{caption.length}/220</small></label>
      <div className="field">
        <span className="field-label">Photo</span>
        {previewUrl ? <div className="photo-preview"><img src={previewUrl} alt="Selected food photo preview" /><div><b>{previewName}</b><button className="link-btn" type="button" onClick={() => { setPreviewUrl(""); setPreviewName(""); }}>Remove</button></div></div>
          : <label className="btn btn-line file-btn"><ImagePlus size={18} /> Add a photo<input type="file" accept="image/*" onChange={chooseImage} /></label>}
        <small className="field-help">Preview only. The photo isn’t uploaded or attached to this post.</small>
      </div>
      <label className="field"><span className="field-label">Who sees it</span><select value={audiencePreview} onChange={(event) => setAudiencePreview(event.target.value)}><option>Private</option><option>Friends</option><option>Public</option></select><small className="field-help">{audiencePreview === "Private" ? "Only you." : `${audiencePreview} is a preview. In this prototype every post stays private.`}</small></label>
      <button className="btn btn-ink btn-wide" type="button" onClick={() => onPost({ experienceId, caption })} disabled={!experienceId}>Post to my Circle <Send size={17} /></button>
    </section>
  </div>;
}

export function SocialHome({ places, experiences, savedPlaceIds, draftPlaceId, draftNote, composerExperienceId, onComposerHandled, onDraftPlaceChange, onDraftNoteChange, onOpenPlace, onOpenPlaces, onCapture }: Props) {
  const draftPlace = places.find((place) => place.id === draftPlaceId);
  const [posts, setPosts] = useState<LocalCirclePost[]>([]);
  const [composerOpen, setComposerOpen] = useState(false);
  const [initialExperienceId, setInitialExperienceId] = useState("");
  useEffect(() => { try { const stored = window.localStorage.getItem(POST_STORAGE_KEY); if (stored) setPosts(JSON.parse(stored) as LocalCirclePost[]); } catch { /* storage unavailable */ } }, []);
  const postedMoments = useMemo(() => posts.map((post) => ({ post, experience: experiences.find((experience) => experience.id === post.experienceId) })).filter((item): item is { post: LocalCirclePost; experience: SocialExperience } => Boolean(item.experience)), [experiences, posts]);
  function persist(next: LocalCirclePost[]) { setPosts(next); try { window.localStorage.setItem(POST_STORAGE_KEY, JSON.stringify(next)); } catch { /* storage unavailable */ } }
  function openComposer(preferredExperienceId?: string) { if (!experiences.length) { onCapture(); return; } setInitialExperienceId(preferredExperienceId ?? experiences[0].id); setComposerOpen(true); }
  useEffect(() => { if (composerExperienceId) { openComposer(composerExperienceId); onComposerHandled?.(); } }, [composerExperienceId, onComposerHandled]);
  function publishPost(input: { experienceId: string; caption: string }) { persist([{ id: crypto.randomUUID(), experienceId: input.experienceId, caption: input.caption.trim(), createdAt: new Date().toISOString() }, ...posts.filter((post) => post.experienceId !== input.experienceId)]); setComposerOpen(false); }

  return <section className="page page-split" aria-labelledby="circle-title">
    <div className="page-main">
      <header className="page-head">
        <div><h1 id="circle-title">Circle</h1><p>The meals worth talking about, from your own reports.</p></div>
        <button className="btn btn-ink" type="button" onClick={() => openComposer()}><Plus size={18} /> Share a visit</button>
      </header>
      {postedMoments.length ? <div className="post-list">{postedMoments.map(({ post, experience }) => <article className="post" key={post.id}>
        {experience.photoUrl ? <img className="post-photo" src={experience.photoUrl} alt={`Your visit to ${experience.place}`} /> : <div className="post-photo is-empty"><UtensilsCrossed size={26} aria-hidden /></div>}
        <div className="post-body">
          <p className="post-meta"><span className="avatar is-small">JJ</span> You · only you · {experience.savedAt}</p>
          <h3>{experience.place}</h3>
          <p className="post-dish">{experience.dish || "A favorite bite"}</p>
          {post.caption ? <blockquote>{post.caption}</blockquote> : null}
          <button className="link-btn" type="button" onClick={() => persist(posts.filter((item) => item.id !== post.id))}><Trash2 size={14} /> Remove from Circle</button>
        </div>
      </article>)}</div>
        : <EmptyNotice band="Nothing shared" title={experiences.length ? "Nothing shared yet" : "Your Circle starts with a report"} action={<button className="btn btn-ink" type="button" onClick={() => openComposer()}>{experiences.length ? "Share a visit" : "Post your first report"}</button>}>{experiences.length ? "Pick one of your visits and say what made it worth going back." : "Post a report from any place on the map, then share the good ones here."}</EmptyNotice>}
    </div>
    <aside className="page-side">
      <section className="panel">
        <h2>Dinner idea</h2>
        <p className="panel-intro">Park a place and a plan for when the group chat wakes up.</p>
        <label className="field"><span className="field-label">Place</span><select value={draftPlaceId} onChange={(event) => onDraftPlaceChange(event.target.value)}><option value="">Choose a place</option>{places.map((place) => <option key={place.id} value={place.id}>{place.name}</option>)}</select></label>
        {draftPlace && <button className="row-link" type="button" onClick={() => onOpenPlace(draftPlace.id)}><MapPin size={17} /><span><b>{draftPlace.name}</b><small>{draftPlace.address}</small></span><ChevronRight size={17} /></button>}
        <label className="field"><span className="field-label">Occasion or dish</span><input value={draftNote} onChange={(event) => onDraftNoteChange(event.target.value)} placeholder="Birthday, the cacio e pepe, Thursday…" maxLength={100} /></label>
        <p className="field-help">Saved just for you. Add your people when you’re ready to plan.</p>
      </section>
      <section className="panel">
        <button className="row-link" type="button" onClick={onOpenPlaces}><Camera size={17} /><span><b>Find somewhere to report</b><small>{places.length} places across both example areas · {savedPlaceIds.length} saved</small></span><ChevronRight size={17} /></button>
      </section>
    </aside>
    {composerOpen ? <ComposerModal experiences={experiences} initialExperienceId={initialExperienceId} onClose={() => setComposerOpen(false)} onPost={publishPost} /> : null}
  </section>;
}
