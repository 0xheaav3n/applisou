"use client";

import { CastShadow, MistBank, SkyWash, useLight } from "../SceneLight";
import { Birds, Cloud, Far, L, LG, Sun, Water, type SceneProps } from "./kit";

const ORANGE = "#C0442E";

/** A Golden Gate tower: two legs tied by portal struts, stepping in at each level, with Art Deco recesses. */
function GateTower({ x }: { x: number }) {
  const levels = [
    { y: 22, w: 12 },
    { y: 40, w: 13 },
    { y: 58, w: 14 },
    { y: 76, w: 15 },
  ];
  return (
    <g>
      {/* the legs, slightly wider at each level going down */}
      <path d={`M${x - 6} 14h3.4l0.6 86h-4.6ZM${x + 2.6} 14h3.4l0.6 86h-4.6Z`} fill={ORANGE} />
      <path d={`M${x - 4} 14h1v86h-1ZM${x + 4.6} 14h1v86h-1Z`} fill="#8E2E20" opacity="0.6" />
      {levels.map((l) => (
        <g key={l.y}>
          <rect x={x - l.w / 2} y={l.y} width={l.w} height="4" fill={ORANGE} />
          <path d={`M${x - l.w / 2 + 2} ${l.y + 1}h${l.w - 4}v2h-${l.w - 4}Z`} fill="#8E2E20" opacity="0.5" />
        </g>
      ))}
      {/* the stepped top */}
      <path d={`M${x - 6.6} 14h13.2v-2h-1.4v-1.6h-10.4v1.6h-1.4Z`} fill={ORANGE} />
      <rect x={x - 5} y="16" width="10" height="3" fill="#8E2E20" opacity="0.5" />
      <circle cx={x - 4.4} cy="11" r="0.6" fill="#FF5A4A" />
      <circle cx={x + 4.4} cy="11" r="0.6" fill="#FF5A4A" />
      {/* the base in the water */}
      <path d={`M${x - 9} 100h18l1 3h-20Z`} fill="#9C958A" />
    </g>
  );
}

/** A brown pelican gliding, wings long and slightly bowed. */
function Pelican({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-10-1c4-2 7-2 9 0 2-2 5-2 9 0" stroke="#5A4A3E" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <ellipse cx="-1" cy="0" rx="3" ry="1.2" fill="#6E5A4A" />
      <path d="M2-0.6l5 1-5 0.8Z" fill="#C9A35A" />
      <circle cx="1.4" cy="-0.6" r="0.9" fill="#F2EAD8" />
    </g>
  );
}

/**
 * San Francisco from Baker Beach: the Golden Gate Bridge in International Orange, its Art Deco towers,
 * main cables and suspenders; the Marin Headlands behind, with the fog pouring over them; sailing boats on
 * the Golden Gate, brown pelicans gliding by; and a Monterey cypress, shaped by the wind, on the rocks.
 */
export function California({ g }: SceneProps) {
  const lit = useLight();
  const evening = lit && lit.phase !== "day";
  // main cable: tower top to tower top, sagging to the deck in the middle
  const T1 = 76;
  const T2 = 236;
  const top = 14;
  const deck = 90;
  const cableY = (x: number) => {
    if (x < T1) return top + ((T1 - x) / (T1 + 10)) ** 1.2 * (deck - 6 - top);
    if (x > T2) return top + ((x - T2) / (330 - T2)) ** 1.2 * (deck - 6 - top);
    const t = (x - (T1 + T2) / 2) / ((T2 - T1) / 2);
    return deck - 4 - (deck - 4 - top) * t * t;
  };
  const cable = Array.from({ length: 69 }, (_, i) => -10 + i * 5).map((x) => `${x} ${cableY(x).toFixed(1)}`);
  const hangers = Array.from({ length: 64 }, (_, i) => -8 + i * 5.4).filter((x) => Math.abs(x - T1) > 4 && Math.abs(x - T2) > 4);
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#8EC0E0"], ["0.55", "#E4E6DC"], ["1", "#F9D9AC"]]} />
      <LG id={g("marin")} stops={[["0", "#A6A886"], ["1", "#7E8A66"]]} />
      <LG id={g("rock")} stops={[["0", "#7E7468"], ["1", "#4E463E"]]} x2="1" y2="0.6" />
      <LG id={g("sand")} stops={[["0", "#E6D2A8"], ["1", "#CDB487"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={168} cy={58} r={11} core="#FFF0C8" glow="#FFD28A" />
        <Cloud x={50} y={16} s={0.8} delay={-4} />
        <Cloud x={290} y={20} s={0.7} delay={-10} />
      </L>
      <L d={1} under={<Water g={g} y={96} top="#7FAFC8" bottom="#2E6A88" path={44} lines={[[150, 104, 22], [190, 110, 28], [120, 116, 26], [230, 120, 22], [170, 126, 30]]} />}>
        <Far>
          {/* the Marin Headlands, dry gold and sage, rolling down to the strait */}
          <path d="M60 96C80 82 110 70 140 66 170 62 200 58 230 62 260 66 290 74 330 80V98H60Z" fill={`url(#${g("marin")})`} />
          <path d="M150 70c10 6 16 14 20 26M210 62c8 8 12 20 14 34M260 68c4 8 6 18 6 28" stroke="#8E9670" strokeWidth="0.8" fill="none" />
          {/* the Presidio on the city side, wooded, with the old fort at the foot of the bridge */}
          <path d="M-10 74C10 72 30 76 50 84 60 88 66 92 70 96H-10Z" fill="#8FA488" />
          <g fill="#7A9474">
            {[-4, 6, 16, 26, 36].map((x, i) => (
              <circle key={x} cx={x} cy={74 + i * 1.6} r="4" />
            ))}
          </g>
        </Far>
      </L>
      {/* the fog, pouring over the headlands */}
      <MistBank y={58} h={14} delay={-4} opacity={0.95} />
      <g className="sc-bank" style={{ animationDuration: "26s" }}>
        <path d="M176 70c6-6 16-8 26-6 8-6 22-7 32-2 10-6 26-6 36 0 10-4 24-3 32 2 8-2 18 0 28 4V78C318 80 304 86 294 94 284 86 270 80 256 80 244 86 232 92 222 96 214 86 204 78 188 76Z" fill="#F4F2EE" opacity="0.8" />
        <path d="M188 76c10 0 20 6 28 16M256 80c10 2 22 6 32 12" stroke="#F4F2EE" strokeWidth="5" strokeLinecap="round" opacity="0.4" fill="none" />
      </g>
      <L
        d={2}
        over={
          <>
            {evening && (
              <g fill="#FFE3A8">
                {Array.from({ length: 26 }, (_, i) => -6 + i * 13).map((x, i) => (
                  <circle key={x} className="sc-twinkle" style={{ animationDelay: `${-i * 0.3}s` }} cx={x} cy={deck - 1.2} r="0.6" />
                ))}
              </g>
            )}
          </>
        }
      >
        {/* the bridge: suspenders, main cables, the deck and its truss, the towers */}
        <g stroke={ORANGE} strokeWidth="0.35">
          {hangers.map((x) => (
            <path key={x} d={`M${x.toFixed(1)} ${cableY(x).toFixed(1)}V${deck}`} />
          ))}
        </g>
        <path d={`M${cable.join(" L")}`} stroke={ORANGE} strokeWidth="1.4" fill="none" />
        <path d={`M${cable.join(" L")}`} stroke="#E8735A" strokeWidth="0.4" fill="none" transform="translate(0 -0.5)" />
        <rect x="-10" y={deck} width="340" height="3" fill={ORANGE} />
        <path d={`M-10 ${deck + 3}h340`} stroke="#8E2E20" strokeWidth="1.2" />
        <path d={`M-10 ${deck + 1.5}h340`} stroke="#8E2E20" strokeWidth="0.6" strokeDasharray="1.4 1.4" />
        <GateTower x={T1} />
        <GateTower x={T2} />
        {/* the masonry approach on the city side, over Fort Point */}
        <path d="M-10 93h30v10h-30Z" fill="#B7AC9A" />
        <path d="M2 103v-6a4 4 0 0 1 8 0v6Z" fill="#7E7468" />
      </L>
      <L
        d={3}
        over={
          <>
            <g className="sc-bob">
              <path d="M196 118h14l-2 3h-10Z" fill="#F7F3EA" />
              <path d="M203 117V102" stroke="#4A3A2A" strokeWidth="0.5" />
              <path d="M203.4 103l6 13h-6Z" fill="#FBF6EA" />
              <path d="M202.6 105l-4.6 11h4.6Z" fill="#E6D7BC" />
            </g>
            <g className="sc-bob" style={{ animationDelay: "-2s" }}>
              <path d="M128 112h10l-1.6 2.4h-7Z" fill="#F7F3EA" />
              <path d="M133 111.4V100" stroke="#4A3A2A" strokeWidth="0.4" />
              <path d="M133.4 101l4.4 10h-4.4Z" fill="#E3B65A" />
            </g>
            <path className="sc-foam" d="M140 126q8-2 16 0M240 116q6-2 12 0" stroke="#FFFFFF" strokeWidth="1" fill="none" strokeLinecap="round" />
          </>
        }
      />
      <L d={4} over={<path className="sc-foam" d="M150 140q10-3 20 0M190 136q8-2 16 0" stroke="#FFFFFF" strokeWidth="1.4" fill="none" strokeLinecap="round" />}>
        {/* Baker Beach and the waves breaking on it */}
        <path d="M120 160C140 146 170 138 210 134 250 130 290 130 330 132V160Z" fill={`url(#${g("sand")})`} />
        <path d="M120 160C140 146 170 138 210 134 250 130 290 130 330 132" stroke="#F7F4EC" strokeWidth="2" fill="none" opacity="0.8" />
        <path d="M150 152c30-8 80-14 120-14" stroke="#C9AE7A" strokeWidth="0.5" fill="none" />
        {/* the rocks and the windswept Monterey cypress */}
        <path d="M-10 118C10 114 30 116 46 122 62 128 80 136 96 146 110 154 120 158 126 160H-10Z" fill={`url(#${g("rock")})`} />
        <path d="M0 126c10 0 20 2 30 6M10 136c14 0 30 4 44 10M40 124c6 4 10 8 14 14" stroke="#3A332C" strokeWidth="0.6" fill="none" opacity="0.6" />
        <path d="M-10 118C10 114 30 116 46 122" stroke="#A39888" strokeWidth="1.2" fill="none" />
        <g>
          <path d="M34 124C34 110 38 96 46 86M42 100C52 94 62 92 72 92M40 108C30 102 20 100 10 100" stroke="#4A3A2E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          {/* layered, flat-topped crowns, combed by the wind */}
          {[[44, 82, 22, 5], [66, 88, 20, 4.4], [16, 96, 18, 4.4], [36, 92, 16, 4], [56, 80, 14, 3.4], [82, 92, 12, 3]].map(([x, y, w, h], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={w / 2} ry={h} fill="#3E5A3A" />
              <ellipse cx={x - w * 0.12} cy={y - h * 0.4} rx={w * 0.36} ry={h * 0.5} fill="#5E7E54" />
            </g>
          ))}
          <CastShadow x={40} y={124} w={30} h={6} />
        </g>
        {/* ice plant along the rocks, and a few orange poppies */}
        {[[60, 132], [74, 138], [88, 146], [100, 152], [14, 140], [28, 146]].map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx="6" ry="2.4" fill="#6E8E4A" />
            <circle cx={x - 2} cy={y - 1} r="1.2" fill={i % 2 ? "#E05A9A" : "#F28A3A"} />
            <circle cx={x + 2} cy={y - 0.6} r="1" fill="#E05A9A" />
          </g>
        ))}
      </L>
      <L d={5}>
        <g className="sc-fly" style={{ animationDuration: "34s" }}>
          <Pelican x={40} y={50} />
          <Pelican x={56} y={46} s={0.9} />
          <Pelican x={72} y={52} s={0.85} />
        </g>
        <Birds y={30} delay={-5} s={0.7} />
      </L>
    </g>
  );
}
