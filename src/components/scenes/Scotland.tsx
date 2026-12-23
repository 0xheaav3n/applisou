"use client";

import { CastShadow, MistBank, SkyWash } from "../SceneLight";
import { Birds, Cloud, Far, L, LG, Pine, Sun, Water, seeded, type SceneProps } from "./kit";

/** A Highland cow: shaggy ginger coat, a fringe over the eyes, long upturned horns. */
function HighlandCow({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-11 0v6M-6 1v6M6 1v6M10 0v6" stroke="#7A3E1C" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M-14-6c0-6 6-9 14-9s14 3 14 9c0 5-4 8-14 8S-14-1-14-6Z" fill="#B5652E" />
      {/* the shaggy coat */}
      <path d="M-12-10c2 2 4 0 6 2s4 0 6 2 4 0 6 2 4 0 6 1M-13-4c2 1 3-1 5 1s3 0 5 1M2-3c2 1 3-1 5 1s3 0 5 0" stroke="#8E4A20" strokeWidth="0.7" fill="none" />
      <path d="M-14-4c-1 3 0 6 2 7M-6 2c0 2-1 3-1 4" stroke="#8E4A20" strokeWidth="0.8" fill="none" />
      <path d="M-14-6c-2 1-3 4-2 7" stroke="#B5652E" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* the head, its fringe and its horns */}
      <path d="M12-10c4-1 8 1 9 5l1 6c0 2-2 3-4 3-3 0-5-2-6-5Z" fill="#B5652E" />
      <path d="M12-11c-4-4-9-4-12-1M20-10c3-4 8-5 11-2" stroke="#EAD9B8" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M11-10c3 1 6 0 10 1-1 2-2 4-5 4s-4-2-5-5Z" fill="#9C5224" />
      <path d="M12-8l1 3M15-8l0 3.4M18-8l-0.4 3" stroke="#7A3E1C" strokeWidth="0.6" />
      <ellipse cx="19.6" cy="0.6" rx="2.6" ry="1.8" fill="#6E3A1E" />
      <circle cx="18.6" cy="0.4" r="0.4" fill="#2A1A10" />
      <circle cx="20.8" cy="0.4" r="0.4" fill="#2A1A10" />
    </g>
  );
}

/**
 * The Highlands: Loch Ness, long and dark between the steep sides of the Great Glen, Urquhart Castle and
 * its ruined Grant Tower on their promontory, pine woods, a snow-streaked summit far away, a Highland cow
 * among the heather and the thistles on the near shore; and, now and then, something in the water.
 */
export function Scotland({ g }: SceneProps) {
  const rnd = seeded("glen");
  const pinesL = Array.from({ length: 16 }, (_, i) => ({ x: -6 + i * 6.4 + rnd() * 3, y: 66 + i * 1.6 + rnd() * 3, h: 7 + rnd() * 4 }));
  const pinesR = Array.from({ length: 14 }, (_, i) => ({ x: 236 + i * 6.6 + rnd() * 3, y: 82 - i * 0.6 + rnd() * 3, h: 7 + rnd() * 4 }));
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#8FB4CF"], ["0.55", "#D5E0E2"], ["1", "#F2DCBA"]]} />
      <LG id={g("ben")} stops={[["0", "#8E9DB2"], ["1", "#B2BDC6"]]} />
      <LG id={g("glenL")} stops={[["0", "#6F8E6A"], ["1", "#4E6E50"]]} x2="1" y2="0.6" />
      <LG id={g("glenR")} stops={[["0", "#5C7A5A"], ["1", "#7E9A74"]]} x2="1" y2="0" />
      <LG id={g("rock")} stops={[["0", "#8D8A80"], ["1", "#5E5B54"]]} />
      <LG id={g("stone")} stops={[["0", "#B8AA94"], ["1", "#8A7D6A"]]} x2="1" y2="0" />
      <LG id={g("moor")} stops={[["0", "#7F8E52"], ["1", "#556638"]]} />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={184} cy={60} r={11} core="#FFF0CC" glow="#FFD892" />
        <Cloud x={60} y={16} s={1} delay={-4} />
        <Cloud x={250} y={22} s={0.8} delay={-9} />
        <Cloud x={160} y={30} s={0.5} delay={-13} />
      </L>
      <L d={1} under={<Water g={g} y={86} top="#7F9FB4" bottom="#2E4C5E" path={44} lines={[[180, 94, 22], [150, 102, 30], [210, 108, 24], [170, 118, 30], [230, 124, 20], [120, 128, 24]]} />}>
        <Far>
          {/* the far summits at the end of the glen, a little snow in the gullies */}
          <path d="M120 86L150 58 166 66 184 48 204 62 222 54 250 86Z" fill={`url(#${g("ben")})`} />
          <path d="M184 48l-4 6 2 0-3 5M184 48l3 7-2 0 3 4M150 58l-2 4M222 54l2 4" stroke="#F4F2EE" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        </Far>
      </L>
      <MistBank y={78} h={12} delay={-6} opacity={0.75} />
      <L d={2} over={<path className="sc-shimmer" d="M140 96q12-2 24 0M196 100q10-2 20 0" stroke="#E6EEF2" strokeWidth="1" fill="none" strokeLinecap="round" />}>
        {/* the steep sides of the Great Glen, plunging into the loch */}
        <path d="M-10 34C20 30 50 40 80 54 110 68 140 80 166 88H-10Z" fill={`url(#${g("glenL")})`} />
        <path d="M-10 46C30 48 60 60 90 72M20 38c20 6 40 16 60 26" stroke="#86A47A" strokeWidth="0.6" fill="none" opacity="0.7" />
        <path d="M330 44C300 46 270 58 246 70 226 80 212 86 200 88H330Z" fill={`url(#${g("glenR")})`} />
        <path d="M330 56C300 58 270 68 240 80" stroke="#86A47A" strokeWidth="0.6" fill="none" opacity="0.7" />
        {pinesL.map((p, i) => (
          <Pine key={`l${i}`} x={p.x} y={p.y} h={p.h} c="#2E4E3A" lit="#4E7458" />
        ))}
        {pinesR.map((p, i) => (
          <Pine key={`r${i}`} x={p.x} y={p.y} h={p.h} c="#2E4E3A" lit="#4E7458" />
        ))}
      </L>
      <L
        d={3}
        over={
          <>
            {/* Nessie, now and then */}
            <svg x="186" y="104" width="56" height="16" overflow="hidden">
              <g className="sc-nessie sc-nessie-rest" fill="#2E4A3C">
                <path d="M4 16c0-8 4-12 8-12s6 4 6 12Z" />
                <path d="M22 16c0-6 3-9 6-9s5 3 5 9Z" />
                <path d="M37 16c0-9 2-14 6-14 3 0 5 2 5 5h-3c0-1-1-2-2-2-2 0-2 4-2 11Z" />
                <circle cx="44" cy="4.5" r="0.8" fill="#E7E6E6" />
              </g>
            </svg>
            <path className="sc-shimmer" d="M184 120q14-2 28 0" stroke="#E6EEF2" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          </>
        }
      >
        {/* Urquhart Castle on its promontory: the rock, the ruined curtain walls and the Grant Tower */}
        <path d="M-10 92C20 88 50 86 80 88 110 90 128 96 140 104 132 108 110 110 80 110H-10Z" fill="#6F9058" />
        <path d="M60 104c20-6 50-8 74-2l8 4c-20 6-50 8-80 6Z" fill={`url(#${g("rock")})`} />
        <g>
          {/* the curtain wall, broken along its top */}
          <path d="M46 98V90l3-1 2 1 2-2 3 1 2-2 2 1 3-1 2 2 3-1 2 1 3-2 2 1 3-1 2 2 3-1 2 1 3-1 2 2 2-1V98Z" fill={`url(#${g("stone")})`} />
          <path d="M50 94h2M58 93h2M66 94h2M74 93h2M82 94h2M90 93h2" stroke="#5E5448" strokeWidth="1.4" />
          {/* the gatehouse, two stumps of towers */}
          <path d="M100 100V86l2-2 2 1 2-2 3 2v15Z" fill={`url(#${g("stone")})`} />
          <path d="M112 102V90l2-1 3 1 2-1v13Z" fill={`url(#${g("stone")})`} />
          {/* the Grant Tower: five storeys, its corner turrets, one side fallen */}
          <path d="M120 104V62h16v6l-1 4 1 3-2 4 2 5V104Z" fill={`url(#${g("stone")})`} />
          <rect x="118" y="58" width="5" height="7" fill="#AE9F88" />
          <path d="M118 58l1-2 1 1 1-1 1 1 1-1v2Z" fill="#AE9F88" />
          <rect x="133" y="60" width="4" height="5" fill="#9E907A" />
          {[66, 74, 82, 90, 96].map((y, i) => (
            <rect key={y} x={i % 2 ? 128 : 123} y={y} width="2" height="3.4" rx="1" fill="#3E3630" />
          ))}
          <path d="M120 70h14M120 78h14M120 86h14M120 94h14" stroke="#6E6252" strokeWidth="0.5" />
          <path d="M133 62v42" stroke="#5E5448" strokeWidth="1.6" opacity="0.4" />
        </g>
        <CastShadow x={90} y={110} w={80} h={6} />
        {/* the castle in the water */}
        <g opacity="0.25" transform="translate(0 208) scale(1 -1)">
          <path d="M120 104V62h16v6l-1 4 1 3-2 4 2 5V104Z" fill="#3E4A50" />
        </g>
        {/* a little boat with a red sail on the loch */}
        <g className="sc-bob" style={{ animationDelay: "-2s" }}>
          <path d="M252 114h12l-2 3h-8Z" fill="#E9E4D8" />
          <path d="M258 113V102" stroke="#4A3A2A" strokeWidth="0.5" />
          <path d="M258.4 102.6l5 9.6h-5Z" fill="#B7503A" />
        </g>
      </L>
      <L d={4}>
        {/* the near shore: moorland with heather, rocks and thistles */}
        <path d="M-10 124C30 118 80 118 130 124 170 128 220 126 260 120 290 116 314 116 330 118V160H-10Z" fill={`url(#${g("moor")})`} />
        <path d="M-10 124C30 118 80 118 130 124 170 128 220 126 260 120 290 116 314 116 330 118" stroke="#A3B26E" strokeWidth="1" fill="none" />
        {/* rocks at the water's edge */}
        <path d="M150 130c2-4 6-6 10-6s8 2 10 6Z" fill={`url(#${g("rock")})`} />
        <path d="M168 130c1-3 4-4 7-4s5 1 6 4Z" fill={`url(#${g("rock")})`} />
        {/* heather in bloom: low clumps of stems with purple tips */}
        {[[10, 134], [30, 140], [58, 132], [90, 150], [120, 136], [200, 140], [232, 134], [300, 136], [312, 146], [252, 148], [40, 152], [140, 150], [176, 146]].map(([x, y], i) => {
          const w = 7 + (i % 3) * 2;
          let stems = "";
          let tips = "";
          for (let k = 0; k <= w; k += 1.4) {
            const hh = 3 + Math.sin(k * 1.7 + i) * 1.2 + (1 - Math.abs(k - w / 2) / (w / 2)) * 2;
            stems += `M${(x - w / 2 + k).toFixed(1)} ${y}l${((k - w / 2) * 0.12).toFixed(2)} -${hh.toFixed(1)}`;
            tips += `M${(x - w / 2 + k + (k - w / 2) * 0.12).toFixed(1)} ${(y - hh).toFixed(1)}v1.6`;
          }
          return (
            <g key={i}>
              <ellipse cx={x} cy={y} rx={w / 2 + 1} ry="1.4" fill="#3E4A2A" opacity="0.5" />
              <path d={stems} stroke="#4E5A32" strokeWidth="0.6" />
              <path d={tips} stroke={i % 2 ? "#A57AB6" : "#8E5EA4"} strokeWidth="1.3" strokeLinecap="round" />
            </g>
          );
        })}
        {/* a silver birch */}
        <g>
          <path d="M276 144c0-10 1-24 3-36" stroke="#F1EEE6" strokeWidth="2.4" fill="none" />
          <path d="M276.4 136h1.6M276.6 128h1.8M277.2 120h1.6M277.8 114h1.6" stroke="#3E3A36" strokeWidth="0.7" />
          {[[279, 104, 7], [272, 110, 5], [286, 110, 5], [280, 96, 5]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#9CB86A" : "#B6C97A"} />
          ))}
          <CastShadow x={278} y={144} w={14} h={22} />
        </g>
        <CastShadow x={86} y={146} w={34} h={14} />
        <HighlandCow x={84} y={140} s={1.05} />
        {/* thistles */}
        {[[214, 152], [226, 156], [20, 156]].map(([x, y], i) => (
          <g key={i}>
            <path d={`M${x} ${y + 6}v-10M${x} ${y}l-3-2M${x} ${y - 2}l3-2`} stroke="#4E6E3A" strokeWidth="0.8" />
            <path d={`M${x - 1.6} ${y - 4}h3.2l-0.4 2h-2.4Z`} fill="#5E8040" />
            <path d={`M${x - 1.8} ${y - 4}l0.6-3h2.4l0.6 3Z`} fill="#8E5AA8" />
          </g>
        ))}
      </L>
      <L d={5}>
        <Birds y={28} delay={-2} />
      </L>
    </g>
  );
}
