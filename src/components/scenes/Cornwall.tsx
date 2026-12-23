"use client";

import { CastShadow, MistBank, SkyWash, useLight } from "../SceneLight";
import { Birds, Cloud, Far, L, LG, Sun, Water, seeded, type SceneProps } from "./kit";

/** A small boat lying on the sand at low tide, heeled over a little. */
function Boat({ x, y, hull, band, s = 1, tilt = 0, mast }: { x: number; y: number; hull: string; band: string; s?: number; tilt?: number; mast?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <path d="M-9-3h18l-2.4 4.6c-0.4 0.8-1.2 1.4-2.2 1.4H-6.2c-1 0-1.8-0.6-2.2-1.4Z" fill={hull} />
      <path d="M-9-3h18l-0.6 1.2H-8.4Z" fill={band} />
      {mast && <path d="M0-3v-12" stroke="#4A3A2A" strokeWidth="0.6" />}
      {mast && <path d="M0-14.6l5 10.4H0Z" fill="#B7503A" opacity="0.9" />}
      <rect x="-3" y="-5.4" width="5" height="2.4" fill="#F2EEE4" />
    </g>
  );
}

/**
 * St Ives at low tide: boats sitting on the sand of the harbour, Smeaton's Pier and its little lighthouse,
 * the granite tower of St Ia's church, houses of granite and slate stacked up the hill, an old mine engine
 * house on the skyline, and Godrevy lighthouse on its island across the bay.
 */
export function Cornwall({ g }: SceneProps) {
  const lit = useLight();
  const evening = lit && lit.phase !== "day";
  const rnd = seeded("st-ives");
  // the houses up the hill: rows from the harbour front to the top
  const houses: { x: number; y: number; w: number; h: number; c: string }[] = [];
  const tones = ["#EDE6D8", "#D9D2C4", "#F4EFE4", "#C9C2B4", "#E4DCCB", "#BFC6C9"];
  for (let row = 0; row < 4; row++) {
    const y0 = 94 - row * 10;
    const x1 = 150 - row * 22;
    for (let x = -8 + row * 4; x < x1; x += 9 + rnd() * 4) houses.push({ x, y: y0 - rnd() * 2, w: 8 + rnd() * 3, h: 9 + rnd() * 3, c: tones[Math.floor(rnd() * tones.length)] });
  }
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#8FC0DA"], ["0.55", "#DAE8E8"], ["1", "#F6E2C0"]]} />
      <LG id={g("hill")} stops={[["0", "#8DB676"], ["1", "#6C9A5A"]]} />
      <LG id={g("sand")} stops={[["0", "#D8BE8C"], ["1", "#B39668"]]} />
      <LG id={g("granite")} stops={[["0", "#C6BFB2"], ["1", "#9D968A"]]} x2="1" y2="0" />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={180} cy={58} r={11} core="#FFF1CE" glow="#FFDA92" />
        <Cloud x={90} y={18} s={0.9} delay={-4} />
        <Cloud x={250} y={14} s={0.7} delay={-10} />
        <Cloud x={300} y={38} s={0.5} delay={-2} />
      </L>
      <L d={1} under={<Water g={g} y={80} top="#7FB9CB" bottom="#2E7A92" path={34} lines={[[180, 88, 22], [220, 94, 18], [250, 100, 24], [196, 102, 26], [290, 90, 16]]} />}>
        <Far>
          {/* Godrevy Island and its white octagonal lighthouse, across the bay */}
          <path d="M252 80c4-4 12-6 20-5 6 1 10 3 12 5Z" fill="#9AAAA2" />
          {/* the far shore of the bay towards Hayle, low dunes */}
          <path d="M200 80c20-4 40-5 52-4M284 80c12-3 30-4 46-3v3Z" fill="#B7C3B6" />
          {/* the hill above the town, with a mine engine house and its chimney */}
          <path d="M-10 62C20 54 50 52 80 56 110 60 130 66 150 80H-10Z" fill="#A9C39E" />
          <g fill="#97A69B">
            <rect x="30" y="44" width="10" height="12" />
            <path d="M29 44l6-4 6 4Z" />
            <rect x="41" y="32" width="3.4" height="24" />
            <rect x="40.6" y="31" width="4.2" height="1.6" />
            <rect x="33" y="47" width="3" height="5" rx="1.5" fill="#7E8D82" />
          </g>
        </Far>
      </L>
      <MistBank y={72} h={10} delay={-6} opacity={0.7} />
      <L d={1} over={<circle className="sc-twinkle" cx="268" cy="61.2" r="1.2" fill="#FFF3CC" />}>
        {/* Godrevy lighthouse: a white octagonal tower and its keepers' cottage */}
        <g>
          <rect x="266" y="62" width="4.4" height="15" fill="#F7F5EE" />
          <rect x="268.6" y="62" width="1.8" height="15" fill="#D9D6CC" />
          <rect x="265.4" y="60" width="5.6" height="2.4" fill="#3E4A52" />
          <path d="M265.6 60l2.6-2.2 2.6 2.2Z" fill="#3E4A52" />
          <rect x="270.4" y="72.6" width="7" height="4.4" fill="#ECE8DE" />
          <path d="M270 72.6l3.8-2 3.8 2Z" fill="#56616C" />
        </g>
      </L>
      <L
        d={2}
        over={
          evening && (
            <g fill="#FFD9A0">
              {houses.filter((_, i) => i % 5 === 2).map((h, i) => (
                <rect key={i} className="sc-flicker" style={{ animationDelay: `${-i * 0.6}s` }} x={h.x + 2} y={h.y - h.h + 4} width="1.8" height="2.4" />
              ))}
            </g>
          )
        }
      >
        <path d="M-10 66C20 60 50 60 80 64 110 68 140 76 160 96H-10Z" fill={`url(#${g("hill")})`} />
        {/* houses of the old town, from the top of the hill to the harbour */}
        {houses.map((h, i) => (
          <g key={i}>
            <rect x={h.x} y={h.y - h.h} width={h.w} height={h.h} fill={h.c} />
            <path d={`M${h.x - 0.6} ${h.y - h.h}l${h.w / 2 + 0.6} -3.4 ${h.w / 2 + 0.6} 3.4Z`} fill={i % 3 ? "#56616C" : "#4A545E"} />
            <rect x={h.x + 1.6} y={h.y - h.h + 3} width="1.8" height="2.4" fill="#4B5866" />
            <rect x={h.x + h.w - 3.4} y={h.y - h.h + 3} width="1.8" height="2.4" fill="#4B5866" />
            {i % 2 === 0 && <rect x={h.x + h.w / 2 - 0.9} y={h.y - 4} width="1.8" height="4" fill={["#2E6DB0", "#2E8A5E", "#C8352E", "#E2B23A"][i % 4]} />}
          </g>
        ))}
        {/* the parish church of St Ia: its tall granite tower with pinnacles, by the harbour */}
        <g>
          <rect x="104" y="78" width="26" height="16" fill={`url(#${g("granite")})`} />
          <path d="M102 78l4-4h22l4 4Z" fill="#5A646E" />
          {[108, 114, 120, 126].map((x) => (
            <rect key={x} x={x} y="82" width="2.2" height="6" rx="1.1" fill="#4B5866" />
          ))}
          <rect x="92" y="54" width="13" height="40" fill={`url(#${g("granite")})`} />
          <path d="M92 54h13v-2h-1.3v1h-1.6v-1h-1.6v1h-1.6v-1h-1.6v1h-1.6v-1h-1.6v1H92Z" fill="#A8A194" />
          {[92, 103.4].map((x) => (
            <path key={x} d={`M${x} 52h1.6l-0.8-4Z`} fill="#A8A194" />
          ))}
          <rect x="96.6" y="58" width="3.6" height="6" rx="1.8" fill="#4B5866" />
          <rect x="97.4" y="70" width="2.4" height="5" rx="1.2" fill="#4B5866" />
          <path d="M92 66h13M92 78h13" stroke="#8C8578" strokeWidth="0.6" />
        </g>
      </L>
      <L
        d={3}
        over={
          <>
            <path className="sc-foam" d="M150 104q8-3 16 0M196 106q6-2 12 0" stroke="#FFFFFF" strokeWidth="1.1" fill="none" strokeLinecap="round" />
            {evening && <circle className="sc-twinkle" cx="236" cy="88.4" r="1.4" fill="#FFE2A8" />}
          </>
        }
      >
        {/* the harbour beach at low tide */}
        <path d="M-10 96C30 94 80 96 120 98 150 100 180 104 214 110 230 113 236 116 240 120V160H-10Z" fill={`url(#${g("sand")})`} />
        <path d="M60 104c30-1 60 0 90 4M40 112c40-1 90 1 130 6" stroke="#A88E5E" strokeWidth="0.5" fill="none" />
        {/* the harbour front wall */}
        <path d="M-10 96C30 94 80 96 120 98 140 99 152 100 160 101" stroke="#A39C8E" strokeWidth="3" fill="none" />
        {/* Smeaton's Pier, curving into the bay, and its little lighthouse */}
        <path d="M160 100C180 98 204 96 226 94 232 93 238 92 240 92V97C232 98 210 100 190 104 176 106 166 106 160 106Z" fill={`url(#${g("granite")})`} />
        <path d="M160 100C180 98 204 96 226 94 232 93 238 92 240 92" stroke="#E6E0D3" strokeWidth="0.8" fill="none" />
        <path d="M170 104h4M184 102h4M198 100h4M212 98h4M226 96h4" stroke="#7E776B" strokeWidth="0.6" />
        <g>
          <rect x="233" y="84" width="6" height="9" fill="#F2EEE4" />
          <path d="M232 84a4 3.6 0 0 1 8 0Z" fill="#5A646E" />
          <rect x="235" y="86.6" width="2" height="2.4" fill={evening ? "#FFD58A" : "#7A8B96"} />
        </g>
        {/* boats lying on the sand */}
        <Boat x={60} y={112} hull="#2E6DB0" band="#F2EEE4" tilt={-6} mast />
        <Boat x={90} y={118} hull="#F2EEE4" band="#C8352E" tilt={5} s={1.1} />
        <Boat x={124} y={110} hull="#2E8A5E" band="#F2C14E" tilt={-4} s={0.9} mast />
        <Boat x={150} y={120} hull="#C8352E" band="#F2EEE4" tilt={7} />
        <Boat x={36} y={122} hull="#F2C14E" band="#2E6DB0" tilt={3} s={1.1} />
        {[[60, 114], [90, 120], [124, 112], [150, 122], [36, 124]].map(([x, y], i) => (
          <CastShadow key={i} x={x} y={y} w={20} h={4} />
        ))}
        {/* mooring ropes */}
        <path d="M68 112c10 4 14 10 18 16M132 110c6 6 10 12 10 18" stroke="#8C7A5A" strokeWidth="0.4" fill="none" />
      </L>
      <L d={4} over={<g className="sc-bob"><Boat x={262} y={124} hull="#F2EEE4" band="#2E6DB0" mast s={1.3} /></g>}>
        {/* the quay in front: granite blocks, lobster pots, a coil of rope, a gull */}
        <path d="M-10 132H200C206 140 208 150 208 160H-10Z" fill={`url(#${g("granite")})`} />
        <path d="M-10 132H200" stroke="#E6E0D3" strokeWidth="1.2" />
        <path d="M-10 138H203M-10 146H206M-10 154H208" stroke="#8C8578" strokeWidth="0.5" />
        <path d="M10 132v6M34 138v8M58 132v6M82 138v8M106 132v6M130 138v8M154 132v6M178 138v8M22 146v8M70 146v8M118 146v8M166 146v8" stroke="#8C8578" strokeWidth="0.5" />
        {[[120, 126], [132, 126], [126, 120]].map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x - 5} ${y + 6}v-4a5 4 0 0 1 10 0v4Z`} fill="#3E6A80" opacity="0.9" />
            <path d={`M${x - 5} ${y + 4}h10M${x - 2.5} ${y + 6}v-7M${x + 2.5} ${y + 6}v-7`} stroke="#2A4656" strokeWidth="0.5" />
            <rect x={x - 5.4} y={y + 5.4} width="10.8" height="1.2" fill="#7A5A3A" />
          </g>
        ))}
        <CastShadow x={126} y={132} w={22} h={6} />
        <g>
          <ellipse cx="160" cy="130.4" rx="6" ry="2.2" fill="#C9A66A" />
          <ellipse cx="160" cy="129.6" rx="3.6" ry="1.2" fill="#A3824E" />
        </g>
        <g transform="translate(40 131.6)">
          <path d="M-3 0c0-2.4 1.6-3.6 4-3.6 1.4-1.4 3-1.2 3.6 0.4l-0.8 1.4c-1.2 1.6-3.6 2.4-6.8 1.8Z" fill="#FBFAF6" />
          <path d="M-3 0l-2-0.8 1.6-1.2Z" fill="#7E8790" />
          <path d="M-1.4-2.6c1.6-0.6 3-0.6 4.4 0" stroke="#9AA3AC" strokeWidth="0.9" fill="none" />
          <path d="M4.4-2.8l1.6 0.4-1.6 0.6" fill="#E2B23A" />
          <path d="M-0.6 0v1.6M0.8 0v1.6" stroke="#E2A33A" strokeWidth="0.5" />
        </g>
        <CastShadow x={100} y={160} w={220} h={6} soft={0.5} />
      </L>
      <L d={5}>
        <Birds y={32} delay={-2} color="#F4F1EA" />
        <Birds y={46} delay={-7} s={0.7} />
      </L>
    </g>
  );
}
