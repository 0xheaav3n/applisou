"use client";

import { CastShadow, MistBank, SkyWash } from "../SceneLight";
import { Birds, Cloud, Far, L, LG, Sheep, StoneWall, Sun, Water, seeded, type SceneProps } from "./kit";

/**
 * A headland of the Cliffs of Moher, seen from the side: the turf along its top, then a sheer face
 * whose seaward edge is ragged, crossed by the uneven ledges of shale and sandstone.
 */
function Headland({ g, id, top, edge, base, turf, ledges }: { g: (k: string) => string; id: string; top: [number, number][]; edge: [number, number]; base: number; turf: string; ledges: number }) {
  const rnd = seeded(id);
  const [ex, ey] = top[top.length - 1];
  // the ragged seaward edge, from the last point of the top down to the sea
  const steps = 9;
  let edgeD = "";
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = ex + (edge[0] - ex) * t + (i < steps ? (rnd() - 0.3) * 4 : 0);
    const y = ey + (edge[1] - ey) * t;
    edgeD += ` ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  const face = `M${top.map(([x, y]) => `${x} ${y}`).join(" ")}${edgeD} V${base} H-10Z`;
  const turfD = `M${top.map(([x, y]) => `${x} ${y}`).join(" ")} ${ex + 1} ${ey + 3} ${top.slice(0, -1).reverse().map(([x, y]) => `${x} ${y + 3}`).join(" ")}Z`;
  // ledges: wavy, broken lines
  let d = "";
  const h = edge[1] - ey;
  for (let i = 1; i < ledges; i++) {
    const y0 = ey + (h * i) / ledges + 2;
    let x = -10;
    d += `M${x} ${y0.toFixed(1)}`;
    while (x < edge[0]) {
      x += 6 + rnd() * 8;
      d += `L${x.toFixed(1)} ${(y0 + (rnd() - 0.5) * 1.4).toFixed(1)}`;
    }
  }
  let cracks = "";
  for (let i = 0; i < 10; i++) {
    const x = rnd() * edge[0];
    const y = ey + 6 + rnd() * h * 0.7;
    cracks += `M${x.toFixed(1)} ${y.toFixed(1)}l${(rnd() - 0.5) * 2} ${4 + rnd() * 8}`;
  }
  return (
    <g>
      <clipPath id={g(`${id}-c`)}>
        <path d={face} />
      </clipPath>
      <path d={face} fill={`url(#${g(id)})`} />
      <g clipPath={`url(#${g(`${id}-c`)})`} fill="none">
        <path d={d} stroke="#2E2824" strokeWidth="0.6" opacity="0.45" />
        <path d={d} stroke="#EBDCC4" strokeWidth="0.35" opacity="0.3" transform="translate(0 -0.9)" />
        <path d={cracks} stroke="#2E2824" strokeWidth="0.5" opacity="0.35" />
        {/* the sea-facing side catches less light */}
        <path d={`M${ex - 10} ${ey}L${edge[0] + 6} ${base}H${edge[0] - 14}Z`} fill="#241F1C" opacity="0.22" />
      </g>
      <path d={turfD} fill={turf} />
      <path d={`M${top.map(([x, y]) => `${x} ${y}`).join(" ")}`} stroke="#B8D69C" strokeWidth="0.7" fill="none" opacity="0.8" />
    </g>
  );
}

/**
 * The west of Ireland: the Cliffs of Moher, headland after headland down to the Atlantic, O'Brien's
 * Tower on the cliff top and the sea stack at their foot; the Aran Islands low on the horizon; Doolin
 * below, whitewashed cottages with bright doors, a lane between dry-stone walls, sheep in the fields.
 */
export function Ireland({ g }: SceneProps) {
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#93BDD6"], ["0.55", "#D7E5E6"], ["1", "#F5E1C0"]]} />
      <LG id={g("h1")} stops={[["0", "#7E7166"], ["1", "#4E453E"]]} x2="1" y2="0" />
      <LG id={g("h2")} stops={[["0", "#97887A"], ["1", "#6C5F55"]]} x2="1" y2="0" />
      <LG id={g("h3")} stops={[["0", "#B2A79B"], ["1", "#928678"]]} x2="1" y2="0" />
      <LG id={g("field")} stops={[["0", "#7DB062"], ["1", "#4E8040"]]} />
      <LG id={g("thatch")} stops={[["0", "#C8A361"], ["1", "#A07E45"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={184} cy={60} r={11} core="#FFF1CE" glow="#FFDA92" />
        <Cloud x={70} y={20} s={1} delay={-4} />
        <Cloud x={230} y={26} s={0.8} delay={-10} />
        <Cloud x={300} y={14} s={0.6} delay={-1} />
      </L>
      <L d={1} under={<Water g={g} y={78} top="#8FB5C6" bottom="#3F7891" path={40} lines={[[200, 86, 22], [240, 94, 18], [160, 100, 26], [272, 104, 20], [214, 112, 28], [130, 116, 22]]} />}>
        <Far>
          {/* the three Aran Islands, low and long on the horizon */}
          <path d="M196 78c6-3 18-4 30-3 6 0 10 1 12 3Z" fill="#9FB1B6" />
          <path d="M248 78c8-4 24-5 40-3 4 1 6 2 8 3Z" fill="#9AACB2" />
          <path d="M304 78c6-2 14-3 20-2v2Z" fill="#A4B5BA" />
          <path d="M226 75.4v-1.6h1.6v1.6" fill="#93A6AC" />
          {/* the farthest headlands, almost the colour of the sky */}
          <path d="M-10 66 110 62 150 63 162 66 168 72 172 78H-10Z" fill="#ACA9A2" />
          <path d="M-10 66 110 62 150 63 162 66" stroke="#B9C4A8" strokeWidth="1.4" fill="none" />
          <path d="M120 70h40M100 74h66" stroke="#8E8982" strokeWidth="0.5" />
        </Far>
      </L>
      <MistBank y={70} h={12} delay={-6} opacity={0.7} />
      <L d={2} over={<path className="sc-foam" d="M84 92q6-2 10 0M112 104q6-2 10 0" stroke="#F6F9F8" strokeWidth="1.2" fill="none" strokeLinecap="round" />}>
        <Headland g={g} id="h3" top={[[-10, 54], [70, 50], [104, 51], [118, 54]]} edge={[136, 96]} base={96} ledges={8} turf="#8FAE76" />
        {/* O'Brien's Tower: a round stone tower with its crenellations, and the flag-stone wall */}
        <g transform="translate(94 51) scale(0.8) translate(-31 -39)">
          <rect x="26" y="22" width="10" height="17" fill="#C3B8A6" />
          <rect x="33" y="22" width="3" height="17" fill="#8F8574" />
          <path d="M25 22h12v-3h-1.6v1.4h-1.6v-1.4h-1.6v1.4h-1.6v-1.4h-1.6v1.4h-1.6v-1.4h-1.6Z" fill="#B3A894" />
          <rect x="29.6" y="27" width="2" height="3.4" rx="1" fill="#3E3B38" />
          <rect x="37" y="31" width="7" height="7.6" fill="#B8AE9C" />
          <path d="M36 31h9" stroke="#8F8574" strokeWidth="0.8" />
        </g>
        <path d="M110 96c8-1 18-1 34 1" stroke="#EAF2F2" strokeWidth="1.2" opacity="0.8" fill="none" />
      </L>
      <L
        d={3}
        over={
          <>
            <path className="sc-foam" d="M100 120q8-3 14 0M140 124q6-2 10 1M118 128q5-2 9 0" stroke="#FFFFFF" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <Birds y={70} delay={-7} s={0.6} color="#F4F1EA" />
          </>
        }
      >
        {/* the nearest headland: tall dark face, its ledges, and the turf with O'Brien's Tower */}
        <Headland g={g} id="h1" top={[[-10, 42], [30, 37], [58, 38], [74, 42]]} edge={[100, 124]} base={124} ledges={13} turf="#79A35E" />
        <path d="M-10 43.4 30 38.6 58 39.6 72 43" stroke="#C9C2B4" strokeWidth="1.1" strokeDasharray="1.4 0.6" fill="none" />
        {/* Branaunmore, the sea stack, and the surf around it */}
        <g>
          <path d="M118 120l2-24 4-2 4 1 3 25Z" fill={`url(#${g("h2")})`} />
          <path d="M119 96c3-2 8-2 12 0" stroke="#86A86E" strokeWidth="1.6" fill="none" />
          <path d="M120 102h10M119.6 108h11M119.2 114h12" stroke="#3B3530" strokeWidth="0.5" opacity="0.5" />
          <path d="M114 120c4-2 18-2 22 0" stroke="#F6F9F8" strokeWidth="1.4" fill="none" />
        </g>
        <path d="M60 124c20-2 40-2 44 0" stroke="#F6F9F8" strokeWidth="1.6" opacity="0.8" fill="none" />
      </L>
      <L d={4} over={<circle className="sc-smoke" cx="252" cy="102" r="1.8" fill="#EEE9E0" />}>
        {/* Doolin's green slope down to the sea, criss-crossed by dry-stone walls */}
        <path d="M120 160C140 140 170 122 206 112 240 104 280 100 330 100V160Z" fill={`url(#${g("field")})`} />
        <path d="M-10 130C30 128 70 130 110 136 130 140 140 150 146 160H-10Z" fill="#5E8E4A" />
        <path d="M-10 130C30 128 70 130 110 136 130 140 140 150 146 160" stroke="#8FBA72" strokeWidth="1" fill="none" />
        <StoneWall d="M206 112C214 126 220 140 224 160" />
        <StoneWall d="M150 140C190 132 240 128 330 126" />
        <StoneWall d="M262 103C266 114 270 122 272 128" />
        <StoneWall d="M-10 142C30 140 70 142 112 146" />
        <StoneWall d="M60 141C62 148 64 154 64 160" />
        {/* the lane down to the village */}
        <path d="M330 116C290 116 252 120 230 128 206 138 190 150 184 160" stroke="#CDBE9C" strokeWidth="4" fill="none" opacity="0.85" />
        {/* the cottages: whitewashed walls, thatch or slate, bright doors */}
        {[
          { x: 232, y: 110, w: 24, roof: "thatch", door: "#C8352E" },
          { x: 262, y: 106, w: 20, roof: "slate", door: "#2F6DB0" },
          { x: 288, y: 108, w: 26, roof: "thatch", door: "#E2B23A" },
          { x: 196, y: 124, w: 18, roof: "slate", door: "#2E8A5E" },
        ].map((c, i) => (
          <g key={i}>
            <path d={`M${c.x - 1.6} ${c.y}l${c.w * 0.18} -${c.w * 0.32}h${c.w * 0.64 + 3.2}l${c.w * 0.18} ${c.w * 0.32}Z`} fill={c.roof === "thatch" ? `url(#${g("thatch")})` : "#4F5A66"} />
            {c.roof === "thatch" && <path d={`M${c.x} ${c.y - 0.6}h${c.w}`} stroke="#8A6A38" strokeWidth="0.8" />}
            <rect x={c.x} y={c.y} width={c.w} height="10" fill="#F7F3EA" />
            <rect x={c.x + c.w * 0.44} y={c.y + 3.6} width="3" height="6.4" fill={c.door} />
            <rect x={c.x + c.w * 0.16} y={c.y + 3} width="3" height="3" fill="#4B5866" />
            <rect x={c.x + c.w * 0.72} y={c.y + 3} width="3" height="3" fill="#4B5866" />
            <rect x={c.x + c.w - 4} y={c.y - c.w * 0.32 - 3} width="2.6" height="4" fill="#E6DED0" />
            <CastShadow x={c.x + c.w / 2} y={c.y + 10} w={c.w} h={12} />
          </g>
        ))}
        <Sheep x={176} y={146} />
        <Sheep x={188} y={150} s={0.9} flip />
        <Sheep x={248} y={138} s={0.8} />
        <Sheep x={300} y={134} s={0.8} flip />
        <Sheep x={30} y={152} />
        <Sheep x={86} y={148} s={0.9} flip />
      </L>
      <L d={5}>
        {/* sea pinks (thrift) on the cliff-top turf */}
        {[[8, 158], [20, 154], [36, 158], [100, 156], [112, 152], [300, 154], [312, 150], [280, 158]].map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y + 4}v-4`} stroke="#4E7E40" strokeWidth="0.8" />
            <circle cx={x} cy={y - 0.6} r="1.8" fill={i % 2 ? "#F2A7C3" : "#E880A8"} />
          </g>
        ))}
        <Birds y={34} delay={-2} />
      </L>
    </g>
  );
}
