"use client";

import { CastShadow, MistBank, SkyWash } from "../SceneLight";
import { Birds, Cloud, Far, L, LG, Sheep, StoneWall, Sun, Water, type SceneProps } from "./kit";

/** A puffin standing on a rock: black back, white face, the bright striped bill. */
function Puffin({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-0.8 0l-0.4 1.4M0.8 0l0.4 1.4" stroke="#E8743A" strokeWidth="0.7" />
      <ellipse cx="0" cy="-3" rx="2.4" ry="3.4" fill="#1D1C22" />
      <ellipse cx="0.5" cy="-2.4" rx="1.5" ry="2.6" fill="#F7F4EC" />
      <circle cx="0.4" cy="-6.6" r="1.8" fill="#1D1C22" />
      <circle cx="0.9" cy="-6.6" r="1.2" fill="#E9E6DE" />
      <circle cx="1.1" cy="-6.8" r="0.3" fill="#1D1C22" />
      <path d="M1.9-7.4l2 0.8-2 1.4Z" fill="#E8743A" />
      <path d="M1.9-7.4l0.9 0.4v1.4l-0.9 0.4Z" fill="#3E5C8C" />
    </g>
  );
}

/**
 * Pembrokeshire: St Davids, the smallest city in Britain, with its cathedral of purple-grey stone sunk in
 * its valley and the roofless Bishop's Palace beside it; whitewashed houses, small fields bounded by
 * stone hedges, Ramsey Island across the sound, the coast path along the cliff top with its gorse and
 * heather, and puffins on the rocks.
 */
export function Wales({ g }: SceneProps) {
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#98C1D9"], ["0.55", "#DCE7E6"], ["1", "#F5E0BF"]]} />
      <LG id={g("land")} stops={[["0", "#86B36E"], ["1", "#5E8E4E"]]} />
      <LG id={g("cath")} stops={[["0", "#A190A0"], ["1", "#7D6C7E"]]} x2="1" y2="0.3" />
      <LG id={g("cliff")} stops={[["0", "#7A6E72"], ["1", "#4E4549"]]} x2="1" y2="0" />
      <LG id={g("top")} stops={[["0", "#7BA65E"], ["1", "#557F44"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={164} cy={52} r={11} core="#FFF0C8" glow="#FFD98A" />
        <Cloud x={70} y={18} s={0.9} delay={-5} />
        <Cloud x={240} y={22} s={0.8} delay={-1} />
        <Cloud x={306} y={40} s={0.5} delay={-9} />
      </L>
      <L d={1} under={<Water g={g} y={84} top="#87B3C4" bottom="#356F86" path={40} lines={[[176, 92, 20], [214, 98, 24], [250, 104, 18], [196, 108, 26], [286, 96, 16]]} />}>
        <Far>
          {/* Ramsey Island: two humps and its cliffs, across the sound */}
          <path d="M206 84c6-6 12-12 20-12 6 0 8 4 14 4 8 0 12-8 20-8 10 0 16 8 24 16Z" fill="#9EB0A6" />
          <path d="M206 84c4 0 8-1 10-3M252 84c4-1 10-2 14-1" stroke="#8B9A92" strokeWidth="0.6" fill="none" />
          <path d="M296 84c4-3 10-4 16-2l4 2Z" fill="#95A89E" />
          {/* the gentle hills of the peninsula behind the city */}
          <path d="M-10 66C20 58 50 58 80 62 110 56 140 56 170 62 182 66 192 72 200 84H-10Z" fill="#A7C29E" />
          <path d="M10 66l30-3M60 64l40-2M120 61l40 1" stroke="#93B08A" strokeWidth="0.6" />
        </Far>
      </L>
      <MistBank y={76} h={10} delay={-6} opacity={0.7} />
      <L d={2}>
        {/* the land of St Davids, sloping to the sea, its small fields walled with stone */}
        <path d="M-10 72C30 66 70 66 110 70 150 70 180 74 200 84 206 88 210 94 212 100L214 114H-10Z" fill={`url(#${g("land")})`} />
        <StoneWall d="M-10 80C40 76 90 76 140 80" c="#9DB98A" stones="#6D8A5E" />
        <StoneWall d="M60 72C62 76 64 80 66 84" c="#9DB98A" stones="#6D8A5E" />
        <StoneWall d="M150 74C160 80 172 88 180 98" c="#9DB98A" stones="#6D8A5E" />
        <g transform="translate(34 0)">
        {/* the valley the cathedral hides in */}
        <path d="M30 100C40 88 70 84 100 84 130 84 150 88 166 100Z" fill="#6D9A58" />
        {/* the cathedral: long nave, the square central tower and its pinnacles, the Lady Chapel */}
        <g>
          <path d="M36 74 40 70H86L90 74Z" fill="#5A4E5C" />
          <rect x="36" y="74" width="54" height="18" fill={`url(#${g("cath")})`} />
          {[40, 48, 56, 70, 78, 84].map((x) => (
            <rect key={x} x={x} y="77" width="2.6" height="7" rx="1.3" fill="#3E3442" />
          ))}
          <path d="M36 84h54" stroke="#6C5C6E" strokeWidth="0.5" />
          <rect x="58" y="52" width="14" height="40" fill={`url(#${g("cath")})`} />
          <path d="M58 52h14v-2h-1.4v1h-1.6v-1h-1.6v1h-1.6v-1h-1.6v1h-1.6v-1h-1.6v1h-1.4v-1h-1.4Z" fill="#8E7D8E" />
          {[58, 70.6].map((x) => (
            <path key={x} d={`M${x} 50h1.4l-0.7-4Z`} fill="#8E7D8E" />
          ))}
          <rect x="61" y="58" width="2.4" height="7" rx="1.2" fill="#3E3442" />
          <rect x="66.6" y="58" width="2.4" height="7" rx="1.2" fill="#3E3442" />
          <path d="M90 78l3-3h14l3 3Z" fill="#5A4E5C" />
          <rect x="90" y="78" width="20" height="14" fill="#8F7E90" />
          <rect x="96" y="81" width="2.4" height="6" rx="1.2" fill="#3E3442" />
          <rect x="102" y="81" width="2.4" height="6" rx="1.2" fill="#3E3442" />
          {/* the west front, facing the Bishop's Palace */}
          <path d="M30 92V72l6-4 6 4v20Z" fill="#8F7E90" />
          <circle cx="36" cy="78" r="2.2" fill="#3E3442" />
        </g>
        {/* the Bishop's Palace: roofless walls, an arcaded parapet, a gable with its rose window */}
        <g>
          <path d="M112 96V80h44v16Z" fill="#B3A39A" />
          <path d="M112 80h44" stroke="#8C7C74" strokeWidth="2.6" strokeDasharray="1.6 1.4" />
          <path d="M112 83h44" stroke="#D9C9BE" strokeWidth="0.8" strokeDasharray="1 2" />
          {[116, 124, 132, 140, 148].map((x) => (
            <path key={x} d={`M${x} 96v-6a2.2 2.2 0 0 1 4.4 0v6Z`} fill="#5E5452" opacity="0.8" />
          ))}
          <path d="M130 80v-10l6-6 6 6v10Z" fill="#A39389" />
          <circle cx="136" cy="72" r="2.2" fill="#5E5452" />
          <path d="M136 69.8v4.4M133.8 72h4.4" stroke="#A39389" strokeWidth="0.5" />
        </g>
        </g>
        {/* whitewashed houses of the little city on the rise */}
        {[[6, 70, "#2E6DB0"], [16, 68, "#C8352E"], [30, 70, "#2E8A5E"], [42, 68, "#E2B23A"], [176, 64, "#2E6DB0"], [188, 72, "#C8352E"]].map(([x, y, d], i) => (
          <g key={i}>
            <path d={`M${+x - 0.6} ${y}l5.6-3 5.6 3Z`} fill="#4F5A66" />
            <rect x={+x} y={+y} width="10" height="7" fill="#F7F3EA" />
            <rect x={+x + 4} y={+y + 2.4} width="2" height="4.6" fill={d as string} />
            <rect x={+x + 1.2} y={+y + 2.4} width="1.8" height="1.8" fill="#4B5866" />
            <rect x={+x + 7} y={+y + 2.4} width="1.8" height="1.8" fill="#4B5866" />
          </g>
        ))}
        <CastShadow x={106} y={92} w={80} h={10} />
        <Sheep x={186} y={92} s={0.7} />
        <Sheep x={20} y={86} s={0.7} flip />
      </L>
      <L d={3} over={<path className="sc-foam" d="M206 118q6-2 12 0M232 124q5-2 10 0M260 116q6-2 12 0" stroke="#FFFFFF" strokeWidth="1.1" fill="none" strokeLinecap="round" />}>
        {/* the cliffs of the coast path, folded rock dropping into the sea */}
        <path d="M190 100C200 98 212 100 220 106 230 112 236 118 238 124H190Z" fill={`url(#${g("cliff")})`} />
        <path d="M196 104l8 2M200 110l12 2M204 116l14 2" stroke="#2E2628" strokeWidth="0.5" opacity="0.5" />
        <path d="M-10 98C40 96 100 96 150 98 170 98 186 98 196 100 204 102 212 106 216 112L214 114C200 108 170 104 140 104 80 104 30 106-10 108Z" fill="#6E9A54" />
        <path d="M268 124c4-8 10-14 18-14 10 0 18 4 24 10l20 4Z" fill={`url(#${g("cliff")})`} />
        <path d="M274 116h30M270 120h44" stroke="#2E2628" strokeWidth="0.5" opacity="0.5" />
        <path d="M276 112c6-3 16-3 24 0" stroke="#8DB672" strokeWidth="2" fill="none" />
      </L>
      <L d={4}>
        {/* the cliff top in front: turf, the coast path, gorse in bloom, heather, and the rocks */}
        <path d="M-10 110C60 104 140 106 200 116 240 122 280 124 330 122V160H-10Z" fill={`url(#${g("top")})`} />
        <path d="M-10 132C40 126 90 124 140 126 190 130 240 136 300 136 316 136 324 134 330 132" stroke="#D3C39E" strokeWidth="3" fill="none" opacity="0.85" />
        <path d="M-10 132C40 126 90 124 140 126 190 130 240 136 300 136" stroke="#B9A57E" strokeWidth="0.6" fill="none" strokeDasharray="2 3" />
        {/* a coast path waymark post */}
        <g>
          <rect x="150" y="116" width="2.4" height="12" fill="#7A5A3A" />
          <path d="M152.4 118h4l1 1.4-1 1.4h-4Z" fill="#E7D9B8" />
          <circle cx="151.2" cy="121.6" r="0.7" fill="#E7D9B8" />
          <CastShadow x={152} y={128} w={4} h={10} />
        </g>
        {/* gorse and heather */}
        {[[20, 118, 7], [44, 122, 6], [100, 116, 6], [196, 124, 7], [222, 128, 6]].map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill="#4F7A3C" />
            {Array.from({ length: 8 }, (_, k) => (
              <circle key={k} cx={x + Math.cos(k * 0.8) * r * 0.6} cy={y - Math.abs(Math.sin(k * 0.8)) * r * 0.6} r="1.1" fill="#F2C434" />
            ))}
            <CastShadow x={x} y={y + r * 0.6} w={r * 2} h={r} />
          </g>
        ))}
        {[[64, 140], [80, 146], [120, 150], [170, 144], [8, 150], [250, 150], [290, 148]].map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx="6" ry="3" fill="#7E5A86" />
            <ellipse cx={x - 1} cy={y - 1} rx="4" ry="1.6" fill="#A47CB0" />
          </g>
        ))}
        {/* the rocks at the end of the headland, and the puffins on them */}
        <path d="M250 136c2-8 8-12 16-12 10 0 18 4 22 10 4 6 4 10 2 14H252Z" fill="#7E7377" />
        <path d="M256 130c6-4 16-4 24 0" stroke="#A39A9C" strokeWidth="1.4" fill="none" />
        <path d="M262 140h18M258 146h28" stroke="#4E4549" strokeWidth="0.5" opacity="0.6" />
        <Puffin x={262} y={128} />
        <Puffin x={272} y={126.6} s={1.1} flip />
        <Puffin x={282} y={130} s={0.9} />
        <CastShadow x={272} y={148} w={40} h={10} />
      </L>
      <L d={5}>
        {/* sea pinks along the path */}
        {[[30, 156], [56, 158], [140, 156], [160, 158], [210, 156], [306, 156], [316, 152]].map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y + 4}v-4`} stroke="#4E7E40" strokeWidth="0.8" />
            <circle cx={x} cy={y - 0.6} r="1.7" fill={i % 2 ? "#F2A7C3" : "#E880A8"} />
          </g>
        ))}
        <Birds y={30} delay={-3} />
        <Birds y={60} delay={-9} s={0.6} color="#F4F1EA" />
      </L>
    </g>
  );
}
