import type { SVGProps } from "react";

/** Hand-tuned line icons (24px grid, rounded strokes) — original set for the app. */
const PATHS: Record<string, React.ReactNode> = {
  home: <><path d="M4 11.5 12 5l8 6.5" /><path d="M6 10v8.5a1 1 0 0 0 1 1h3.5v-5h3v5H17a1 1 0 0 0 1-1V10" /></>,
  map: <><path d="M9 5 4 7v12l5-2 6 2 5-2V5l-5 2-6-2Z" /><path d="M9 5v12M15 7v12" /></>,
  book: <><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15H7.5A2.5 2.5 0 0 0 5 20.5v-15Z" /><path d="M5 20.5A2.5 2.5 0 0 1 7.5 18H19v3H7.5" /><path d="M9 7h6" /></>,
  chat: <><path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v6a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V15h0a2.5 2.5 0 0 1-2-2.5v-6Z" /><path d="M9 9.5h6M9 12h3.5" /></>,
  trophy: <><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5.5a2.5 2.5 0 0 0 2.5 4M16 6h2.5a2.5 2.5 0 0 1-2.5 4" /><path d="M12 13v3.5M9 20h6M10 16.5h4V20h-4z" /></>,
  user: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5.5 19.5c.8-3.3 3.4-5 6.5-5s5.7 1.7 6.5 5" /></>,
  play: <path d="M8 5.5v13l10.5-6.5L8 5.5Z" />,
  pause: <><path d="M8 5v14M16 5v14" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  x: <path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" />,
  volume: <><path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></>,
  volumeOff: <><path d="M4.5 9.5h3l4.5-4v13l-4.5-4h-3z" /><path d="m16 9.5 5 5M21 9.5l-5 5" /></>,
  moon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z" />,
  sunny: <><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></>,
  turtle: <><path d="M4 14c0-3.5 3-6.5 7-6.5s7 3 7 6.5H4Z" /><path d="M18 13h1.5a1.5 1.5 0 0 0 0-3H18M7 14v2.5M15 14v2.5M9 8l2 6 2-6" /></>,
  mic: <><rect x="9" y="3.5" width="6" height="11" rx="3" /><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V20.5M9 20.5h6" /></>,
  star: <path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6L12 4Z" />,
  flame: <path d="M12 3.5c3 3 5.5 5.6 5.5 9.5a5.5 5.5 0 0 1-11 0c0-2 1-3.5 2.2-4.6.2 1.6 1 2.6 2.1 3C10.4 8.8 10.8 6 12 3.5Z" />,
  coin: <><circle cx="12" cy="12" r="7.5" /><path d="M12 8v8M14.2 9.5c-.4-.6-1.2-1-2.2-1-1.3 0-2.2.7-2.2 1.7 0 2.4 4.6 1.2 4.6 3.6 0 1-1 1.7-2.4 1.7-1 0-1.9-.4-2.3-1.1" /></>,
  lock: <><rect x="5.5" y="10.5" width="13" height="9.5" rx="2" /><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5M12 14.5v2" /></>,
  right: <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />,
  left: <path d="M14.5 5.5 8 12l6.5 6.5" />,
  search: <><circle cx="11" cy="11" r="6" /><path d="m15.5 15.5 4 4" /></>,
  heart: <path d="M12 19s-7-4.3-7-9.3A3.7 3.7 0 0 1 12 8a3.7 3.7 0 0 1 7 1.7c0 5-7 9.3-7 9.3Z" />,
  flag: <><path d="M6 20.5V4.5" /><path d="M6 5h11l-2 3.5 2 3.5H6" /></>,
  sparkle: <path d="M12 3.5c.6 4 2.4 6.3 6.5 7-4.1.7-5.9 3-6.5 7-.6-4-2.4-6.3-6.5-7 4.1-.7 5.9-3 6.5-7Z" />,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 3.5v2.2M12 18.3v2.2M4.6 7.75l1.9 1.1M17.5 15.15l1.9 1.1M4.6 16.25l1.9-1.1M17.5 8.85l1.9-1.1" /></>,
  download: <><path d="M12 4.5v10M7.5 10.5 12 15l4.5-4.5M5 19.5h14" /></>,
  upload: <><path d="M12 15V5M7.5 9.5 12 5l4.5 4.5M5 19.5h14" /></>,
  cloud: <path d="M7.5 18.5h9a4 4 0 0 0 .6-8 5.5 5.5 0 0 0-10.6 1.3 3.4 3.4 0 0 0 1 6.7Z" />,
  refresh: <><path d="M19 12a7 7 0 1 1-2.1-5" /><path d="M19 4.5v4h-4" /></>,
  ear: <><path d="M8 9.5a4.5 4.5 0 0 1 9 0c0 3-3 3.5-3 6.5a2.5 2.5 0 0 1-4.5 1.5" /><path d="M10.5 10a2 2 0 0 1 4 0" /></>,
  pen: <><path d="M15.5 5.5 18.5 8.5 9 18H6v-3l9.5-9.5Z" /><path d="M13.5 7.5l3 3" /></>,
  leaf: <><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" /><path d="M5 19 13 11" /></>,
  clock: <><circle cx="12" cy="12" r="7.5" /><path d="M12 8v4.5l3 1.5" /></>,
  shield: <path d="M12 3.5 18.5 6v5.5c0 4-2.8 7.3-6.5 9-3.7-1.7-6.5-5-6.5-9V6L12 3.5Z" />,
  gift: <><rect x="4.5" y="9" width="15" height="10.5" rx="1.5" /><path d="M4 9h16M12 9v10.5M12 9c-1.5-3.5-5-4-5-1.7C7 9 12 9 12 9Zm0 0c1.5-3.5 5-4 5-1.7C17 9 12 9 12 9Z" /></>,
  info: <><circle cx="12" cy="12" r="8" /><path d="M12 11v5M12 8h.01" /></>,
  target: <><circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r=".8" /></>,
  sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M6 18l1.4-1.4M16.6 7.4 18 6" /></>,
  wifiOff: <><path d="M4 4l16 16M8.5 13.5a5 5 0 0 1 4.5-1.3M5.5 10.5a9.5 9.5 0 0 1 4-2.2M15.5 9a9.6 9.6 0 0 1 3 1.5M12 17.5h.01" /></>,
  plus: <path d="M12 5.5v13M5.5 12h13" />,
  filter: <path d="M5 6h14M8 12h8M10.5 18h3" />,
  hat: <><path d="M5 16h14M7 16c0-6 2-9 5-9s5 3 5 9" /><path d="M9 12h6" /></>,
  bolt: <path d="M13 3.5 6 13.5h5l-1 7 7-10h-5l1-7Z" />,
  repeat: <><path d="M5 10a5 5 0 0 1 5-5h7.5M15 2.5l2.5 2.5L15 7.5" /><path d="M19 14a5 5 0 0 1-5 5H6.5M9 21.5 6.5 19 9 16.5" /></>,
  eye: <><path d="M3.5 12S6.5 6.5 12 6.5 20.5 12 20.5 12 17.5 17.5 12 17.5 3.5 12 3.5 12Z" /><circle cx="12" cy="12" r="2.5" /></>,
  translate: <><path d="M4 6h8M8 4v2M5.5 6c.5 3 2.6 5.3 5.5 6.5M10.5 6c-.5 3-2.6 5.3-5.5 6.5" /><path d="M12.5 20l3.5-8.5 3.5 8.5M13.7 17h4.6" /></>,
  grid: <><rect x="4.5" y="4.5" width="6" height="6" rx="1.5" /><rect x="13.5" y="4.5" width="6" height="6" rx="1.5" /><rect x="4.5" y="13.5" width="6" height="6" rx="1.5" /><rect x="13.5" y="13.5" width="6" height="6" rx="1.5" /></>,
  bulb: <><path d="M9 17.5h6M10 20.5h4M8.5 14c-1.3-1-2.5-2.6-2.5-4.8a6 6 0 0 1 12 0c0 2.2-1.2 3.8-2.5 4.8l-.5 1.5h-6l-.5-1.5Z" /></>,
  ferry: <><path d="M4 15.5h16l-2.2 4H6.2L4 15.5Z" /><path d="M6.5 15.5V11h11v4.5M9 11V8h6v3M12 8V5" /><path d="M3.5 21c1.4 0 1.9-.8 3-.8s1.6.8 3 .8 1.9-.8 3-.8 1.6.8 3 .8 1.9-.8 3-.8" /></>,
  train: <><rect x="6" y="3.5" width="12" height="13" rx="3" /><path d="M6 10.5h12M9.5 13.5h.01M14.5 13.5h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4M9.5 6.5h5" /></>,
  plane: <path d="M10.5 4.5c0-1 .7-1.5 1.5-1.5s1.5.5 1.5 1.5V9l6.5 4v2l-6.5-2v4.5l2 1.5v1.5L12 20l-3.5 1v-1.5l2-1.5V13L4 15v-2l6.5-4V4.5Z" />,
  start: <><path d="M7 20v-7.5a5 5 0 0 1 10 0V20" /><path d="M5 20h4M15 20h4" /><path d="M8.6 9.5h.01M15.4 9.5h.01M7.4 13.5h.01M16.6 13.5h.01" strokeWidth="2.6" /></>,
  horse: <><path d="M7 20.5v-4c-1.6-.9-2.5-2.4-2.5-4.2 0-2.8 1.6-5.2 4-6.5L9.6 3.5l1.6 1.7c1.9-.2 3.7.4 5 1.7l2.8 5c.4.8-.1 1.7-1 1.8l-1.6.2c-.7.1-1.3-.2-1.7-.8l-1.4-1.6c-.4 2-.2 4 .5 5.8l1.2 3.2" /><path d="M14.6 9.2h.01" strokeWidth="2.6" /></>,
  album: <><rect x="4" y="4.5" width="16" height="15" rx="2" /><path d="M4 15.5l4.5-4 3.5 3 2.5-2 5.5 4.5" /><circle cx="15.5" cy="8.8" r="1.4" /></>,
  share: <><path d="M12 14.5V4M8 7.5l4-4 4 4" /><path d="M7.5 10.5H6a1.5 1.5 0 0 0-1.5 1.5v6.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V12a1.5 1.5 0 0 0-1.5-1.5h-1.5" /></>,
  more: <><circle cx="6" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="18" cy="12" r="1" /></>,
};

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 22, strokeWidth = 1.8, ...rest }: { name: IconName | string; size?: number; strokeWidth?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {PATHS[name] ?? PATHS.sparkle}
    </svg>
  );
}
