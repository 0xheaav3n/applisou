"use client";

import { CastShadow, MistBank, SkyWash, useLight } from "../SceneLight";
import { Birds, Cloud, Far, L, LG, RG, Sun, Tree, Water, Windows, type SceneProps } from "./kit";

const PASTEL = ["#F2B8A8", "#F4D58A", "#9ECFC6", "#C4B0DA", "#F6C9A0", "#A9C8E6", "#E7A6B8", "#CDE0A6"];

/** A French Quarter house: two storeys, tall shuttered doors, and a cast-iron gallery all along the first floor. */
function Gallery({ g, x, w, h, c }: { g: (k: string) => string; x: number; w: number; h: number; c: string }) {
  const y = 112 - h;
  const doors = Math.floor(w / 7);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={c} />
      <path d={`M${x - 1} ${y}h${w + 2}v2.4h-${w + 2}Z`} fill="#F7F1E6" />
      {/* the tall doors and their green shutters, upstairs and down */}
      {Array.from({ length: doors }, (_, i) => {
        const dx = x + 3 + i * ((w - 6) / doors);
        return (
          <g key={i}>
            <rect x={dx} y={y + 5} width="2.8" height="8" fill="#3E4A4C" />
            <rect x={dx - 1.2} y={y + 5} width="1.1" height="8" fill="#3F7A5A" />
            <rect x={dx + 2.9} y={y + 5} width="1.1" height="8" fill="#3F7A5A" />
            <rect x={dx} y={y + h - 11} width="2.8" height="11" fill="#3E4A4C" />
            <rect x={dx - 1.2} y={y + h - 11} width="1.1" height="11" fill="#3F7A5A" />
            <rect x={dx + 2.9} y={y + h - 11} width="1.1" height="11" fill="#3F7A5A" />
          </g>
        );
      })}
      {/* the gallery: floor, lace railing, slender columns and its roof */}
      <rect x={x - 2} y={y + 13} width={w + 4} height="1.4" fill="#2A2A2E" />
      <rect x={x - 2} y={y + 9.4} width={w + 4} height="3.6" fill={`url(#${g("lace")})`} />
      <path d={`M${x - 2} ${y + 9.4}h${w + 4}`} stroke="#2A2A2E" strokeWidth="0.6" />
      <path d={`M${x - 2} ${y + 3}h${w + 4}l-1-1.4h-${w + 2}Z`} fill="#2A2A2E" />
      {Array.from({ length: doors + 1 }, (_, i) => (
        <path key={i} d={`M${x - 1.6 + i * ((w + 3.2) / doors)} ${y + 3}V${112}`} stroke="#2A2A2E" strokeWidth="0.6" />
      ))}
      {/* hanging ferns */}
      {Array.from({ length: doors }, (_, i) => (
        <ellipse key={i} cx={x + 1.6 + (i + 0.5) * ((w - 3.2) / doors)} cy={y + 5.4} rx="1.6" ry="1.4" fill="#5E9A4A" />
      ))}
    </g>
  );
}

/**
 * New Orleans: St Louis Cathedral and its three spires over Jackson Square, the red-brick Pontalba
 * Buildings, a row of French Quarter houses with their lacy cast-iron galleries, a stern-wheel steamboat
 * on the Mississippi, a live oak dripping with Spanish moss, and gas lamps along the riverwalk.
 */
export function Louisiana({ g }: SceneProps) {
  const lit = useLight();
  const evening = lit && lit.phase !== "day";
  const row = [
    { x: 160, w: 26, h: 30 },
    { x: 187, w: 22, h: 27 },
    { x: 210, w: 28, h: 32 },
    { x: 239, w: 22, h: 28 },
    { x: 262, w: 26, h: 31 },
    { x: 289, w: 24, h: 27 },
    { x: 314, w: 20, h: 30 },
  ];
  return (
    <g>
      <LG id={g("sky")} stops={[["0", "#9DC0D8"], ["0.5", "#E8E2D2"], ["1", "#F8D4A8"]]} />
      <LG id={g("white")} stops={[["0", "#FBF7EE"], ["1", "#DDD4C4"]]} x2="1" y2="0" />
      <LG id={g("brick")} stops={[["0", "#B2614A"], ["1", "#8A4434"]]} x2="1" y2="0" />
      <LG id={g("slate")} stops={[["0", "#5A6470"], ["1", "#3E4650"]]} />
      <LG id={g("oak")} stops={[["0", "#5E7E4A"], ["1", "#3E5A34"]]} />
      <RG id={g("lamp")} stops={[["0", "#FFE2A8", 0.85], ["0.4", "#FFD58A", 0.3], ["1", "#FFD58A", 0]]} />
      <pattern id={g("lace")} width="3" height="3.6" patternUnits="userSpaceOnUse">
        <path d="M0 0v3.6M1.5 0.6a0.9 0.9 0 1 0 0.01 0M1.5 2.2v1.4" stroke="#2A2A2E" strokeWidth="0.35" fill="none" />
      </pattern>
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={134} cy={60} r={12} core="#FFEDC0" glow="#FFC98A" />
        <Cloud x={220} y={20} s={1} delay={-3} />
        <Cloud x={50} y={14} s={0.7} delay={-8} />
        <Cloud x={300} y={36} s={0.55} delay={-12} />
      </L>
      <L d={1} under={<Water g={g} y={112} top="#A8977A" bottom="#5E5A4A" glint="#FFE3B0" path={40} lines={[[100, 120, 22], [140, 128, 30], [60, 136, 24], [180, 142, 26], [120, 150, 30]]} />}>
        <Far>
          {/* the towers of the business district, hazy beyond the Quarter */}
          <g fill="#B8B4AE">
            <rect x="196" y="54" width="12" height="40" />
            <rect x="210" y="44" width="10" height="50" />
            <path d="M222 94V52l6-6 6 6v42Z" />
            <rect x="240" y="60" width="14" height="34" />
            <rect x="258" y="50" width="9" height="44" />
            <rect x="284" y="62" width="16" height="32" />
          </g>
        </Far>
      </L>
      <MistBank y={88} h={10} delay={-6} opacity={0.6} />
      <L
        d={2}
        over={
          evening && (
            <g fill="#FFD9A0" transform="translate(30 0)">
              {[[104, 80], [116, 86], [128, 80], [140, 86]].map(([x, y], i) => (
                <rect key={i} className="sc-flicker" style={{ animationDelay: `${-i * 0.7}s` }} x={x} y={y} width="1.8" height="2.6" />
              ))}
            </g>
          )
        }
      >
        <g transform="translate(30 0)">
        <path d="M-40 98H160V114H-40Z" fill="#7E9E62" />
        {/* the Pontalba Buildings: red brick, four storeys, their galleries */}
        <g>
          <rect x="96" y="74" width="62" height="26" fill={`url(#${g("brick")})`} />
          <path d="M95 74h64" stroke="#5A3028" strokeWidth="1.4" />
          <Windows x={99} y={78} cols={13} rows={3} w={1.8} h={3.4} gx={4.6} gy={6.4} fill="#3E2E2A" />
          <path d="M96 84h62M96 90.4h62" stroke="#2A2A2E" strokeWidth="0.8" />
          <path d="M96 83h62M96 89.4h62" stroke="#2A2A2E" strokeWidth="0.4" strokeDasharray="0.4 1" />
        </g>
        {/* St Louis Cathedral: white facade, three spires, the tallest with its clock */}
        <g>
          <rect x="30" y="58" width="60" height="42" fill={`url(#${g("white")})`} />
          <path d="M30 58h60" stroke="#C9BFAE" strokeWidth="1" />
          <path d="M30 72h60M30 86h60" stroke="#D2C8B6" strokeWidth="0.6" />
          {/* the two side towers and their spires */}
          {[30, 78].map((x) => (
            <g key={x}>
              <rect x={x} y="44" width="12" height="16" fill={`url(#${g("white")})`} />
              <rect x={x + 4.6} y="48" width="2.8" height="7" rx="1.4" fill="#4C5560" />
              <path d={`M${x - 0.6} 44l6.6-18 6.6 18Z`} fill={`url(#${g("slate")})`} />
              <path d={`M${x + 6} 26v-4M${x + 4.8} 23.2h2.4`} stroke="#6E7580" strokeWidth="0.6" />
            </g>
          ))}
          {/* the central tower, its clock and its taller spire */}
          <rect x="50" y="38" width="20" height="22" fill={`url(#${g("white")})`} />
          <circle cx="60" cy="46" r="4" fill="#F7F3EA" stroke="#4C5560" strokeWidth="0.8" />
          <path d="M60 46v-2.6M60 46l1.8 1" stroke="#2A2A2E" strokeWidth="0.6" />
          <rect x="57" y="52" width="6" height="6" rx="3" fill="#4C5560" />
          <path d="M49 38l11-26 11 26Z" fill={`url(#${g("slate")})`} />
          <path d="M60 12V6M58.4 8h3.2" stroke="#6E7580" strokeWidth="0.7" />
          {/* the doors and the columns of the porch */}
          {[38, 54, 70].map((x) => (
            <path key={x} d={`M${x} 100v-11a4 4 0 0 1 8 0v11Z`} fill="#4C5560" />
          ))}
          {[35, 51, 67, 83].map((x) => (
            <rect key={x} x={x} y="84" width="2" height="16" fill="#EDE6D8" />
          ))}
        </g>
        {/* Jackson Square: its trees and the iron fence */}
        {[[-30, 104, 7], [-14, 106, 6], [6, 104, 7], [24, 106, 6], [96, 106, 6], [114, 104, 7], [140, 106, 6]].map(([x, y, r], i) => (
          <Tree key={i} x={x} y={y} r={r} c="#5E8A4A" lit="#8FB36E" dark="#3E6436" />
        ))}
        <path d="M-40 108H160" stroke="#2A2A2E" strokeWidth="0.6" />
        <path d="M-40 110H160" stroke="#2A2A2E" strokeWidth="0.6" strokeDasharray="0.5 1.5" />
        <CastShadow x={60} y={100} w={60} h={8} />
        </g>
      </L>
      <L
        d={3}
        over={
          evening && (
            <g>
              {row.map((b, i) => (
                <rect key={i} className="sc-flicker" style={{ animationDelay: `${-i * 0.5}s` }} x={b.x + 3} y={112 - b.h + 5} width="2.8" height="4" fill="#FFD9A0" opacity="0.9" />
              ))}
            </g>
          )
        }
      >
        {/* the French Quarter: pastel houses with their cast-iron galleries */}
        {row.map((b, i) => (
          <Gallery key={i} g={g} x={b.x} w={b.w} h={b.h} c={PASTEL[i % PASTEL.length]} />
        ))}
        {/* the riverwalk */}
        <rect x="-10" y="112" width="340" height="4" fill="#B9AA8E" />
        <path d="M-10 112h340" stroke="#E2D6BE" strokeWidth="0.8" />
        <CastShadow x={240} y={116} w={170} h={6} />
      </L>
      <L
        d={4}
        over={
          <>
            {/* the steamboat's paddlewheel turning, and a puff from each stack */}
            <g className="sc-spin-fast" style={{ animationDuration: "6s" }}>
              <circle cx="96" cy="128" r="7" fill="none" stroke="#C8302A" strokeWidth="1.6" />
              <path d="M89 128h14M96 121v14M91 123l10 10M101 123l-10 10" stroke="#C8302A" strokeWidth="1" />
            </g>
            <circle className="sc-smoke" cx="140" cy="94" r="2.2" fill="#ECE6DC" />
            <circle className="sc-smoke" style={{ animationDelay: "-1.4s" }} cx="150" cy="94" r="2.2" fill="#ECE6DC" />
            {evening && <circle className="sc-glow" cx="306" cy="122" r="9" fill={`url(#${g("lamp")})`} />}
          </>
        }
      >
        {/* a stern-wheel steamboat on the Mississippi: white decks, red trim, twin black stacks */}
        <g>
          <path d="M98 128H196l-6 8H104Z" fill="#F7F3EA" />
          <path d="M98 128H196" stroke="#C8302A" strokeWidth="1.4" />
          <rect x="104" y="118" width="86" height="10" fill="#FBF8F0" />
          <rect x="112" y="110" width="66" height="8" fill="#FBF8F0" />
          <rect x="132" y="104" width="20" height="6" fill="#FBF8F0" />
          <path d="M104 118h86M112 110h66M132 104h20" stroke="#C8302A" strokeWidth="0.9" />
          <path d="M104 121.4h86M112 113h66" stroke="#2A2A2E" strokeWidth="0.4" strokeDasharray="0.5 1.4" />
          <Windows x={107} y={122.6} cols={20} rows={1} w={2.4} h={3} gx={4.2} fill="#4C5560" />
          <Windows x={115} y={113.4} cols={15} rows={1} w={2.4} h={2.8} gx={4.2} fill="#4C5560" />
          <rect x="135" y="105.6" width="14" height="2.4" fill="#4C5560" />
          {/* the stacks and their feathered crowns */}
          {[140, 150].map((x) => (
            <g key={x}>
              <rect x={x - 1.4} y="94" width="2.8" height="16" fill="#1E1E22" />
              <path d={`M${x - 2.6} 94l1.2-2h2.8l1.2 2Z`} fill="#1E1E22" />
              <path d={`M${x - 2.4} 92l0.6-1.6M${x} 92v-2M${x + 2.4} 92l-0.6-1.6`} stroke="#1E1E22" strokeWidth="0.6" />
            </g>
          ))}
          <path d="M178 110l6-6M184 104v14" stroke="#2A2A2E" strokeWidth="0.6" />
          <path d="M184 104l6 2-6 2Z" fill="#C8302A" />
          {/* the wheel housing at the stern */}
          <path d="M88 128c0-6 3-9 8-9s8 3 8 9Z" fill="#E9E2D2" opacity="0.4" />
        </g>
        <path d="M84 137c6-1 10-1 16 0M190 137c6-1 12-1 18 0" stroke="#F4EEDE" strokeWidth="0.9" fill="none" />
        {/* the live oak on the bank, and its Spanish moss */}
        <g>
          <path d="M296 160C296 146 294 134 290 124M292 132C282 124 270 120 258 118M294 128C304 120 316 116 330 114" stroke="#4A3A2E" strokeWidth="4" fill="none" strokeLinecap="round" />
          {[[250, 114, 6], [258, 108, 7], [266, 102, 8], [276, 98, 8], [288, 96, 9], [300, 98, 8], [312, 100, 8], [324, 104, 8], [270, 112, 7], [286, 108, 8], [304, 110, 8], [320, 112, 7], [262, 116, 6]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i > 8 ? "#3E5A34" : `url(#${g("oak")})`} />
          ))}
          {[[264, 98, 4], [280, 93, 5], [296, 92, 5], [312, 95, 4], [254, 106, 3]].map(([x, y, r], i) => (
            <circle key={`l${i}`} cx={x} cy={y} r={r} fill="#86A66A" opacity="0.65" />
          ))}
          {/* the moss, hanging in grey-green strands */}
          {[248, 254, 262, 270, 278, 286, 294, 302, 310, 318, 326].map((x, i) => (
            <path key={x} className="sc-sway" style={{ animationDelay: `${-i * 0.4}s` }} d={`M${x} ${110 + (i % 3) * 2}c-1 4 1 8-0.4 ${12 + (i % 4) * 3}`} stroke="#B4BCA6" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.9" />
          ))}
          <CastShadow x={296} y={160} w={40} h={10} />
        </g>
        {/* a gas lamp on the riverwalk */}
        <g>
          <path d="M306 160V126" stroke="#1E1E22" strokeWidth="1.4" />
          <path d="M303 126h6l-1.2-4h-3.6Z" fill="#1E1E22" />
          <rect x="304.2" y="118" width="3.6" height="4" fill={evening ? "#FFD58A" : "#E6EEF0"} />
          <path d="M303.4 118h5.2l-2.6-2.4Z" fill="#1E1E22" />
        </g>
      </L>
      <L d={5}>
        <Birds y={30} delay={-3} />
      </L>
    </g>
  );
}
