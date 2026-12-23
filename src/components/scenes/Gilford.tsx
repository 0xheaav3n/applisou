"use client";

import { useContext } from "react";
import { Bloom, CastShadow, Glitter, Grade, MistBank, SkyWash, useLight } from "../SceneLight";
import { Birds, Cloud, DepthCtx, Far, L, LG, Pine, Sun, Tree, Windows, seeded, type SceneProps } from "./kit";

/** The Bann, from the bridge towards the viewer: it widens as it comes closer. */
const RIVER = "M150 99C140 104 128 108 112 114 92 121 70 130 52 142 38 151 30 156 26 160H118C122 150 130 140 140 130 152 118 160 108 170 99Z";

/**
 * Gilford, County Down: a village on the River Bann that grew around its linen mills. The old mill
 * with its tall brick chimney, the stone bridge over the Bann, terraces of mill houses climbing the hill,
 * a church spire, drumlins and hedgerows, the Mournes far away on a clear day; a whitewashed stable,
 * a paddock and a grazing pony in front. The stable is a generic one: no real yard is drawn here.
 */
export function Gilford({ g }: SceneProps) {
  const deep = useContext(DepthCtx);
  const lit = useLight();
  const rnd = seeded("gilford-hedges");
  const hedge: [number, number, number][] = [];
  for (let x = -6; x < 330; x += 5 + rnd() * 5) hedge.push([x, 80 + Math.sin(x / 40) * 3 + rnd() * 2, 2 + rnd() * 1.8]);
  const terrace = [140, 150, 160, 170, 180];
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#B3D3D2"], ["0.55", "#E6EAD6"], ["1", "#F7DDB3"]]} />
      <LG id={g("mourne")} stops={[["0", "#9FB4C4"], ["1", "#C2CFD2"]]} />
      <LG id={g("drum")} stops={[["0", "#9DC08C"], ["1", "#B9D2A4"]]} />
      <LG id={g("mid")} stops={[["0", "#86B57C"], ["1", "#6E9F62"]]} />
      <LG id={g("near")} stops={[["0", "#6E9F60"], ["1", "#4C7C45"]]} />
      <LG id={g("river")} stops={[["0", "#A8D1D8"], ["1", "#6FA6B8"]]} />
      <LG id={g("roof")} stops={[["0", "#5E6C78"], ["1", "#434F5A"]]} />
      <LG id={g("mill")} stops={[["0", "#C9B79C"], ["1", "#A8957A"]]} x2="1" y2="0.2" />
      <LG id={g("brick")} stops={[["0", "#A65E43"], ["1", "#7E4232"]]} x2="1" y2="0" />
      <LG id={g("stone")} stops={[["0", "#BFB6A4"], ["1", "#958B79"]]} />
      <clipPath id={g("riverclip")}>
        <path d={RIVER} />
      </clipPath>
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={160} cy={58} r={12} core="#FFEFC4" glow="#FFD98A" rays />
        <Cloud x={80} y={22} s={0.9} delay={-3} />
        <Cloud x={244} y={18} s={0.7} delay={-9} />
        <Cloud x={300} y={40} s={0.55} delay={-6} />
      </L>
      <L d={1}>
        <Far>
          {/* the Mourne Mountains, far to the south-east */}
          <path d="M180 76L198 66 210 70 224 60 238 68 252 62 268 70 290 66 330 74V90H180Z" fill={`url(#${g("mourne")})`} />
          {/* drumlins: the round little hills of County Down, with their hedges */}
          <path d="M-10 84C10 74 30 74 46 82 62 72 86 72 104 80 120 74 140 74 156 82 176 76 196 78 214 84 236 76 262 76 282 84 300 78 318 78 330 82V100H-10Z" fill={`url(#${g("drum")})`} />
          <g fill="#7FA66F" opacity="0.8">
            {hedge.map(([x, y, r], i) => (
              <circle key={i} cx={x} cy={y + 4} r={r} />
            ))}
          </g>
          <path d="M20 90C50 86 80 86 110 90M200 90C230 86 260 86 300 90" stroke="#86AA74" strokeWidth="0.8" fill="none" />
        </Far>
      </L>
      <MistBank y={80} h={12} delay={-7} />
      <L
        d={2}
        over={
          <>
            {/* mill smoke, and a few lit windows in the terraces */}
            <circle className="sc-smoke" cx="132.5" cy="28" r="2.4" fill="#EFE8DC" />
            <circle className="sc-smoke" style={{ animationDelay: "-1.6s" }} cx="132.5" cy="28" r="2" fill="#EFE8DC" />
            {lit && lit.phase !== "day" &&
              [[143, 86], [163, 84], [175, 86], [82, 70], [102, 74], [116, 62]].map(([x, y], i) => (
                <rect key={i} className={i % 2 ? "sc-flicker" : undefined} style={{ animationDelay: `${-i * 0.6}s` }} x={x} y={y} width="2" height="2.6" fill="#FFD9A0" />
              ))}
            <path className="sc-shimmer" d="M118 120q12-3 24 0M70 138q14-3 28 0" stroke="#E6F4F4" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          </>
        }
      >
        {/* the near slope of the village */}
        <path d="M-10 92C30 86 70 86 110 90 150 86 200 86 240 90 280 88 310 90 330 92V160H-10Z" fill={`url(#${g("mid")})`} />
        {/* towpath along the left bank */}
        <path d="M146 99C128 108 104 116 84 126 64 136 48 148 38 160" stroke="#D8C79E" strokeWidth="2.4" fill="none" opacity="0.7" transform="translate(-10 0)" />
        {/* the linen mill: five storeys of stone, rows of tall windows, a slate roof and its chimney */}
        <g>
          <rect x="130" y="28" width="5" height="64" fill={`url(#${g("brick")})`} />
          <rect x="129" y="28" width="7" height="2.4" fill="#6E3A2C" />
          <path d="M131 40h3M131 52h3M131 64h3" stroke="#6E3A2C" strokeWidth="0.6" />
          <path d="M72 56l6-5h44l6 5Z" fill={`url(#${g("roof")})`} />
          <rect x="72" y="56" width="56" height="40" fill={`url(#${g("mill")})`} />
          <Windows x={76} y={60} cols={13} rows={5} w={2} h={4} gx={4} gy={7} fill="#4B5866" />
          <path d="M72 62.5h56M72 69.5h56M72 76.5h56M72 83.5h56" stroke="#9B8A70" strokeWidth="0.4" opacity="0.6" />
          {/* the lower wing and the mill race */}
          <path d="M108 80h28l-2-4h-24Z" fill="#4E5A66" />
          <rect x="108" y="80" width="26" height="16" fill="#B9A78C" />
          <Windows x={111} y={84} cols={5} rows={2} w={2} h={3} gx={4.6} gy={5.4} fill="#4B5866" />
        </g>
        {/* terraces of mill houses, climbing the hill */}
        {terrace.map((x, i) => (
          <g key={x}>
            <path d={`M${x} ${90 - i * 1.2}l5-4 5 4Z`} fill="#4F5B66" />
            <rect x={x} y={90 - i * 1.2} width="10" height={8 + i * 1.2} fill={i % 2 ? "#E8E0D0" : "#D9CDB6"} />
            <rect x={x + 2} y={92 - i * 1.2} width="2" height="2.6" fill="#4B5866" />
            <rect x={x + 6} y={92 - i * 1.2} width="2" height="2.6" fill="#4B5866" />
            <rect x={x + 7} y={84 - i * 1.2} width="1.4" height="3" fill="#7E4232" />
          </g>
        ))}
        {/* the church on the hill, and its spire */}
        <g>
          <rect x="196" y="74" width="20" height="14" fill="#C9C0AE" />
          <path d="M194 74l12-6 12 6Z" fill="#56616C" />
          <rect x="188" y="62" width="8" height="26" fill="#BDB3A0" />
          <path d="M187 62l5-20 5 20Z" fill="#56616C" />
          <path d="M192 40v-3M190.8 38.6h2.4" stroke="#56616C" strokeWidth="0.6" />
          <rect x="190.6" y="66" width="2.8" height="4.6" rx="1.4" fill="#4B5866" />
          <rect x="201" y="78" width="2" height="5" rx="1" fill="#4B5866" />
          <rect x="208" y="78" width="2" height="5" rx="1" fill="#4B5866" />
        </g>
        <Tree x={226} y={92} r={6} />
        <Pine x={60} y={92} h={16} />
        <Pine x={52} y={94} h={12} />
        <Tree x={36} y={94} r={6} c="#6E9F5C" />
        {/* the stone bridge over the Bann: three arches */}
        <g>
          <path d="M92 96h86v8c-6 0-9 5-10 10h-4c-1-6-6-10-12-10s-11 4-12 10h-4c-1-6-6-10-12-10s-11 4-12 10h-4c-1-5-4-10-10-10Z" fill={`url(#${g("stone")})`} />
          <path d="M92 96h86" stroke="#E6DFCF" strokeWidth="1" />
          <path d="M92 98.4h86" stroke="#8A806E" strokeWidth="0.5" strokeDasharray="1.5 1.5" />
          <Windows x={94} y={99.6} cols={21} rows={1} w={2.4} h={0.5} gx={4} fill="#8A806E" />
        </g>
        {/* the river */}
        <path d={RIVER} fill={`url(#${g("river")})`} />
        <path d="M150 99C140 104 128 108 112 114 92 121 70 130 52 142 38 151 30 156 26 160" stroke="#5C8F52" strokeWidth="1.6" fill="none" />
        <path d="M170 99C160 108 152 118 140 130 130 140 122 150 118 160" stroke="#5C8F52" strokeWidth="1.6" fill="none" />
      </L>
      <MistBank y={98} h={10} delay={-15} opacity={0.7} />
      <L
        d={3}
        over={
          <g className="sc-peek">
            <path d="M236.6 106C236.4 100.4 238.4 96.4 241.6 94.2L243.6 92.6 244.4 90.2 245.8 92.8C248.2 94 250.8 96.8 252.8 100.2 253.7 101.9 252.8 103.6 250.8 103.5 248.9 103.3 247.3 102.5 246.1 101.6 244.8 102.8 243.9 104.2 243.8 106Z" fill="#7A4326" />
            <path d="M241.6 94.2C239 96.4 237.4 100 237.2 105.6" stroke="#2A1810" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M245.6 93.6C247.6 95.4 249.8 98.2 251.6 101.2" stroke="#FFF8EC" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="246" cy="96.2" r="0.6" fill="#1E1410" />
          </g>
        }
      >
        {/* a whitewashed stable on the far bank, two half doors, a hayloft */}
        <g>
          <path d="M214 94 224 84H282L292 94Z" fill={`url(#${g("roof")})`} />
          <path d="M224 84H282" stroke="#7B8893" strokeWidth="0.8" />
          <rect x="216" y="93" width="74" height="21" fill="#F5EFE2" />
          <rect x="216" y="93" width="74" height="2.5" fill="#000" opacity="0.08" />
          {[230, 252].map((x) => (
            <g key={x}>
              <rect x={x} y="97" width="13" height="17" fill="#3E6B4E" />
              <rect x={x} y="97" width="13" height="8" fill="#26302E" />
              <path d={`M${x} 105.5h13`} stroke="#2F5340" strokeWidth="1" />
            </g>
          ))}
          <rect x="274" y="96" width="10" height="7" fill="#26302E" />
          <path d="M274 96h10v7" stroke="#3E6B4E" strokeWidth="0.8" fill="none" />
        </g>
        <path d="M170 116C220 108 270 108 330 112V160H150C156 140 162 126 170 116Z" fill={`url(#${g("near")})`} />
        <CastShadow x={253} y={114} w={74} h={30} />
        {[[302, 112, 8], [292, 116, 6]].map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill="#E6C77E" />
            <circle cx={x} cy={y} r={r * 0.55} fill="none" stroke="#C9A65C" strokeWidth="1" />
            <CastShadow x={x} y={y + r} w={r * 1.6} h={r * 1.6} />
          </g>
        ))}
      </L>
      <L d={4}>
        {/* the near bank: a willow, reeds, and the paddock with its rails and the grazing pony */}
        <path d="M-10 116C20 114 40 116 52 120 40 134 30 148 26 160H-10Z" fill={`url(#${g("near")})`} />
        <g>
          <path d="M18 140c0-10 1-18 4-26" stroke="#5A4030" strokeWidth="2.6" fill="none" />
          <path d="M22 114c-8 0-16 6-18 16M22 114c4 2 12 6 14 18M22 114c-2 4-6 12-6 22M22 114c2 6 6 14 6 24M22 114c-6 2-12 10-12 20" stroke="#7FA86A" strokeWidth="1.4" fill="none" />
          <path d="M22 114c-10-2-18 4-20 10M22 114c8-2 16 2 18 8" stroke="#9DC184" strokeWidth="1.2" fill="none" />
          <CastShadow x={20} y={140} w={8} h={26} />
        </g>
        {[[44, 132], [48, 128], [52, 124], [120, 150], [126, 146], [132, 140]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y}v-8M${x + 1.4} ${y}l1.6-7M${x - 1.2} ${y}l-1.4-6`} stroke="#5D8A4E" strokeWidth="0.8" />
        ))}
        {[180, 206, 232, 258, 284, 310].map((x) => (
          <CastShadow key={x} x={x + 1.5} y={140} w={3} h={16} soft={0.8} />
        ))}
        <g>
          <path d="M172 126h150M172 133h150" stroke="#F8F3EA" strokeWidth="2.2" />
          {[180, 206, 232, 258, 284, 310].map((x) => (
            <rect key={x} x={x} y="122" width="3" height="18" rx="0.8" fill="#F8F3EA" />
          ))}
        </g>
        <CastShadow x={222} y={156} w={30} h={18} />
        <g transform="translate(222 145)">
          <path d="M-16-4c-7 2-9 9-6 16" stroke="#1C130E" strokeWidth="3.4" fill="none" strokeLinecap="round" />
          {[-12, -7, 7, 12].map((x) => (
            <path key={x} d={`M${x} 3v9`} stroke={Math.abs(x) === 7 ? "#5E321C" : "#6E3A20"} strokeWidth="3.2" strokeLinecap="round" />
          ))}
          {[-12, -7, 7, 12].map((x) => (
            <path key={`h${x}`} d={`M${x} 8.5v3.5`} stroke="#1C130E" strokeWidth="3.2" strokeLinecap="round" />
          ))}
          <ellipse cx="0" cy="0" rx="17" ry="8.5" fill="#86492A" />
          <path d="M-12-4c6-4 16-4 22-1" stroke={lit ? lit.p.rim : "#A35F38"} strokeWidth="2" fill="none" opacity="0.75" strokeLinecap="round" />
          <g className="sc-graze">
            <path d="M10-6C17-8 22-3 24 4L27 12C27.5 14 25 15 23.5 13.5L19 6C17 3 13 1 9 0Z" fill="#86492A" />
            <path d="M9-7.5C15-9.5 20-6 22-1" stroke="#1C130E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <circle cx="25.4" cy="12.6" r="2.1" fill="#3A2218" />
            <path d="M21.8 3.5l1 3" stroke="#FFF8EC" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </g>
        {/* a pair of swans on the Bann */}
        {[[88, 132], [98, 136]].map(([x, y], i) => (
          <g key={i} className="sc-bob" style={{ animationDelay: `${-i * 1.4}s` }}>
            <path d={`M${x - 5} ${y}c2 2.4 8 2.4 10 0-1-2-5-2.4-8-1.6Z`} fill="#FBFAF5" />
            <path d={`M${x + 3} ${y - 1}c0-3 0-5 1.4-5.4 1-0.2 1.6 0.6 1.6 1.2`} stroke="#FBFAF5" strokeWidth="1.1" fill="none" />
            <path d={`M${x + 6} ${y - 5.2}l1.4 0.6`} stroke="#E2843A" strokeWidth="0.7" />
          </g>
        ))}
      </L>
      <L d={5}>
        {[[176, 150], [192, 156], [262, 150], [286, 156], [306, 149], [8, 154], [4, 146]].map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y + 6}q1-4 0-7`} stroke="#4C7C45" strokeWidth="1" fill="none" />
            <circle cx={x} cy={y - 1} r={i % 3 ? 1.6 : 2} fill={i % 3 ? "#FFF7E6" : "#F2C94C"} />
          </g>
        ))}
        <Birds y={36} delay={-4} color={lit && lit.phase !== "day" ? "#2A1E2A" : undefined} />
      </L>
      {/* Gilford places its own grade, then the river glints and the bloom on top */}
      <Grade />
      {lit && (
        <g className={deep.on ? "px px-2" : undefined} clipPath={`url(#${g("riverclip")})`}>
          <Glitter y={100} h={60} spread={44} />
        </g>
      )}
      <Bloom />
    </g>
  );
}
