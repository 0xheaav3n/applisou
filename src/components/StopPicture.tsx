/**
 * A tiny picture for each stop of the journey, drawn in a 24 × 24 box, for the map's medallions.
 * Plain shapes only: each is meant to read at about 30 px.
 */
export function StopPicture({ id }: { id: string }) {
  switch (id) {
    case "bretagne": // a granite house with a slate roof, and the hedge in front
      return (
        <g>
          <rect x="0" y="17" width="24" height="7" fill="#8dbb6c" />
          <rect x="5" y="10" width="14" height="9" fill="#d8cdb8" stroke="#8a7e6a" strokeWidth="0.6" />
          <path d="M3.5 11 L12 4.5 L20.5 11 Z" fill="#4b5563" />
          <rect x="15.5" y="4.5" width="2" height="4" fill="#8a7e6a" />
          <rect x="10.5" y="13.5" width="3" height="5.5" rx="0.4" fill="#3d6aa0" />
          <rect x="6.5" y="12.5" width="2.6" height="2.4" fill="#f4e7b5" />
          <rect x="15" y="12.5" width="2.6" height="2.4" fill="#f4e7b5" />
          <path d="M0 20 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 q3 -3 6 0 V24 H0Z" fill="#5f9a4e" />
        </g>
      );
    case "gilford": // a red stable with its white cross-braced door
      return (
        <g>
          <rect x="0" y="18" width="24" height="6" fill="#8dbb6c" />
          <path d="M4 19 V10 L12 5 L20 10 V19 Z" fill="#c0463b" />
          <path d="M3 10.5 L12 4.5 L21 10.5" fill="none" stroke="#5a3a2a" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="9" y="11.5" width="6" height="7.5" fill="#f6efe2" />
          <path d="M9 11.5 L15 19 M15 11.5 L9 19" stroke="#c0463b" strokeWidth="1" />
          <circle cx="12" cy="8.3" r="1.1" fill="#f6efe2" />
        </g>
      );
    case "belfast": // the two yellow shipyard cranes over the water
      return (
        <g>
          <rect x="0" y="18" width="24" height="6" fill="#5b8fb0" />
          {[3, 13].map((x) => (
            <g key={x} fill="#e8b928">
              <rect x={x} y="6" width="1.6" height="12.5" />
              <rect x={x + 6} y="6" width="1.6" height="12.5" />
              <rect x={x - 1} y="4.5" width="9.6" height="2.4" />
            </g>
          ))}
          <path d="M0 20.5 h24" stroke="#b8d6e6" strokeWidth="0.7" strokeDasharray="2 2" />
        </g>
      );
    case "w1": // high cliffs over the Atlantic
      return (
        <g>
          <rect x="0" y="15" width="24" height="9" fill="#4f8fb0" />
          <path d="M0 8 Q8 6 14 7 L15 11 L13 15 L14 24 H0Z" fill="#8a6a4a" />
          <path d="M0 8 Q8 6 14 7 L14.5 8.6 Q7 8 0 10Z" fill="#7cb85e" />
          <path d="M4 12 l1 6 M8 11 l1.2 7 M11 10.5 l0.6 6" stroke="#6a4e36" strokeWidth="0.7" />
          <path d="M16 18 q2 -1.5 4 0 M18 21 q2 -1.5 4 0" stroke="#d8edf5" strokeWidth="0.8" fill="none" strokeLinecap="round" />
        </g>
      );
    case "cork": // a row of brightly painted houses
      return (
        <g>
          <rect x="0" y="19" width="24" height="5" fill="#7a7f86" />
          {[
            [1.5, "#e2725b", 9],
            [7.5, "#f2c14e", 7],
            [13.5, "#4f9fa6", 8.5],
            [19.5, "#c06c9a", 7.5],
          ].map(([x, c, top]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y={Number(top)} width="5.6" height={19 - Number(top)} fill={String(c)} />
              <rect x={Number(x)} y={Number(top) - 1} width="5.6" height="1.4" fill="#4b5563" />
              <rect x={Number(x) + 1.7} y={Number(top) + 2.5} width="2.2" height="2.2" fill="#fff7e0" />
              <rect x={Number(x) + 1.7} y="15" width="2.2" height="4" fill="#4b3b2c" />
            </g>
          ))}
        </g>
      );
    case "wales": // a castle tower with its battlements and a red flag
      return (
        <g>
          <rect x="0" y="19" width="24" height="5" fill="#8dbb6c" />
          <path d="M7 20 V9 H8.6 V7.5 H10.4 V9 H13.6 V7.5 H15.4 V9 H17 V20 Z" fill="#a8a294" stroke="#7a7466" strokeWidth="0.6" />
          <path d="M10.5 20 V16 a1.5 1.5 0 0 1 3 0 V20Z" fill="#4b3b2c" />
          <rect x="11.2" y="11" width="1.6" height="2.6" fill="#4b3b2c" />
          <path d="M12 7.5 V2.5" stroke="#4b3b2c" strokeWidth="0.7" />
          <path d="M12 2.5 h4.5 l-1.3 1.3 l1.3 1.3 H12Z" fill="#c8102e" />
        </g>
      );
    case "w2": // a tin-mine engine house and its chimney above the sea
      return (
        <g>
          <rect x="0" y="16" width="24" height="8" fill="#4f8fb0" />
          <path d="M0 13 Q10 11 18 13 L20 24 H0Z" fill="#8dbb6c" />
          <rect x="5" y="8" width="8" height="8" fill="#9a9182" stroke="#6f675a" strokeWidth="0.6" />
          <path d="M4.5 8.4 L9 5 L13.5 8.4Z" fill="#6f675a" />
          <rect x="13" y="2.5" width="2.2" height="13.5" fill="#7d7466" />
          <rect x="12.6" y="2" width="3" height="1.2" fill="#5a5246" />
          <path d="M8 10.5 a1 1 0 0 1 2 0 V13 H8Z" fill="#3d362e" />
        </g>
      );
    case "w3": // a tall clock tower
      return (
        <g>
          <rect x="0" y="20" width="24" height="4" fill="#7a7f86" />
          <rect x="9.5" y="8" width="5" height="12" fill="#d8b878" stroke="#9a7a3e" strokeWidth="0.5" />
          <rect x="8.8" y="7" width="6.4" height="2" fill="#b8954f" />
          <path d="M9.5 7 L12 1.5 L14.5 7Z" fill="#4f5d6b" />
          <circle cx="12" cy="10.8" r="1.9" fill="#fffaf0" stroke="#4b3b2c" strokeWidth="0.5" />
          <path d="M12 10.8 V9.6 M12 10.8 h0.9" stroke="#4b3b2c" strokeWidth="0.45" strokeLinecap="round" />
          <path d="M10.6 14 v5 M13.4 14 v5" stroke="#9a7a3e" strokeWidth="0.5" />
        </g>
      );
    case "scotland": // mountains with heather over a loch
      return (
        <g>
          <path d="M0 17 L7 6 L12 12 L16 7.5 L24 17 Z" fill="#7d8aa0" />
          <path d="M7 6 L9.2 9.4 L7.6 9 L5.6 10Z M16 7.5 L17.8 10 L16.2 9.6 L14.8 10Z" fill="#f4f1ea" />
          <path d="M0 15 Q6 13 12 15.5 T24 15 V18 H0Z" fill="#8a5a8c" />
          <rect x="0" y="18" width="24" height="6" fill="#5b8fb0" />
          <path d="M3 20.5 h5 M13 21.5 h6" stroke="#cfe3ee" strokeWidth="0.7" strokeLinecap="round" />
        </g>
      );
    case "w4": // a cypress in the bayou, hung with moss
      return (
        <g>
          <rect x="0" y="17" width="24" height="7" fill="#5f8a6e" />
          <path d="M10.5 18 V9 M13.5 18 V9" stroke="#6a4e36" strokeWidth="1.4" />
          <path d="M9 18.5 l1.5 -2 l1.5 2 l1.5 -2 l1.5 2" stroke="#6a4e36" strokeWidth="1" fill="none" />
          <ellipse cx="12" cy="7" rx="8" ry="4" fill="#4f7d45" />
          <path d="M6 8 v4 M9 9 v5 M15 9 v4.5 M18 8 v3.5" stroke="#9ab08a" strokeWidth="0.8" strokeLinecap="round" />
          <path d="M2 21 h5 M16 22 h5" stroke="#9cc2a8" strokeWidth="0.7" strokeLinecap="round" />
        </g>
      );
    case "w5": // a palm tree on the beach, and the low sun
      return (
        <g>
          <circle cx="18" cy="9" r="3.6" fill="#f6a84a" />
          <rect x="0" y="16" width="24" height="4" fill="#4f9fc0" />
          <rect x="0" y="20" width="24" height="4" fill="#efd39a" />
          <path d="M9 21 Q10 13 12.5 7" stroke="#8a6a4a" strokeWidth="1.3" fill="none" />
          <path d="M12.5 7 q-5 -2 -8 1.5 M12.5 7 q-2 -4 -6.5 -3.5 M12.5 7 q3 -3.5 7 -2 M12.5 7 q4.5 0 6 3.5 M12.5 7 q-1 3 -3.5 4.5" stroke="#3f8a4a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
      );
    default:
      return <circle cx="12" cy="12" r="6" fill="#8dbb6c" />;
  }
}
