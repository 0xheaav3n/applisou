"use client";

import { CastShadow, MistBank, SkyWash } from "../SceneLight";
import { Birds, Cloud, Far, Furrows, L, LG, Sun, Tree, seeded, type SceneProps } from "./kit";

/**
 * Home: the Breton bocage around La Chapelle-des-Fougeretz. A long granite longère with its slate roof,
 * dormers and blue shutters, hydrangeas at the door, Come Back's timber box beside it (and him looking out),
 * the paddock and its white rails, an old apple tree, round bales, and fields stitched together by hedges
 * of oaks. Nothing here describes a real house: it is a Breton farmhouse like many in the area.
 */
export function Brittany({ g }: SceneProps) {
  const rnd = seeded("bretagne-hedges");
  // hedgerows of oaks along the field edges: [start x, y, end x, slope]
  const hedges: [number, number, number, number][] = [
    [-6, 80, 120, -0.03],
    [150, 76, 330, 0.02],
    [-6, 90, 92, 0.05],
    [214, 86, 330, -0.04],
  ];
  const oaks: { x: number; y: number; r: number; k: number }[] = [];
  for (const [x0, y0, x1, s] of hedges) for (let x = x0; x < x1; x += 4 + rnd() * 5) oaks.push({ x, y: y0 + (x - x0) * s, r: 2.2 + rnd() * 2.2, k: rnd() });
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#9FC4D6"], ["0.55", "#D8E6E2"], ["1", "#F6E4C2"]]} />
      <LG id={g("far")} stops={[["0", "#A3BFAE"], ["1", "#C6D6C2"]]} />
      <LG id={g("slate")} stops={[["0", "#5E6A78"], ["1", "#38414D"]]} />
      <LG id={g("granite")} stops={[["0", "#E3DBCB"], ["1", "#BFB39D"]]} x2="1" y2="0.3" />
      <LG id={g("paddock")} stops={[["0", "#7DAE62"], ["1", "#4E7E40"]]} />
      <LG id={g("wood")} stops={[["0", "#C08B5C"], ["1", "#9A6A43"]]} x2="1" y2="0" />
      <pattern id={g("slates")} width="3" height="1.6" patternUnits="userSpaceOnUse">
        <path d="M0 1.5h3M1.5 0v0.8M0 0.8v0.7M3 0.8v0.7" stroke="#2C333C" strokeWidth="0.25" opacity="0.6" />
      </pattern>
      <pattern id={g("stones")} width="5" height="3" patternUnits="userSpaceOnUse">
        <path d="M0 0.2h2.2v1.2H0ZM2.6 1.6h2.2v1.2H2.6Z" fill="#A99C84" opacity="0.4" />
        <path d="M2.6 0.2h1.6v1.1H2.6Z" fill="#F2ECDF" opacity="0.4" />
      </pattern>
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={190} cy={64} r={11} core="#FFF0C8" glow="#FFDC94" />
        <Cloud x={92} y={24} s={1.1} delay={-2} />
        <Cloud x={214} y={16} s={0.75} delay={-7} />
        <Cloud x={292} y={32} s={0.6} delay={-11} />
      </L>
      <L d={1}>
        <Far>
          {/* gentle Breton ridges, a village spire, far lines of trees */}
          <path d="M-10 78C30 70 64 72 100 76 140 68 186 66 226 72 262 66 296 68 330 72V104H-10Z" fill={`url(#${g("far")})`} />
          <g fill="#94AE9E">
            {Array.from({ length: 34 }, (_, i) => (
              <circle key={i} cx={-4 + i * 10 + (i % 3) * 2} cy={74 - Math.sin(i * 0.7) * 3 + (i > 12 && i < 22 ? -2 : 0)} r={2.6 + (i % 4) * 0.5} />
            ))}
          </g>
          <g fill="#A2B6AA">
            <rect x="60" y="58" width="6" height="12" />
            <path d="M59.5 58l3.5-14 3.5 14Z" />
            <rect x="52" y="64" width="9" height="7" />
          </g>
        </Far>
      </L>
      <MistBank y={74} h={12} delay={-5} opacity={0.8} />
      <L d={2}>
        {/* the patchwork of fields: wheat, pasture, a ploughed strip */}
        <path d="M-10 84C40 76 90 76 130 80 180 72 250 72 330 78V104H-10Z" fill="#9CC37E" />
        <path d="M-10 84C20 80 50 78 80 79L74 92C40 92 10 94-10 96Z" fill="#E4CB7A" />
        <Furrows x={-10} y={82} w={86} h={12} n={6} c="#B89A48" />
        <path d="M228 76C258 74 292 74 330 78V90C296 88 262 88 232 90Z" fill="#B38A62" />
        <Furrows x={230} y={76} w={100} h={14} n={7} c="#7E5C3C" />
        <path d="M130 80C160 76 190 74 214 74L218 88C190 88 160 90 134 92Z" fill="#88B86C" />
        {/* hedges of oaks on their banks (the bocage) */}
        {oaks.map((o, i) => (
          <g key={i}>
            <circle cx={o.x + 0.6} cy={o.y + 0.4} r={o.r} fill="#4E7A42" />
            <circle cx={o.x} cy={o.y} r={o.r} fill={o.k < 0.5 ? "#5F8F4E" : "#6C9B56"} />
            <circle cx={o.x - o.r * 0.35} cy={o.y - o.r * 0.4} r={o.r * 0.45} fill="#93BE76" opacity="0.7" />
          </g>
        ))}
      </L>
      <MistBank y={88} h={10} delay={-13} opacity={0.6} />
      <L
        d={3}
        over={
          <>
            {/* chimney smoke and Come Back looking out of his box */}
            <circle className="sc-smoke" cx="102" cy="52" r="2.2" fill="#F1ECE3" />
            <circle className="sc-smoke" style={{ animationDelay: "-1.8s" }} cx="102" cy="52" r="1.8" fill="#F1ECE3" />
            <g className="sc-peek">
              {/* neck over the half door, head turned towards the yard */}
              <path d="M220.6 89C220.4 83.4 222.4 79.4 225.6 77.2L227.6 75.6 228.4 73.2 229.8 75.8C232.2 77 234.8 79.8 236.8 83.2 237.7 84.9 236.8 86.6 234.8 86.5 232.9 86.3 231.3 85.5 230.1 84.6 228.8 85.8 227.9 87.2 227.8 89Z" fill="#7A4326" />
              <path d="M225.6 77.2C223 79.4 221.4 83 221.2 88.6" stroke="#2A1810" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <path d="M227.6 75.6l-0.6-2.6 1.8 1.6" fill="#6A391F" />
              <path d="M229.6 76.6C231.6 78.4 233.8 81.2 235.6 84.2" stroke="#FFF8EC" strokeWidth="1.1" strokeLinecap="round" />
              <circle cx="230" cy="79.2" r="0.6" fill="#1E1410" />
              <circle cx="236" cy="84.9" r="0.35" fill="#3A1E10" />
              <path d="M231 81.4c1.2 0.4 2 1.4 2.2 2.6" stroke="#5E3018" strokeWidth="0.4" fill="none" opacity="0.6" />
            </g>
          </>
        }
      >
        {/* the yard in front of the house */}
        <path d="M-10 100C40 94 100 93 160 94 220 92 280 93 330 96V112H-10Z" fill="#8DB86E" />
        {/* the longère: low and long, granite walls, slate roof, two dormers, a chimney at each gable */}
        <g>
          <rect x="93" y="50" width="7" height="14" fill="#CFC5B2" />
          <rect x="92" y="49" width="9" height="2" fill="#A99C84" />
          <rect x="190" y="52" width="7" height="12" fill="#CFC5B2" />
          <rect x="189" y="51" width="9" height="2" fill="#A99C84" />
          <path d="M84 74 100 58H192L206 74Z" fill={`url(#${g("slate")})`} />
          <path d="M84 74 100 58H192L206 74Z" fill={`url(#${g("slates")})`} />
          <path d="M100 58H192" stroke="#8994A2" strokeWidth="0.8" />
          <rect x="86" y="73" width="118" height="24" fill={`url(#${g("granite")})`} />
          <rect x="86" y="73" width="118" height="24" fill={`url(#${g("stones")})`} />
          {/* big granite quoins around the openings */}
          {[[110, 79, 10, 12], [140, 79, 13, 18], [172, 79, 10, 12]].map(([x, y, w, h], i) => (
            <rect key={i} x={x - 1.4} y={y - 1.4} width={w + 2.8} height={h + 1.4} fill="#D6CCB8" />
          ))}
          <rect x="110" y="79" width="10" height="12" fill="#5C7F92" />
          <rect x="172" y="79" width="10" height="12" fill="#5C7F92" />
          <path d="M115 79v12M110 85h10M177 79v12M172 85h10" stroke="#EAF0F2" strokeWidth="0.7" />
          {/* blue shutters */}
          {[105, 120, 167, 182].map((x) => (
            <rect key={x} x={x} y="79" width="5" height="12" fill="#3E6FA0" />
          ))}
          <path d="M140 97V81a6.5 4 0 0 1 13 0V97Z" fill="#3E6FA0" />
          <path d="M146.5 82v15" stroke="#2D5480" strokeWidth="0.6" />
          <circle cx="150.6" cy="90" r="0.6" fill="#E2C46E" />
          {/* the dormers */}
          {[124, 166].map((x) => (
            <g key={x}>
              <path d={`M${x - 7} 70v-6l7-6 7 6v6Z`} fill="#DCD3C1" />
              <path d={`M${x - 8.4} 64.6l8.4-7.6 8.4 7.6`} stroke="#3D4651" strokeWidth="2" fill="none" />
              <rect x={x - 3.4} y="63" width="6.8" height="7" fill="#5C7F92" />
              <path d={`M${x} 63v7M${x - 3.4} 66.4h6.8`} stroke="#EAF0F2" strokeWidth="0.5" />
            </g>
          ))}
          {/* hydrangeas, blue and pink, along the front */}
          {[[96, 96, "#7FA3D9"], [102, 97, "#A2B7E6"], [128, 96, "#E59BBE"], [134, 97, "#F2B5CF"], [160, 96, "#7FA3D9"], [190, 96, "#E59BBE"], [196, 97, "#A2B7E6"]].map(([x, y, c], i) => (
            <g key={i}>
              <circle cx={+x} cy={+y} r="3.6" fill="#4F7F45" />
              <circle cx={+x - 1} cy={+y - 1.4} r="2" fill={c as string} />
              <circle cx={+x + 1.6} cy={+y - 0.4} r="1.6" fill={c as string} opacity="0.85" />
            </g>
          ))}
        </g>
        <CastShadow x={145} y={97} w={118} h={30} soft={0.9} />
        {/* Come Back's box: timber walls, a pent roof, the top half of the door open */}
        <g>
          <path d="M210 76 214 70H248L252 76Z" fill="#6C4A32" />
          <rect x="212" y="75" width="38" height="22" fill={`url(#${g("wood")})`} />
          <path d="M212 79.5h38M212 84h38M212 88.5h38M212 93h38" stroke="#8A5E3A" strokeWidth="0.55" />
          <rect x="220" y="78" width="15" height="19" fill="#3A2618" />
          <rect x="220" y="88" width="15" height="9" fill="#9A6A43" />
          <path d="M220 88l15 9M235 88l-15 9" stroke="#7E5232" strokeWidth="0.8" />
          <path d="M220 88h15" stroke="#5E3B24" strokeWidth="0.8" />
          <rect x="240" y="80" width="6" height="5" fill="#3A2618" />
        </g>
        <CastShadow x={231} y={97} w={40} h={22} soft={0.9} />
        {/* round bales by the box */}
        {[[262, 94], [271, 96]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill="#E2C176" />
            <circle cx={x} cy={y} r="3" fill="none" stroke="#C9A65C" strokeWidth="0.8" />
            <circle cx={x} cy={y} r="1.2" fill="#C9A65C" />
          </g>
        ))}
      </L>
      <L d={4}>
        {/* the paddock, and its white post-and-rail fence */}
        <path d="M-10 106C60 100 140 101 200 103 250 102 300 103 330 105V160H-10Z" fill={`url(#${g("paddock")})`} />
        <path d="M-10 112C80 108 200 108 330 112" stroke="#9CC77E" strokeWidth="6" opacity="0.3" fill="none" />
        <g stroke="#F4EFE4" strokeLinecap="round">
          <path d="M-10 113C60 110 120 110 160 110.6M184 110.8C230 111 290 112 330 113" strokeWidth="1.4" fill="none" />
          <path d="M-10 118C60 115 120 115 160 115.6M184 115.8C230 116 290 117 330 118" strokeWidth="1.4" fill="none" />
          {[-4, 26, 56, 86, 116, 146, 160, 184, 206, 236, 266, 296, 326].map((x) => (
            <path key={x} d={`M${x} 121V109.6`} strokeWidth="2" />
          ))}
          {/* the gate, swung open into the paddock */}
          <path d="M184 120.6l10 5M184 111l10 5M184 115.8l10 5M184 111l10 9.6M194 116v9.6" strokeWidth="1.1" />
        </g>
        {/* an old apple tree in blossom, left, and a chestnut, right */}
        <g>
          <Tree x={40} y={134} r={13} c="#78A65E" lit="#A6CB86" dark="#567F45" trunk="#6A4A32" />
          {[[30, 108], [44, 104], [52, 112], [34, 116], [24, 114], [48, 96], [38, 100], [56, 104]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.5" fill={i % 2 ? "#FFE3EC" : "#FFFFFF"} />
          ))}
          <CastShadow x={40} y={134} w={14} h={30} />
        </g>
        <g>
          <Tree x={292} y={136} r={15} c="#5E8E4E" lit="#8DBA6E" dark="#3F6B38" />
          <CastShadow x={292} y={136} w={14} h={34} />
        </g>
        {/* a deep lane between banks, leading to the house */}
        <path d="M118 160C136 146 156 132 162 121H182C184 134 196 148 214 160Z" fill="#CDB892" opacity="0.85" />
        <path d="M134 160C148 146 162 132 168 121M198 160C190 146 180 132 177 121" stroke="#B49C72" strokeWidth="0.8" fill="none" opacity="0.7" />
        <path d="M166 160C168 146 170 132 172 121" stroke="#9DBF7E" strokeWidth="2.4" fill="none" opacity="0.7" />
        {/* a granite trough, a barrow of hay, two hens */}
        <g>
          <path d="M228 128h22l-1.6 6h-18.8Z" fill="#A79D8B" />
          <path d="M229 128.6h20" stroke="#6E8FA6" strokeWidth="1.4" />
          <CastShadow x={239} y={134} w={22} h={6} />
        </g>
        <g transform="translate(92 132)">
          <path d="M0 0h16l-3 6H3Z" fill="#4F6C7E" />
          <path d="M-1-1c3-4 14-5 18 0Z" fill="#E2C176" />
          <path d="M2-3l3-2M9-4l2-2M13-3l2-1.6" stroke="#C9A65C" strokeWidth="0.6" />
          <circle cx="14" cy="7" r="2" fill="#2E2A26" />
          <path d="M3 4l-9 4" stroke="#7A5A3A" strokeWidth="1" />
        </g>
        <CastShadow x={100} y={139} w={18} h={8} />
        {[[200, 136, 1], [212, 140, -1]].map(([x, y, f], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${f} 1)`}>
            <path d="M-3 0c0-3 2-4.6 4.6-4.4 1-1.6 2.6-1.8 3 0l-0.2 1.8c-0.2 2.4-2.4 3.6-4.8 3.4Z" fill={i ? "#8A4B2A" : "#F2EEE6"} />
            <path d="M-3 0l-1.6-2.6 2-0.4" fill={i ? "#5E3018" : "#DAD3C6"} />
            <path d="M4.6-4.6l1.2 0.6-1.2 0.4" fill="#E2A33A" />
            <path d="M3.8-5.6l0.6-1 0.6 1" fill="#D2443A" />
            <path d="M0 0.6v1.8M1.6 0.6v1.8" stroke="#D9A23A" strokeWidth="0.45" />
          </g>
        ))}
      </L>
      <L d={5}>
        {[[96, 150], [118, 156], [140, 146], [190, 150], [222, 156], [10, 152], [72, 156], [250, 146], [270, 154]].map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y + 6}q1-4 0-7`} stroke="#466F3C" strokeWidth="1" fill="none" />
            <circle cx={x} cy={y - 1} r={i % 3 ? 1.6 : 2.1} fill={i % 3 ? "#FFF7E6" : "#F5D04C"} />
          </g>
        ))}
        <Birds y={38} delay={-3} />
      </L>
    </g>
  );
}
