/** Tasteproof social dining home: personal moments and private plans lead discovery. */
import { Bookmark, Camera, CalendarDays, ChevronRight, CircleUserRound, MapPin, Plus, Sparkles, UsersRound } from "lucide-react";

type SocialPlace = { id: string; name: string; cuisine: string; address: string };
type SocialExperience = { id: string; place: string; dish: string; photoUrl?: string; photoName?: string; savedAt: string };

type Props = {
  places: SocialPlace[];
  experiences: SocialExperience[];
  savedPlaceIds: string[];
  draftPlaceId: string;
  draftNote: string;
  onDraftPlaceChange: (placeId: string) => void;
  onDraftNoteChange: (note: string) => void;
  onOpenPlace: (placeId: string) => void;
  onOpenPlaces: () => void;
  onOpenProfile: () => void;
  onCapture: () => void;
};

export function SocialHome({ places, experiences, savedPlaceIds, draftPlaceId, draftNote, onDraftPlaceChange, onDraftNoteChange, onOpenPlace, onOpenPlaces, onOpenProfile, onCapture }: Props) {
  const latest = experiences[0];
  const draftPlace = places.find((place) => place.id === draftPlaceId);
  return <section className="social-home" aria-label="Your social dining home"><div className="social-home-top"><button className="social-identity" type="button" onClick={onOpenProfile}><span className="social-avatar">JJ</span><span><small>Your dinner circle</small><b>JJ’s Taste Aura</b><em>{experiences.length} documented moment{experiences.length === 1 ? "" : "s"}</em></span><ChevronRight size={18} /></button><button className="social-top-action" type="button" onClick={onCapture}><Plus size={17} /> Share</button></div><div className="social-home-grid"><article className="moment-hero"><div className="moment-hero-copy"><p><Sparkles size={15} /> Your latest food moment</p><h1>{latest ? `${latest.place}, your way.` : "Make your next dinner part of the story."}</h1><span>{latest ? `${latest.dish || "A documented meal"} · ${latest.savedAt}` : "Share a verified food moment after the table, then let your taste speak for itself."}</span><button type="button" onClick={onCapture}>{latest ? "Share another moment" : "Share a food moment"} <Camera size={17} /></button></div><div className={`moment-media ${latest?.photoUrl ? "has-photo" : ""}`}>{latest?.photoUrl ? <img src={latest.photoUrl} alt={`Your food moment at ${latest.place}`} /> : <div><Camera size={31} /><b>No food moment yet</b><span>Real photos stay yours until you choose an audience.</span></div>}</div></article><article className="dinner-draft-card"><div className="dinner-draft-heading"><span><CalendarDays size={17} /></span><div><small>Private dinner draft</small><h2>Who would you take?</h2></div></div><p>Choose a sourced place now. Friends become inviteable only after an authorized connection service exists.</p><label><span>Pick a place</span><select value={draftPlaceId} onChange={(event) => onDraftPlaceChange(event.target.value)}><option value="">Choose a dinner spot</option>{places.map((place) => <option key={place.id} value={place.id}>{place.name}</option>)}</select></label>{draftPlace && <button className="draft-place" type="button" onClick={() => onOpenPlace(draftPlace.id)}><MapPin size={15} /><span><b>{draftPlace.name}</b><small>{draftPlace.cuisine} · {draftPlace.address}</small></span><ChevronRight size={16} /></button>}<label><span>Make it yours</span><input value={draftNote} onChange={(event) => onDraftNoteChange(event.target.value)} placeholder="Date idea, occasion, or dish to share" maxLength={100} /></label><div className="dinner-draft-boundary"><UsersRound size={16} /><span><b>Your trusted circle is empty in this preview.</b> No friends, attendees, or acceptances are generated.</span></div></article></div><section className="social-utility-row"><button type="button" onClick={onOpenPlaces}><span><MapPin size={19} /></span><div><b>Find the next table</b><small>{places.length} sourced Mission places to explore</small></div><ChevronRight size={17} /></button><button type="button" onClick={onOpenProfile}><span><Sparkles size={19} /></span><div><b>Build your Taste Aura</b><small>Your expertise is earned from your own visits</small></div><ChevronRight size={17} /></button><button type="button" onClick={onOpenPlaces}><span><Bookmark size={19} /></span><div><b>Plan dinner later</b><small>{savedPlaceIds.length} private saved place{savedPlaceIds.length === 1 ? "" : "s"}</small></div><ChevronRight size={17} /></button></section></section>;
}
