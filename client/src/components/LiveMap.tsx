import { Heart, History } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { AreaId, areaOf, busyNames, busyness, driversOf, Friend, Notice, Pattern, Place, statusWords, vibeLevel, vibeOf, waitLabel } from "@/lib/live";
import { DriverBadges, FriendStack, Sticker, WaitText } from "@/components/Placard";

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

/** The Mission as a sticker map: each place is a glossy sticker whose colour, face and size read its night. */
/** Alpharetta, drawn loosely: the GA-400 highway, a few parkways, Main St, a park and cul-de-sac neighborhoods. Not to scale. */
const suburbRoads: { d: string; kind: "highway" | "major" | "local" }[] = [
  { d: "M 670 -400 C 660 200, 690 500, 660 1200", kind: "highway" },
  { d: "M -400 510 C 100 490, 420 530, 1200 470", kind: "major" },
  { d: "M 285 -400 C 300 200, 270 520, 300 1200", kind: "major" },
  { d: "M 300 260 C 420 360, 470 520, 560 1200", kind: "major" },
  { d: "M 285 120 C 500 110, 800 130, 1200 100", kind: "major" },
  { d: "M -400 650 C 0 640, 300 660, 700 640", kind: "major" },
  { d: "M -300 330 C 0 320, 150 350, 285 340", kind: "local" },
  { d: "M 285 410 C 360 405, 420 420, 470 430", kind: "local" },
  { d: "M 60 -200 C 70 100, 40 400, 80 1100", kind: "local" },
  { d: "M 500 120 C 520 250, 560 300, 660 300", kind: "local" },
  { d: "M 300 580 C 380 600, 420 590, 500 600", kind: "local" },
  { d: "M -200 120 C 40 140, 180 110, 285 120", kind: "local" },
];
const culDeSacs: [number, number][] = [[140, 430], [170, 560], [420, 230], [430, 620], [560, 380], [120, 760], [760, 260], [780, 620], [-60, 470], [520, 760]];

/** The Mission as a sticker map: each place is a glossy sticker whose colour, face and size read its night. */
export function LiveMap({ places, notices, selectedId, onSelect, issueKey, showSample, pickIds, dimmedIds, friends = {}, patterns = {}, area = "mission", insetTop, insetBottom, children }: {
  places: Place[]; notices: Record<string, Notice | null>; selectedId: string;
  onSelect: (id: string) => void; issueKey: string; showSample: boolean; pickIds: string[]; dimmedIds?: string[];
  friends?: Record<string, Friend[]>; patterns?: Record<string, Pattern | null>; area?: AreaId; insetTop?: number; insetBottom?: number; children?: React.ReactNode;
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
  // Leave room for the floating chips at the top and the peek card at the bottom.
  const wide = typeof window !== "undefined" && window.innerWidth >= 960;
  const top = insetTop ?? 112, bottom = insetBottom ?? (wide ? 48 : 150);
  const side = box.w < 600 ? 64 : 120;
  const s = Math.min((box.w - side) / W, (box.h - top - bottom) / H);
  const ox = (box.w - W * s) / 2, oy = top + (box.h - top - bottom - H * s) / 2;
  const at = (x: number, y: number) => ({ left: ox + x * s, top: oy + y * s });
  const viewBox = `${-ox / s} ${-oy / s} ${box.w / s} ${box.h / s}`;

  const suburb = area !== "mission";
  return <div ref={ref} className={`live-map ${suburb ? "is-suburb" : ""}`} role="group" aria-label={areaOf(area).mapLabel}>
    {suburb ? <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      <rect x={-2000} y={-2000} width={5000} height={5000} className="map-land" />
      <path d="M 60 150 C 110 130, 230 140, 250 200 C 265 250, 200 290, 120 285 C 70 280, 40 210, 60 150 z" className="map-park" />
      <path d="M 720 560 C 780 540, 900 560, 900 640 C 890 700, 780 720, 740 680 C 710 640, 700 590, 720 560 z" className="map-park" />
      {[[100, 190], [150, 170], [205, 215], [130, 245], [770, 600], [830, 640]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={10} className="map-tree" />)}
      {culDeSacs.map(([x, y]) => <g key={`${x}-${y}`} className="map-cul"><path d={`M ${x - 70} ${y} C ${x - 40} ${y - 6}, ${x - 20} ${y + 4}, ${x} ${y}`} /><circle cx={x} cy={y} r={13} /></g>)}
      {suburbRoads.map((road) => <path key={road.d} d={road.d} className={`map-road is-${road.kind}`} />)}
    </svg> : <svg viewBox={viewBox} aria-hidden="true" focusable="false">
      <rect x={-2000} y={-2000} width={5000} height={5000} className="map-ground" />
      {avenues.slice(0, -1).flatMap((a, i) => streets.slice(0, -1).map((st, j) => {
        const next = avenues[i + 1], below = streets[j + 1];
        const gapX = (a.major ? 9 : 6) + (next.major ? 9 : 6) - 6, gapY = (st.major ? 9 : 6) + (below.major ? 9 : 6) - 6;
        const isPark = a.name === "Church" && (st.name === "18th" || st.name === "19th");
        return <rect key={`${a.name}-${st.name}`} x={a.x + gapX / 2 + 3} y={st.y + gapY / 2 + 3} width={next.x - a.x - gapX - 6} height={below.y - st.y - gapY - 6} rx={9} className={isPark ? "map-park" : "map-block"} />;
      }))}
      {[[-20, 230], [10, 262], [32, 228], [-8, 300], [30, 318], [8, 338]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={9} className="map-tree" />)}
      {[40, 680].map((y) => <g key={y} className="map-bart"><circle cx={390} cy={y} r={11} /><text x={390} y={y + 4} textAnchor="middle">B</text></g>)}
    </svg>}
    {suburb ? <>
      <span className="map-label map-park-label" style={at(150, 300)}>Wills Park</span>
      <span className="map-label is-street" style={at(215, 478)}>Old Milton Pkwy</span>
      <span className="map-label is-street" style={at(760, 90)}>Windward Pkwy</span>
      <span className="map-label is-avenue is-highway" style={at(700, 300)}>GA-400</span>
      <span className="map-label is-avenue" style={at(296, 30)}>Main St</span>
      <span className="you-dot" style={at(330, 470)}><span className="sr-only">Your simulated location, near Main St and Old Milton Pkwy</span></span>
    </> : <>
    <span className="map-label map-park-label" style={at(5, 365)}>Dolores Park</span>
    {streets.filter((st) => labelledStreets.has(st.name)).map((st) => <span key={st.name} className="map-label is-street" style={at(W + 30, st.y)}>{st.name} St</span>)}
    {avenues.filter((a) => labelledAvenues.has(a.name)).map((a) => <span key={a.name} className={`map-label is-avenue ${a.name === "Mission" ? "" : "is-minor"}`} style={at(a.x, 120)}>{a.name}</span>)}
    <span className="map-label is-bart" style={at(404, 52)}>16th St BART</span>
    <span className="you-dot" style={at(280, 440)}><span className="sr-only">Your simulated location, Valencia and 21st</span></span>
    </>}
    {places.map((place, index) => {
      const notice = notices[place.id];
      const pattern = notice ? null : patterns[place.id] ?? null;
      const vibe = notice ? vibeOf(notice) : pattern ? pattern.vibe : "none";
      const size = busyness(notice);
      const picked = pickIds.includes(place.id);
      return <button key={`${place.id}-${issueKey}`} type="button"
        className={`map-pin ${pattern ? "is-history" : ""} ${vibe === "hot" || picked ? "is-named" : ""} hang-${place.map.hang} level-${vibeLevel(vibe)} vibe-${vibe} size-${size} ${place.id === selectedId ? "is-selected" : ""} ${dimmedIds?.includes(place.id) ? "is-dimmed" : ""}`}
        style={{ ...at(place.map.x, place.map.y), animationDelay: `${index * 40}ms` }}
        onClick={() => onSelect(place.id)} aria-pressed={place.id === selectedId}
        aria-label={`${place.name}: ${notice ? statusWords(notice) : pattern ? `${pattern.words}, recent history, not live` : "No reports"}${notice ? `, ${busyNames[size].toLowerCase()}, wait ${waitLabel(notice)}${driversOf(notice).length ? `, ${driversOf(notice).slice(0, 2).map((driver) => driver.label.toLowerCase()).join(", ")}` : ""}` : ""}${picked ? ", your pick" : ""}${friends[place.id]?.length ? `, ${friends[place.id].length} friend${friends[place.id].length > 1 ? "s" : ""} here (sample)` : ""}`}>
        <span className="map-pin-dot" aria-hidden />
        <span className="map-pin-card" aria-hidden>
          <span className="map-pin-badge"><Sticker vibe={vibe} size={size} className="map-pin-sticker" />{pattern ? <span className="drivers is-bare"><span className="driver is-history"><History size={11} strokeWidth={2.6} /></span></span> : <DriverBadges notice={notice} bare />}</span>
          <span className="map-pin-text"><span className="map-pin-name">{place.short}</span>{notice ? <span className="map-pin-wait"><WaitText notice={notice} compact /></span> : pattern ? <span className="map-pin-wait is-history">{pattern.words}</span> : <span className="map-pin-wait is-unknown">Wait ?</span>}</span>
          {picked && <span className="map-pin-pick"><Heart size={10} strokeWidth={2.5} fill="currentColor" /></span>}
          {(friends[place.id]?.length ?? 0) > 0 && <span className="map-pin-friends"><FriendStack friends={friends[place.id]} max={2} /></span>}
        </span>
      </button>;
    })}
    {showSample && <span className="map-sample-stamp">Sample conditions</span>}
    {children}
  </div>;
}
