"use client";

import { CastShadow, MistBank, SkyWash, useLight } from "../SceneLight";
import { Birds, Cloud, Far, L, LG, RG, Sun, Water, seeded, type SceneProps } from "./kit";

/* ------------------------------------------------------------------ */
/* 2. Belfast: dusk over the shipyard, Samson & Goliath, Cave Hill     */
/* ------------------------------------------------------------------ */
export function Belfast({ g }: SceneProps) {
  const light = useLight();
  const night = light?.phase === "night";
  // the city behind the river: two rows of roofs, drawn once from a fixed seed
  const rnd = seeded("belfast-roofs");
  const back: string[] = [];
  const front: { x: number; w: number; h: number; roof: number; c: number }[] = [];
  for (let x = -4; x < 330; ) {
    const w = 7 + rnd() * 9;
    const h = 8 + rnd() * 14;
    back.push(`M${x} 112V${104 - h}h${w * 0.3}l${w * 0.2} -${2 + rnd() * 3}l${w * 0.2} ${2 + rnd() * 3}h${w * 0.3}V112Z`);
    x += w - 1;
  }
  for (let x = -2; x < 326; ) {
    const w = 8 + rnd() * 10;
    front.push({ x, w, h: 6 + rnd() * 9, roof: rnd(), c: Math.floor(rnd() * 4) });
    x += w + 0.4;
  }
  const brick = ["#7A4A44", "#6B4A4E", "#83584A", "#5E4652"];
  // lit windows: steady, a few flicker (opacity only)
  const wins: [number, number][] = [];
  for (const b of front) for (let wx = b.x + 1.6; wx < b.x + b.w - 2; wx += 3.2) for (let wy = 112 - b.h + 2.5; wy < 109; wy += 3.6) if (rnd() < 0.42) wins.push([wx, wy]);
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#2F4C66"], ["0.45", "#8C7C8E"], ["0.75", "#E2A47C"], ["1", "#F6C98F"]]} />
      <LG id={g("hill")} stops={[["0", "#6A6579"], ["1", "#8D8090"]]} />
      <LG id={g("hill2")} stops={[["0", "#7E7488"], ["1", "#A08E98"]]} />
      <LG id={g("glass")} stops={[["0", "#F3F4F6"], ["0.5", "#B9C2CE"], ["1", "#7E8A9C"]]} x2="1" y2="1" />
      <LG id={g("glassD")} stops={[["0", "#A7B1C0"], ["1", "#5E6A7E"]]} x2="1" y2="1" />
      <LG id={g("crane")} stops={[["0", "#FAD457"], ["1", "#D9A21C"]]} x2="1" y2="0" />
      <LG id={g("copper")} stops={[["0", "#9ED3BE"], ["1", "#4E9582"]]} x2="1" y2="1" />
      <LG id={g("stone")} stops={[["0", "#EFE3CC"], ["1", "#C9B79A"]]} />
      <LG id={g("quay")} stops={[["0", "#8E8476"], ["1", "#5B5248"]]} />
      <RG id={g("lamp")} stops={[["0", "#FFE7B0", 0.75], ["0.3", "#FFD08A", 0.3], ["1", "#FFD08A", 0]]} />
      <LG id={g("fish")} stops={[["0", "#BFE3F2"], ["0.55", "#5FA6CF"], ["1", "#2C5F8C"]]} />
      <pattern id={g("shards")} width="6" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
        <path d="M0 0l3 2.5L0 5Z" fill="#FFFFFF" opacity="0.34" />
        <path d="M3 2.5l3-2.5v5Z" fill="#3E4A5E" opacity="0.18" />
      </pattern>
      <pattern id={g("mosaic")} width="2.4" height="2" patternUnits="userSpaceOnUse">
        <path d="M0 0h1.1v0.9H0ZM1.2 1h1.1v0.9H1.2Z" fill="#FFFFFF" opacity="0.4" />
        <path d="M1.2 0h1.1v0.9H1.2Z" fill="#1F4A73" opacity="0.35" />
      </pattern>
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={176} cy={64} r={11} core="#FFE2A6" glow="#FFC27A" />
        <Cloud x={96} y={24} s={1.1} tint="#F1C6A8" shade="#C99A8E" delay={-5} />
        <Cloud x={232} y={34} s={0.8} tint="#E9B79C" shade="#B98B85" delay={-11} />
        <Cloud x={290} y={18} s={0.6} tint="#EDBFA2" shade="#BF908A" delay={-2} />
      </L>
      <L d={1} >
        <g transform="translate(0 -10)">
        <Far>
          {/* Black Mountain and Divis to the west, Cave Hill with Napoleon's Nose to the north */}
          <path d="M-10 96C30 84 70 80 110 84 150 88 180 84 200 86V114H-10Z" fill={`url(#${g("hill2")})`} />
          <path d="M150 92C176 86 196 80 214 76L226 68C230 62 236 58 240 58L246 59 243 65C252 68 266 74 284 80 300 85 312 86 330 86V114H150Z" fill={`url(#${g("hill")})`} />
          {/* fields and woods on the slopes */}
          <g fill="#5E5A6E" opacity="0.45">
            {[[176, 92], [190, 88], [204, 86], [262, 84], [276, 88], [292, 90], [40, 92], [62, 90], [84, 92]].map(([x, y], i) => (
              <ellipse key={i} cx={x} cy={y} rx={4 + (i % 3)} ry="1.6" />
            ))}
          </g>
          <path d="M160 98c30-6 60-8 90-6M20 98c30-6 60-6 96-2" stroke="#A495A2" strokeWidth="0.6" fill="none" opacity="0.6" />
          {/* the far city */}
          <path d={back.join("")} fill="#8A7C90" opacity="0.85" />
        </Far>
              </g>
      </L>
      <MistBank y={86} h={12} delay={-4} opacity={0.55} />
      <L
        d={2}
        over={<g transform="translate(0 -10)">{
          <g>
            {wins.map(([x, y], i) => (
              <rect key={i} className={i % 5 ? undefined : "sc-flicker"} style={{ animationDelay: `${-i * 0.37}s` }} x={x} y={y} width="1.3" height="1.7" fill="#FFD9A0" opacity={night ? 1 : 0.75} />
            ))}
            {/* the light at the top of the Spire of Hope */}
            <circle className="sc-twinkle" cx="122" cy="61" r="1.1" fill="#FFF3D6" />
          </g>
        }</g>}
      >
        <g transform="translate(0 -10)">
        {/* terraces of red brick, with their chimneys */}
        {front.map((b, i) => (
          <g key={i}>
            <path d={b.roof < 0.5 ? `M${b.x} 112V${112 - b.h}h${b.w}V112Z` : `M${b.x} 112V${112 - b.h}l${b.w / 2} -3.4l${b.w / 2} 3.4V112Z`} fill={brick[b.c]} />
            <rect x={b.x + b.w * 0.7} y={112 - b.h - (b.roof < 0.5 ? 2.6 : 4.4)} width="1.6" height="2.8" fill="#4A3436" />
            <path d={`M${b.x} ${112 - b.h + 0.4}h${b.w}`} stroke="#3F2E33" strokeWidth="0.5" opacity="0.5" />
          </g>
        ))}
        {/* Obel Tower, glass, by the river */}
        <path d="M44 112V60l9-3v55Z" fill={`url(#${g("glass")})`} />
        <path d="M53 57l4 2v53h-4Z" fill={`url(#${g("glassD")})`} />
        <path d="M44 64h9M44 70h9M44 76h9M44 82h9M44 88h9M44 94h9M44 100h9M44 106h9" stroke="#FFFFFF" strokeWidth="0.35" opacity="0.6" />
        {/* City Hall: Portland stone, a copper dome and four corner towers */}
        <g>
          <rect x="70" y="98" width="38" height="14" fill={`url(#${g("stone")})`} />
          <path d="M70 98h38" stroke="#B9A684" strokeWidth="0.8" />
          {[73, 77, 81, 97, 101, 105].map((x) => (
            <rect key={x} x={x} y="101" width="1.4" height="5" fill="#8E7D64" opacity="0.7" />
          ))}
          <path d="M84 112v-9l5-3 5 3v9Z" fill="#E6D8BC" />
          {[85.5, 88, 90.5, 93].map((x) => (
            <rect key={x} x={x - 0.4} y="104" width="0.8" height="8" fill="#B9A684" />
          ))}
          {[71, 104].map((x) => (
            <g key={x}>
              <rect x={x} y="92" width="3.6" height="6" fill="#E6D8BC" />
              <path d={`M${x - 0.3} 92a2.1 2.4 0 0 1 4.2 0Z`} fill={`url(#${g("copper")})`} />
            </g>
          ))}
          <rect x="83.5" y="90" width="11" height="8" fill="#E6D8BC" />
          {[85, 87.5, 90, 92.5].map((x) => (
            <rect key={x} x={x} y="91.5" width="1" height="4.5" fill="#9C8B70" />
          ))}
          <path d="M82.5 90a6.5 9 0 0 1 13 0Z" fill={`url(#${g("copper")})`} />
          <path d="M86 89c0-4 1.4-7 3-8.2" stroke="#D6F0E4" strokeWidth="0.6" fill="none" opacity="0.7" />
          <rect x="88.2" y="78" width="1.6" height="3" fill="#E6D8BC" />
          <path d="M87.8 78a1.2 1.4 0 0 1 2.4 0Z" fill={`url(#${g("copper")})`} />
          <path d="M89 76.6v-2.6" stroke="#4E9582" strokeWidth="0.5" />
        </g>
        {/* St Anne's Cathedral and its steel Spire of Hope */}
        <path d="M112 112v-10l5-4 5 4v10Z" fill="#B7AA98" />
        <path d="M121.4 62l0.6 40h-1.4Z" fill="#E7EBF0" />
        {/* the Albert Clock, leaning a little, as it always has */}
        <g transform="rotate(2.5 138 112)">
          <rect x="135.5" y="84" width="5" height="28" fill="#D8C7A6" />
          <rect x="134.5" y="108" width="7" height="4" fill="#BDAA88" />
          <circle cx="138" cy="88" r="1.8" fill="#FFF6E2" stroke="#6E5C46" strokeWidth="0.4" />
          <path d="M138 86.8v1.2l0.8 0.5" stroke="#3A3028" strokeWidth="0.3" fill="none" />
          <path d="M135 84l3-8 3 8Z" fill="#6E5C46" />
          <path d="M138 76v-2.4" stroke="#6E5C46" strokeWidth="0.5" />
        </g>
        {/* Titanic Belfast: four hull-shaped prows clad in silver shards, as tall as the ship */}
        <g>
          <path d="M146 112l6-28 16 6-3 22Z" fill={`url(#${g("glassD")})`} />
          <path d="M156 112l9-36 17 7-4 29Z" fill={`url(#${g("glass")})`} />
          <path d="M170 112l11-34 17 10-6 24Z" fill={`url(#${g("glass")})`} />
          <path d="M184 112l12-28 14 12-8 16Z" fill={`url(#${g("glassD")})`} />
          <path d="M146 112l6-28 16 6-3 22ZM156 112l9-36 17 7-4 29ZM170 112l11-34 17 10-6 24ZM184 112l12-28 14 12-8 16Z" fill={`url(#${g("shards")})`} />
          <path d="M152 84l16 6M165 76l17 7M181 78l17 10M196 84l14 12" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.8" />
          <path d="M164 112v-6h22v6Z" fill="#4A4E60" opacity="0.6" />
        </g>
        <CastShadow x={178} y={112} w={50} h={10} soft={0.5} />
              </g>
      </L>
      <L
        d={3}
        over={<g transform="translate(0 -10)">{[
          { x: 214, top: 44, span: 38, i: 0 },
          { x: 262, top: 30, span: 44, i: 1 },
        ].map(({ x, top, span, i }) => (
          <g key={x} className="sc-swing" style={{ animationDelay: `${-i * 1.7}s` }}>
            <path d={`M${x + span * 0.84} ${top + 6}v${18 - i * 4}`} stroke="#2A2925" strokeWidth="0.6" />
            <path d={`M${x + span * 0.84 - 1.2} ${top + 24 - i * 4}h2.4l-0.6 2.2h-1.2Z`} fill="#2A2925" />
          </g>
        ))}</g>}
      >
        <g transform="translate(0 -10)">
        {/* Samson and Goliath, the Harland & Wolff gantry cranes (Goliath the shorter, on the left) */}
        <RG id={g("craneglow")} stops={[["0", "#FFD45E", 0.3], ["1", "#FFD45E", 0]]} />
        <ellipse cx="250" cy="70" rx="64" ry="44" fill={`url(#${g("craneglow")})`} />
        {[
          { x: 214, top: 44, span: 38 },
          { x: 262, top: 30, span: 44 },
        ].map(({ x, top, span }) => (
          <g key={x}>
            {/* legs: box columns, wider at the foot */}
            <path d={`M${x} 112l2.4-${112 - top - 6}h4.2l1.6 ${112 - top - 6}Z`} fill={`url(#${g("crane")})`} />
            <path d={`M${x + span - 8} 112l1.6-${112 - top - 6}h4.2l2.4 ${112 - top - 6}Z`} fill={`url(#${g("crane")})`} />
            <path d={`M${x + 4.5} ${top + 10}V112M${x + span - 3.5} ${top + 10}V112`} stroke="#B58612" strokeWidth="0.6" />
            {/* the ladder up one leg */}
            <path d={`M${x + 6.2} ${top + 12}V110`} stroke="#8F6A10" strokeWidth="0.4" strokeDasharray="0.6 1.2" />
            {/* the girder across the top, with its big lettering */}
            <rect x={x - 3} y={top} width={span + 6} height="9" fill="#F7CB3C" />
            <rect x={x - 3} y={top + 7} width={span + 6} height="2" fill="#C4921B" />
            <path d={`M${x - 3} ${top + 0.6}h${span + 6}`} stroke="#FFE9A0" strokeWidth="0.6" />
            <text x={x + span * 0.4} y={top + 6.6} textAnchor="middle" fontSize="6.4" fontFamily="system-ui, sans-serif" fontWeight="900" fill="#1E1C1A">
              H&amp;W
            </text>
            {/* the crab that runs along it, and the driver's cab */}
            <rect x={x + span * 0.84 - 3} y={top + 2} width="6" height="4.6" fill="#E8B42A" stroke="#8F6A10" strokeWidth="0.3" />
            <rect x={x + 6} y={top + 9} width="5" height="4" fill="#E8B42A" />
            <rect x={x + 7} y={top + 10} width="3" height="1.8" fill="#FFD9A0" opacity="0.9" />
            <circle className="sc-flicker" cx={x - 3} cy={top - 0.8} r="0.9" fill="#FF6B5B" />
            <circle className="sc-flicker" style={{ animationDelay: "-1.3s" }} cx={x + span + 3} cy={top - 0.8} r="0.9" fill="#FF6B5B" />
          </g>
        ))}
        {/* the dock edge */}
        <rect x="140" y="111" width="180" height="4" fill="#3A3C4E" />
        <CastShadow x={240} y={113} w={16} h={14} soft={0.5} />
              </g>
      </L>
      <L d={4}>
        <Water g={g} y={104} top="#4B6A82" bottom="#253B4F" glint="#FFD9A0" lines={[[100, 122, 26], [120, 132, 18], [210, 124, 14], [226, 136, 10], [268, 126, 16], [276, 140, 12], [300, 132, 10]]} path={30} />
        {/* the city mirrored in the Lagan, broken by the ripples */}
        <g opacity="0.24" transform="translate(0 -10)">
          <path className="sc-shimmer" d="M216 115h7l-1 28h-5ZM248 115h7l-1 26h-5ZM264 115h7l-1 32h-5ZM300 115h7l-1 30h-5Z" fill="#F5C93A" />
          <path className="sc-shimmer" style={{ animationDelay: "-1.6s" }} d="M156 115l4 16 16-4-1-12ZM172 115l6 14 12-6-2-8Z" fill="#C9D1DC" />
        </g>
        {/* a tug heading downriver, mast light on */}
        <g transform="translate(222 124)">
          <g className="sc-bob">
            <path d="M0 6h30l-4 6H4Z" fill="#1E2A36" />
            <path d="M1 6h28" stroke="#C0392B" strokeWidth="0.8" />
            <rect x="7" y="0" width="12" height="6" fill="#E9E2D3" />
            <rect x="9" y="1.6" width="2.4" height="2" fill="#FFD9A0" />
            <rect x="13" y="1.6" width="2.4" height="2" fill="#FFD9A0" />
            <rect x="20" y="1" width="3" height="5" fill="#1E2A36" />
            <path d="M21.5 1V-6" stroke="#1E2A36" strokeWidth="0.8" />
            <circle className="sc-flicker" cx="21.5" cy="-6.4" r="1.1" fill="#FF8C6B" />
          </g>
        </g>
        {/* the near quay: stone wall, railing, lamps, and the Big Fish in its blue mosaic */}
        <path d="M-10 160V128C20 126 60 126 96 127 110 127.5 124 129 132 131L138 160Z" fill={`url(#${g("quay")})`} />
        <path d="M-10 128C20 126 60 126 96 127 110 127.5 124 129 132 131" stroke="#B5A994" strokeWidth="1.4" fill="none" />
        <g stroke="#4A4238" strokeWidth="0.4" opacity="0.6">
          {[134, 140, 146, 152].map((y) => (
            <path key={y} d={`M-10 ${y}H${128 + (y - 131) * 0.25}`} />
          ))}
          {[0, 14, 28, 42, 56, 70, 84, 98, 112].map((x, i) => (
            <path key={x} d={`M${x + (i % 2) * 7} 131v3M${x} 134v6M${x + 7} 140v6`} />
          ))}
        </g>
        {/* railing */}
        <path d="M-10 121.5C20 120 60 120 96 121 110 121.5 122 123 130 125" stroke="#2C2A2E" strokeWidth="0.7" fill="none" />
        {[4, 18, 32, 46, 104, 118].map((x) => (
          <path key={x} d={`M${x} ${126.5 + (x > 90 ? (x - 90) * 0.08 : 0)}v-5`} stroke="#2C2A2E" strokeWidth="0.8" />
        ))}
        {/* the Big Fish (the Salmon of Knowledge) on Donegall Quay */}
        <g transform="translate(70 118)">
          <rect x="-1" y="6" width="6" height="4" fill="#6E6658" />
          <path d="M-12 1C-6-5 8-6 16-2L22-6 21 2 22 9 16 5C8 9-6 8-12 1Z" fill={`url(#${g("fish")})`} />
          <path d="M-12 1C-6-5 8-6 16-2L22-6 21 2 22 9 16 5C8 9-6 8-12 1Z" fill={`url(#${g("mosaic")})`} />
          <circle cx="-7.5" cy="-0.4" r="1.1" fill="#16324E" />
          <circle cx="-7.8" cy="-0.7" r="0.35" fill="#FFFFFF" />
          <path d="M-4-3c2 2 2 6 0 8" stroke="#2C5F8C" strokeWidth="0.5" fill="none" />
          <path d="M2-4c4-1 9-1 12 1" stroke="#E6F4FA" strokeWidth="0.6" fill="none" opacity="0.8" />
        </g>
        <CastShadow x={72} y={128} w={20} h={10} soft={0.7} />
        {/* Victorian lamps */}
        {[26, 112].map((x, i) => (
          <g key={x}>
            <path d={`M${x} ${127.5 + i}V104`} stroke="#22252E" strokeWidth="1.1" />
            <path d={`M${x - 2.4} 104h4.8l-0.8-4h-3.2Z`} fill="#22252E" />
            <rect x={x - 1.4} y="100.4" width="2.8" height="3.2" fill="#FFE3A8" />
            <CastShadow x={x} y={127.5 + i} w={2} h={24} soft={0.6} />
          </g>
        ))}
      </L>
      <L d={5}
        over={[26, 112].map((x, i) => (
          <circle key={x} className="sc-glow" style={{ animationDelay: `${-i * 2}s` }} cx={x} cy="102" r="9" fill={`url(#${g("lamp")})`} opacity={night ? 1 : 0.6} />
        ))}
      >
        <Birds y={50} delay={-2} color="#3A3448" />
        {/* a gull resting on the railing */}
        <g transform="translate(46 117.4)">
          <path d="M0 3c1-2 4-3 7-2l3-1-1 2c-1 2-5 3-9 1Z" fill="#F4F1EA" />
          <path d="M3 1.4c1-1 3-1.2 4.6-0.6" stroke="#8E949C" strokeWidth="0.9" fill="none" />
          <circle cx="8.6" cy="0.4" r="0.3" fill="#1E1C1A" />
          <path d="M9.6 0.6l1.2 0.3" stroke="#E2A33A" strokeWidth="0.5" />
        </g>
      </L>
    </g>
  );
}
