import { TriangleAlert } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { Lens, lensLevel, lensValue, Notice, Place, serviceIsPoor } from "@/lib/live";

/** Pilot coordinates live in a 740 x 720 Mission grid; the drawn street grid extends past it to fill any frame. */
const W = 740, H = 720;
const avenues = [
  { name: "Sanchez", x: -160 }, { name: "Church", x: -50 }, { name: "Dolores", x: 60 }, { name: "Guerrero", x: 170 }, { name: "Valencia", x: 280, major: true }, { name: "Mission", x: 390, major: true },
  { name: "S. Van Ness", x: 500 }, { name: "Shotwell", x: 590 }, { name: "Folsom", x: 680 }, { name: "Harrison", x: 790 }, { name: "Treat", x: 880 }, { name: "Alabama", x: 970 }, { name: "Bryant", x: 1080 },
];
const streetNames = ["13th", "14th", "15th", "16th", "17th", "18th", "19th", "20th", "21st", "22nd", "23rd", "24th", "25th", "26th"];
const streets = streetNames.map((name, i) => ({ name, y: 40 + (i - 3) * 80, major: name === "16th" || name === "24th" }));
const labelledStreets = new Set(["16th", "18th", "22nd", "24th"]);
const labelledAvenues = new Set(["Guerrero", "Valencia", "Mission", "Folsom"]);

/** The Mission as a wall of posted notices: each pin is a tiny placard coloured by the active lens. */
export function LiveMap({ places, notices, lens, selectedId, onSelect, issueKey, showSample }: {
  places: Place[]; notices: Record<string, Notice | null>; lens: Lens; selectedId: string;
  onSelect: (id: string) => void; issueKey: string; showSample: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: W, h: H });
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const measure = () => setBox({ w: el.clientWidth || W, h: el.clientHeight || H });
    measure();
    const observer = new ResizeObserver(measure); observer.observe(el);
    return () => observer.disconnect();
  }, []);
  // Fit the whole pilot grid with an inset, and let the surrounding streets fill the rest of the frame.
  // The wider side inset keeps pins that hang left or right inside narrow (320px) frames.
  const s = Math.min((box.w - 96) / W, (box.h - 24) / H);
  const ox = (box.w - W * s) / 2, oy = (box.h - H * s) / 2;
  const at = (x: number, y: number) => ({ left: ox + x * s, top: oy + y * s });
  const viewBox = `${-ox / s} ${-oy / s} ${box.w / s} ${box.h / s}`;

  return <div ref={ref} className="live-map" role="group" aria-label="Map of nearby restaurants in the Mission">
    <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      <rect x={-2000} y={-2000} width={5000} height={5000} className="map-block" />
      <rect x={-50} y={200} width={110} height={160} className="map-park" />
      {streets.map((st) => <line key={st.name} x1={-2000} x2={3000} y1={st.y} y2={st.y} className={st.major ? "map-street is-major" : "map-street"} />)}
      {avenues.map((a) => <line key={a.name} y1={-2000} y2={3000} x1={a.x} x2={a.x} className={a.major ? "map-street is-major" : "map-street"} />)}
      {[40, 680].map((y) => <rect key={y} x={382} y={y - 8} width={16} height={16} rx={2} className="map-bart" />)}
    </svg>
    <span className="map-label map-park-label" style={at(-38, 290)}>Dolores Park</span>
    {streets.filter((st) => labelledStreets.has(st.name)).map((st) => <span key={st.name} className="map-label is-street" style={at(W + 30, st.y)}>{st.name} St</span>)}
    {avenues.filter((a) => labelledAvenues.has(a.name)).map((a) => <span key={a.name} className={`map-label is-avenue ${a.name === "Mission" ? "" : "is-minor"}`} style={at(a.x, H + 14)}>{a.name}</span>)}
    <span className="map-label is-bart" style={at(404, 52)}>16th St BART</span>
    <span className="you-dot" style={at(280, 440)}><span className="sr-only">Your simulated location, Valencia and 21st</span></span>
    {places.map((place, index) => {
      const notice = notices[place.id];
      const level = lensLevel(notice, lens);
      const poor = serviceIsPoor(notice);
      return <button key={`${place.id}-${issueKey}`} type="button"
        className={`map-pin hang-${place.map.hang} level-${level} ${place.id === selectedId ? "is-selected" : ""}`}
        style={{ ...at(place.map.x, place.map.y), animationDelay: `${index * 40}ms` }}
        onClick={() => onSelect(place.id)} aria-pressed={place.id === selectedId}
        aria-label={`${place.name}: ${notice ? `${lens} ${lensValue(notice, lens)}` : "no reports"}${poor ? ", service struggling" : ""}`}>
        <span className="map-pin-dot" aria-hidden />
        <span className="map-pin-card" aria-hidden>
          <span className="map-pin-name">{place.short}</span>
          <span className="map-pin-value">{lensValue(notice, lens)}</span>
          {poor && <span className="map-pin-flag"><TriangleAlert size={12} strokeWidth={2.5} /></span>}
        </span>
      </button>;
    })}
    {showSample && <span className="map-sample-stamp">Sample conditions</span>}
  </div>;
}
