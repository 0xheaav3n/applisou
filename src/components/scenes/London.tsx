"use client";

import { CastShadow, MistBank, SkyWash, useLight } from "../SceneLight";
import {
  Birds,
  Cloud,
  Far,
  L,
  LG,
  RG,
  Sun,
  Tree,
  Water,
  Windows,
  type SceneProps,
} from "./kit";

/** One of Tower Bridge's Gothic towers: stone, tall arched openings, four corner turrets and their pointed roofs. */
function BridgeTower({ g, x }: { g: (k: string) => string; x: number }) {
  return (
    <g>
      <rect
        x={x}
        y="34"
        width="20"
        height="64"
        fill={`url(#${g("portland")})`}
      />
      <rect
        x={x + 14}
        y="34"
        width="6"
        height="64"
        fill="#8C8172"
        opacity="0.35"
      />
      {/* the tall Gothic opening where the road passes */}
      <path d={`M${x + 5} 98V80a5 6 0 0 1 10 0V98Z`} fill="#4A4F58" />
      {[44, 56, 66].map((y) => (
        <g key={y}>
          <rect x={x + 4} y={y} width="3" height="7" rx="1.5" fill="#4A4F58" />
          <rect x={x + 13} y={y} width="3" height="7" rx="1.5" fill="#4A4F58" />
        </g>
      ))}
      <path d={`M${x} 52h20M${x} 76h20`} stroke="#A89D8C" strokeWidth="0.8" />
      {/* the four turrets and the central spire */}
      {[x - 1, x + 15].map((tx) => (
        <g key={tx}>
          <rect x={tx} y="26" width="6" height="10" fill="#D2C7B6" />
          <path d={`M${tx - 0.6} 26l3.6-8 3.6 8Z`} fill="#56606A" />
          <path d={`M${tx + 3} 18v-3`} stroke="#C9A65C" strokeWidth="0.6" />
        </g>
      ))}
      <path d={`M${x + 4} 34l6-14 6 14Z`} fill="#5E6872" />
      <path d={`M${x + 10} 20v-4`} stroke="#C9A65C" strokeWidth="0.7" />
      <circle cx={x + 10} cy="15.4" r="0.8" fill="#C9A65C" />
    </g>
  );
}

/**
 * London from the South Bank at the Pool of London: Tower Bridge with its two Gothic towers, its blue
 * walkways and chains, the Tower of London and the White Tower with its four lead cupolas, the City
 * behind (St Paul's dome, the Gherkin, the Walkie-Talkie), the Thames with a river bus, a red bus on the
 * bridge, and on the bank a red telephone box, a plane tree and the river wall.
 */
export function London({ g }: SceneProps) {
  const lit = useLight();
  const evening = lit && lit.phase !== "day";
  const blue = "#6E9CC4";
  return (
    <g>
      <LG
        id={g("sky")}
        stops={[
          ["0", "#A3C2D8"],
          ["0.55", "#E0E4E2"],
          ["1", "#F6DEB8"],
        ]}
      />
      <LG
        id={g("portland")}
        stops={[
          ["0", "#E3D9C8"],
          ["1", "#BFB2A0"],
        ]}
        x2="1"
        y2="0"
      />
      <LG
        id={g("white")}
        stops={[
          ["0", "#E8E1D2"],
          ["1", "#C2B8A6"],
        ]}
        x2="1"
        y2="0"
      />
      <LG
        id={g("wall")}
        stops={[
          ["0", "#CDBFA8"],
          ["1", "#A69885"],
        ]}
      />
      <LG
        id={g("bank")}
        stops={[
          ["0", "#B9AE9C"],
          ["1", "#8C8170"],
        ]}
      />
      <clipPath id={g("deck")}>
        <rect x="140" y="80" width="190" height="14" />
      </clipPath>
      <RG
        id={g("lamp")}
        stops={[
          ["0", "#FFE2A8", 0.85],
          ["0.4", "#FFD58A", 0.3],
          ["1", "#FFD58A", 0],
        ]}
      />
      <rect width="320" height="160" fill={`url(#${g("sky")})`} />
      <SkyWash />
      <L d={1}>
        <Sun g={g} cx={166} cy={60} r={11} core="#FFEFC8" glow="#FFD28A" />
        <Cloud x={70} y={18} s={0.9} delay={-4} />
        <Cloud x={262} y={12} s={0.7} delay={-9} />
        <Cloud x={300} y={40} s={0.5} delay={-2} />
      </L>
      <L
        d={1}
        under={
          <Water
            g={g}
            y={100}
            top="#8FA9AE"
            bottom="#4E6E78"
            path={40}
            lines={[
              [150, 108, 22],
              [190, 116, 26],
              [120, 124, 30],
              [230, 128, 22],
              [170, 136, 28],
            ]}
          />
        }
      >
        <Far>
          {/* the City: St Paul's dome, the Gherkin, the Walkie-Talkie and other towers */}
          <g fill="#AFB3B4">
            <rect x="-6" y="70" width="18" height="22" />
            <rect x="14" y="62" width="10" height="30" />
            <path d="M26 92V70h16v22Z" />
            <rect x="30" y="56" width="10" height="14" />
            <path d="M28 56a7 8 0 0 1 14 0Z" />
            <path d="M35 48v-4M34 45h2" stroke="#AFB3B4" strokeWidth="0.8" />
            <circle cx="35" cy="48.4" r="1.4" />
            <rect x="44" y="66" width="12" height="26" />
            <path d="M124 92V54c0-6 3-8 6-8h6c3 0 6 2 6 8v38Z" />
            <path d="M150 92V50c0-10 4-16 8-16s8 6 8 16v42Z" />
            <rect x="170" y="62" width="12" height="30" />
            <rect x="186" y="56" width="8" height="36" />
            <rect x="290" y="66" width="14" height="26" />
            <rect x="306" y="58" width="10" height="34" />
          </g>
          <path
            d="M152 42l12 6M151 52l14 6M150 62l16 6M150 72l16 6"
            stroke="#9EA3A4"
            strokeWidth="0.5"
          />
        </Far>
      </L>
      <MistBank y={84} h={12} delay={-6} opacity={0.7} />
      <L
        d={2}
        over={
          <>
            <path
              className="sc-shimmer"
              d="M60 112q14-3 28 0M200 118q12-3 24 0"
              stroke="#E6EEEE"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
            />
            {/* a red double-decker crossing the bridge */}
            <g clipPath={`url(#${g("deck")})`}>
              <g className="sc-drive" style={{ animationDuration: "22s" }}>
                <g transform="translate(200 0)">
                  <rect
                    x="0"
                    y="85"
                    width="13"
                    height="7"
                    rx="1"
                    fill="#C8302A"
                  />
                  <path
                    d="M1 86.6h11M1 89.4h11"
                    stroke="#F4E9D8"
                    strokeWidth="0.9"
                    strokeDasharray="1.8 0.6"
                  />
                  <circle cx="3" cy="92.4" r="1" fill="#1E1E22" />
                  <circle cx="10" cy="92.4" r="1" fill="#1E1E22" />
                </g>
              </g>
            </g>
          </>
        }
      >
        {/* the Tower of London: curtain walls, round towers, the White Tower and its cupolas */}
        <g>
          <rect
            x="54"
            y="84"
            width="96"
            height="16"
            fill={`url(#${g("wall")})`}
          />
          <path
            d="M54 84h96"
            stroke="#8C7E6A"
            strokeWidth="1.6"
            strokeDasharray="1.6 1.2"
          />
          {[56, 92, 128, 146].map((x) => (
            <g key={x}>
              <rect x={x - 5} y="78" width="10" height="22" fill="#C2B49E" />
              <path
                d={`M${x - 5} 78h10`}
                stroke="#8C7E6A"
                strokeWidth="1.6"
                strokeDasharray="1.4 1.2"
              />
              <rect x={x - 0.8} y="84" width="1.6" height="4" fill="#5E5A54" />
            </g>
          ))}
          <rect
            x="78"
            y="48"
            width="36"
            height="38"
            fill={`url(#${g("white")})`}
          />
          <path
            d="M78 48h36"
            stroke="#9C917E"
            strokeWidth="1.6"
            strokeDasharray="1.6 1.2"
          />
          <Windows
            x={82}
            y={56}
            cols={5}
            rows={3}
            w={2.4}
            h={4}
            gx={6.6}
            gy={9}
            fill="#5E5A54"
          />
          {[
            [76, 40],
            [110, 40],
          ].map(([x, y], i) => (
            <g key={i}>
              <rect x={x} y={y + 4} width="6" height="6" fill="#E3DCCB" />
              <path
                d={`M${x - 0.4} ${y + 4}c0-4 1.6-6 3.4-6s3.4 2 3.4 6Z`}
                fill="#6E7A84"
              />
              <path
                d={`M${x + 3} ${y - 2}v-3`}
                stroke="#C9A65C"
                strokeWidth="0.6"
              />
            </g>
          ))}
          <path d="M96 48V40" stroke="#4E555E" strokeWidth="0.5" />
          <path d="M96 40h5v3h-5Z" fill="#C8302A" />
          <Tree x={66} y={84} r={5} />
          <Tree x={140} y={84} r={4.6} />
        </g>
        {/* Tower Bridge: the approach chains, the two towers, the walkways and the bascules */}
        <path
          d="M150 92C162 86 176 70 186 54"
          stroke={blue}
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M150 92C162 86 176 70 186 54"
          stroke="#F1EEE6"
          strokeWidth="0.5"
          fill="none"
          strokeDasharray="2 2"
        />
        <path
          d="M262 54C272 70 286 84 330 90"
          stroke={blue}
          strokeWidth="1.6"
          fill="none"
        />
        <path
          d="M262 54C272 70 286 84 330 90"
          stroke="#F1EEE6"
          strokeWidth="0.5"
          fill="none"
          strokeDasharray="2 2"
        />
        {[
          [156, 92, 89],
          [166, 92, 81],
          [176, 92, 70],
          [276, 92, 70],
          [290, 92, 80],
          [306, 92, 87],
        ].map(([x, y2, y1], i) => (
          <path
            key={i}
            d={`M${x} ${y1}V${y2}`}
            stroke={blue}
            strokeWidth="0.6"
          />
        ))}
        <rect x="140" y="92" width="190" height="4" fill={blue} />
        <path d="M140 96h190" stroke="#3E6080" strokeWidth="0.8" />
        {/* the high-level walkways between the towers */}
        <rect x="200" y="38" width="48" height="4" fill={blue} />
        <rect x="200" y="44" width="48" height="2.6" fill={blue} />
        <path
          d="M200 40h48M204 38v8.6M212 38v8.6M220 38v8.6M228 38v8.6M236 38v8.6M244 38v8.6"
          stroke="#3E6080"
          strokeWidth="0.4"
        />
        <BridgeTower g={g} x={182} />
        <BridgeTower g={g} x={246} />
        {/* the piers in the river */}
        <path d="M180 98h24l2 4h-28ZM244 98h24l2 4h-28Z" fill="#8C8170" />
      </L>
      <L
        d={3}
        over={
          <g
            className="sc-drive"
            style={{ animationDuration: "30s", animationDelay: "-12s" }}
          >
            {/* a river bus on the Thames, and its wake */}
            <g transform="translate(130 0)">
              <path d="M-14 124h30l-3 4H-12Z" fill="#E9E6DE" />
              <path d="M-10 120h22v4h-22Z" fill="#2E4E7A" />
              <path
                d="M-9 121h20"
                stroke="#BFD6E6"
                strokeWidth="1.2"
                strokeDasharray="2 1"
              />
              <path
                d="M-26 128c4-1 8-1 12 0"
                stroke="#F4F6F4"
                strokeWidth="0.8"
                fill="none"
              />
            </g>
          </g>
        }
      />
      <L
        d={4}
        over={
          evening && (
            <circle
              className="sc-glow"
              cx="52"
              cy="122"
              r="9"
              fill={`url(#${g("lamp")})`}
            />
          )
        }
      >
        {/* the South Bank: the river wall, the promenade, a plane tree, a lamp and a red telephone box */}
        <path d="M-10 136H330V160H-10Z" fill={`url(#${g("bank")})`} />
        <path d="M-10 136H330" stroke="#D8CFBF" strokeWidth="1.4" />
        <path d="M-10 142H330M-10 150H330" stroke="#7A705F" strokeWidth="0.5" />
        <g stroke="#2E3740" strokeWidth="0.8">
          <path d="M-10 129h340M-10 132.4h340" />
          {Array.from({ length: 35 }, (_, i) => -8 + i * 10).map((x) => (
            <path key={x} d={`M${x} 136v-8`} />
          ))}
        </g>
        <g>
          <path d="M52 146V124" stroke="#2E3740" strokeWidth="1.4" />
          <path d="M49.6 124h4.8l-0.8-3h-3.2Z" fill="#2E3740" />
          <rect
            x="50.6"
            y="117.6"
            width="2.8"
            height="3.4"
            fill={evening ? "#FFD58A" : "#E6EEF0"}
          />
          <path d="M50 117.6h4l-2-2Z" fill="#2E3740" />
        </g>
        <g>
          <rect x="254" y="118" width="11" height="26" fill="#C8302A" />
          <path d="M253 118a6.5 3 0 0 1 13 0Z" fill="#B0271F" />
          <rect x="255.6" y="121" width="7.8" height="2.2" fill="#F4E9D8" />
          <Windows
            x={256}
            y={125}
            cols={3}
            rows={4}
            w={1.8}
            h={3}
            gx={2.4}
            gy={4.2}
            fill="#5E2A26"
          />
          <CastShadow x={259.5} y={144} w={12} h={14} />
        </g>
        <g>
          <path
            d="M296 146c0-10 1-20 3-28"
            stroke="#6A5A48"
            strokeWidth="3"
            fill="none"
          />
          <Tree
            x={298}
            y={124}
            r={10}
            c="#6C9A56"
            lit="#9DC07E"
            dark="#4E7A40"
            trunk="#6A5A48"
          />
          <CastShadow x={298} y={146} w={20} h={24} />
        </g>
        {/* a couple walking along the river */}
        <g fill="#3A3448">
          <path d="M150 146l1-6h2.4l1 6M151 140l0.4-7h2l0.4 7Z" />
          <circle cx="152.4" cy="131.6" r="1.2" />
          <path
            d="M160 146l1-6h2.4l1 6M161 140l0.4-7h2l0.4 7Z"
            fill="#7A3A4A"
          />
          <circle cx="162.4" cy="131.6" r="1.2" />
        </g>
      </L>
      <L d={5}>
        <Birds y={30} delay={-2} />
      </L>
    </g>
  );
}
