"use client";

import { useLight, CastShadow, MistBank, SkyWash } from "../SceneLight";
import { Birds, Cloud, Far, L, LG, RG, Sun, Tree, Water, Windows, type SceneProps } from "./kit";

const PAINT = ["#E0614B", "#F2C14E", "#6FB3C9", "#F08DA6", "#8CC084", "#F4A259", "#B58BD6", "#5E9FD6", "#F2D7A0", "#E27D60", "#7DC4B0", "#F6E7A6"];

/**
 * Cork harbour from the water: Cobh climbing its hill, St Colman's Cathedral and its tall spire at the
 * top, the steep row of painted houses known as the Deck of Cards below it, the waterfront terraces and
 * the promenade, Spike Island across the harbour, and boats at anchor.
 */
export function Cork({ g }: SceneProps) {
  const lit = useLight();
  const evening = lit && lit.phase !== "day";
  // the Deck of Cards: narrow houses stepping down the hill
  const deck = Array.from({ length: 11 }, (_, i) => ({ x: 124 + i * 7.4, y: 50 + i * 2.7 }));
  // the waterfront terraces
  const front = Array.from({ length: 24 }, (_, i) => ({ x: -38 + i * 11, h: 15 + ((i * 7) % 4) }));
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#9CC6DC"], ["0.6", "#DEE9E7"], ["1", "#F7E1BE"]]} />
      <LG id={g("hill")} stops={[["0", "#7FAD70"], ["1", "#5E8E52"]]} />
      <LG id={g("stone")} stops={[["0", "#A9AFB6"], ["1", "#7E858F"]]} x2="1" y2="0" />
      <RG id={g("lamp")} stops={[["0", "#FFE2A8", 0.85], ["0.4", "#FFD58A", 0.3], ["1", "#FFD58A", 0]]} />
      <LG id={g("spire")} stops={[["0", "#9BA2AB"], ["1", "#6E7580"]]} x2="1" y2="0" />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={178} cy={58} r={11} core="#FFF0C8" glow="#FFD98A" />
        <Cloud x={250} y={20} s={0.9} delay={-3} />
        <Cloud x={50} y={16} s={0.7} delay={-8} />
        <Cloud x={300} y={40} s={0.55} delay={-12} />
      </L>
      <L d={1} under={<Water g={g} y={98} top="#7FAFC2" bottom="#2F6A80" path={44} lines={[[214, 106, 22], [250, 114, 18], [190, 120, 26], [276, 128, 20], [230, 138, 28], [150, 132, 22]]} />}>
        <Far>
          {/* hills across the harbour, and Spike Island with its fort */}
          <path d="M190 90C220 84 260 82 290 86 304 84 318 84 330 86V98H190Z" fill="#A8BDB0" />
          <path d="M232 98c8-5 34-6 50-3l4 3Z" fill="#94AD9E" />
          <path d="M246 93h26l2 2h-30Z" fill="#B9B7A8" />
          <path d="M200 90c2-1 4-1 6 0" stroke="#94AD9E" strokeWidth="2" />
        </Far>
      </L>
      <MistBank y={90} h={8} delay={-6} opacity={0.6} />
      <L
        d={2}
        over={
          evening && (
            <g fill="#FFD9A0" transform="translate(26 0)">
              {deck.filter((_, i) => i % 3 === 1).map((h, i) => (
                <rect key={i} className="sc-flicker" style={{ animationDelay: `${-i * 0.7}s` }} x={h.x + 2.6} y={h.y + 6} width="1.8" height="2.4" />
              ))}
              {front.filter((_, i) => i % 4 === 2).map((h, i) => (
                <rect key={`f${i}`} className="sc-flicker" style={{ animationDelay: `${-i * 0.5}s` }} x={h.x + 4} y={98 - h.h + 8} width="2" height="2.6" />
              ))}
            </g>
          )
        }
      >
        <g transform="translate(26 0)">
        {/* the hill of Cobh, from the cathedral down to the water */}
        <path d="M-40 72C-20 66 0 64 20 64 50 60 60 60 80 62 120 62 160 70 200 82 220 88 236 94 250 98H-10Z" fill={`url(#${g("hill")})`} />
        {/* trees and gardens behind the town */}
        {[[-26, 68, 6], [-12, 66, 5], [10, 66, 6], [26, 63, 5], [40, 62, 6], [130, 66, 5], [214, 86, 4]].map(([x, y, r], i) => (
          <Tree key={i} x={x} y={y + 4} r={r} />
        ))}
        {/* St Colman's Cathedral: long nave with buttresses and pinnacles, transept, west tower and spire */}
        <g>
          <path d="M66 50 72 42H116L122 50Z" fill="#5A626C" />
          <rect x="66" y="50" width="56" height="22" fill={`url(#${g("stone")})`} />
          {[70, 78, 86, 94, 102, 110, 118].map((x) => (
            <g key={x}>
              <path d={`M${x - 1} 72V48l1-4 1 4V72Z`} fill="#8E959E" />
              <rect x={x + 2} y="54" width="3" height="11" rx="1.5" fill="#4C5560" />
            </g>
          ))}
          {/* the transept with its rose window */}
          <path d="M92 40l8-8 8 8Z" fill="#5A626C" />
          <rect x="92" y="40" width="16" height="12" fill="#A3AAB2" />
          <circle cx="100" cy="45" r="3.6" fill="#4C5560" />
          <circle cx="100" cy="45" r="1.6" fill="#B9A7D6" opacity="0.8" />
          {/* the west tower and the spire */}
          <rect x="54" y="32" width="14" height="40" fill={`url(#${g("stone")})`} />
          <rect x="57.6" y="38" width="2.4" height="8" rx="1.2" fill="#4C5560" />
          <rect x="62.4" y="38" width="2.4" height="8" rx="1.2" fill="#4C5560" />
          <rect x="58.6" y="54" width="5" height="10" rx="2.5" fill="#4C5560" />
          {[54, 66].map((x) => (
            <path key={x} d={`M${x} 32h2l-1-5Z`} fill="#8E959E" />
          ))}
          <path d="M55 32 61 4 67 32Z" fill={`url(#${g("spire")})`} />
          <path d="M58 22h6M57 27h8M59 16h4" stroke="#5A626C" strokeWidth="0.5" />
          <path d="M61 4V1M60 2h2" stroke="#6E7580" strokeWidth="0.6" />
        </g>
        <CastShadow x={88} y={72} w={64} h={16} />
        {/* the Deck of Cards */}
        {deck.map((h, i) => (
          <g key={i}>
            <rect x={h.x} y={h.y} width="7.4" height="16" fill={PAINT[i % PAINT.length]} />
            <path d={`M${h.x} ${h.y}h7.4v1.4h-7.4Z`} fill="#404A55" />
            <rect x={h.x + 1.4} y={h.y + 4} width="1.6" height="2.2" fill="#3F4D5A" />
            <rect x={h.x + 4.4} y={h.y + 4} width="1.6" height="2.2" fill="#3F4D5A" />
            <rect x={h.x + 1.4} y={h.y + 9} width="1.6" height="2.2" fill="#3F4D5A" />
            <rect x={h.x + 4.4} y={h.y + 9.6} width="1.8" height="3.6" fill="#2E3A46" />
            <rect x={h.x + 5.2} y={h.y - 2} width="1.4" height="2" fill="#7E4232" />
          </g>
        ))}
        {/* houses on the slope between the cathedral and the front */}
        {[[20, 74], [32, 72], [44, 74], [128, 82], [140, 84], [8, 78], [-20, 80], [-8, 78]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x} y={y} width="10" height="9" fill={PAINT[(i + 5) % PAINT.length]} />
            <path d={`M${x - 0.6} ${y}l5.6-3.4 5.6 3.4Z`} fill="#4F5A66" />
            <rect x={x + 2} y={y + 3} width="2" height="2.4" fill="#3F4D5A" />
            <rect x={x + 6} y={y + 3} width="2" height="2.4" fill="#3F4D5A" />
          </g>
        ))}
        {/* the waterfront terraces, three storeys, all in different colours */}
        {front.map((h, i) => (
          <g key={i}>
            <rect x={h.x} y={98 - h.h} width="11" height={h.h} fill={PAINT[(i * 5) % PAINT.length]} />
            <rect x={h.x} y={98 - h.h} width="11" height="1.4" fill="#404A55" />
            <Windows x={h.x + 1.8} y={98 - h.h + 3} cols={3} rows={Math.floor(h.h / 5)} w={1.5} h={2.2} gx={2.9} gy={4.4} fill="#3F4D5A" />
          </g>
        ))}
        <rect x="-40" y="96" width="256" height="3" fill="#D9D1BE" />
        <path d="M-40 96h256" stroke="#8A8270" strokeWidth="0.5" />
        </g>
      </L>
      <L
        d={3}
        over={
          <>
            <path className="sc-foam" d="M180 116q6-2 12 0M262 112q5-2 10 0" stroke="#FFFFFF" strokeWidth="1" fill="none" strokeLinecap="round" />
            <g className="sc-bob">
              {/* a sailing boat at anchor */}
              <path d="M276 116h18l-3 4h-13Z" fill="#F7F3EA" />
              <path d="M285 115V94" stroke="#5A4A3A" strokeWidth="0.7" />
              <path d="M285.6 95l8 18h-8Z" fill="#FBF6EA" />
              <path d="M284.4 97l-6 16h6Z" fill="#E6D7BC" />
            </g>
            <g className="sc-bob" style={{ animationDelay: "-1.6s" }}>
              {/* a red harbour tender */}
              <path d="M196 118h26l-3 5h-21Z" fill="#B8342C" />
              <rect x="204" y="112" width="10" height="6" fill="#F7F3EA" />
              <rect x="206" y="113.6" width="2" height="2" fill="#3F4D5A" />
              <rect x="210" y="113.6" width="2" height="2" fill="#3F4D5A" />
              <rect x="208" y="108" width="2.4" height="4" fill="#2E3A46" />
            </g>
          </>
        }
      />
      <L d={4} over={evening && <circle className="sc-glow" cx="40" cy="117" r="9" fill={`url(#${g("lamp")})`} />}>
        {/* the promenade along the water: railing, a lamp, a bench, a bollard */}
        <path d="M-10 122H170C176 130 178 146 176 160H-10Z" fill="#C9BEA6" />
        <path d="M-10 122H170" stroke="#EDE6D6" strokeWidth="1.2" />
        <path d="M-10 128H171M-10 136H174M-10 146H176" stroke="#AFA38A" strokeWidth="0.5" />
        <path d="M-10 124h181" stroke="#8C8270" strokeWidth="1.4" opacity="0.5" />
        <path d="M0 160 12 124M40 160 46 124M80 160 82 124M120 160 118 124M160 160 154 124" stroke="#AFA38A" strokeWidth="0.4" />
        <g stroke="#2F3B45" strokeWidth="0.8">
          <path d="M-10 115h176M-10 118.6h176" />
          {Array.from({ length: 18 }, (_, i) => -6 + i * 10).map((x) => (
            <path key={x} d={`M${x} 122v-8`} />
          ))}
        </g>
        <g>
          <path d="M40 140V120" stroke="#2F3B45" strokeWidth="1.4" />
          <path d="M37 120h6l-1-3h-4Z" fill="#2F3B45" />
          <rect x="38.4" y="114" width="3.2" height="3.4" fill={evening ? "#FFD58A" : "#E6EEF0"} />
          <path d="M37.6 114h4.8l-2.4-2Z" fill="#2F3B45" />
        </g>
        <g fill="#6B4A32">
          <rect x="90" y="132" width="22" height="2" />
          <rect x="90" y="127" width="22" height="1.6" />
          <path d="M92 134v4M110 134v4" stroke="#2F3B45" strokeWidth="1" />
        </g>
        <CastShadow x={101} y={138} w={24} h={6} />
        {/* gulls on the railing */}
        {[[130, 113.4], [144, 113.6]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${i ? -1 : 1} 1)`}>
            <path d="M-2.6 0c0-2 1.4-3 3.4-3 1.2-1.2 2.6-1 3 0.4l-0.6 1.2c-1 1.4-3 2-5.8 1.4Z" fill="#FBFAF6" />
            <path d="M-2.6 0l-1.6-0.6 1.4-1Z" fill="#7E8790" />
            <path d="M3.6-2.4l1.2 0.4-1.2 0.4" fill="#E2B23A" />
          </g>
        ))}
        {/* a pot of flowers at the end of the promenade */}
        <g>
          <path d="M150 140h10l-1.6 6h-6.8Z" fill="#A65E43" />
          {[[151, 138, "#E0614B"], [155, 136, "#F2C14E"], [159, 138, "#F08DA6"], [153, 140, "#8CC084"], [157, 140, "#8CC084"]].map(([x, y, c], i) => (
            <circle key={i} cx={+x} cy={+y} r="2" fill={c as string} />
          ))}
        </g>
      </L>
      <L d={5}>
        <Birds y={34} delay={-2} />
        <Birds y={48} delay={-8} s={0.7} />
      </L>
    </g>
  );
}
