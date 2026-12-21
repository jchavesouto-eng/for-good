import type { CSSProperties, ReactNode } from "react";

type IconName = "leaf" | "drop" | "sparkle" | "arrow" | "check" | "plus" | "sun" | "heart" | "trash" | "journal";

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    leaf: <><path d="M19.5 4.5C10 2 3 7 5.5 14c2 6 12 5 14-9.5Z" /><path d="M4 21 15 10M9 16v-5m0 5h5" /></>,
    drop: <><path d="M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z" /><path d="M9 15c0 1.7 1 3 3 3" /></>,
    sparkle: <><path d="m12 3 2.7 6.3L21 12l-6.3 2.7L12 21l-2.7-6.3L3 12l6.3-2.7L12 3Z" /><path d="M20 2v4m-2-2h4" /></>,
    arrow: <><path d="M4 12h15m-6-6 6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" /></>,
    heart: <path d="M20 5.5c-2-2-5-1.7-8 1.3C9 3.8 6 3.5 4 5.5 0 10 7 16.5 12 20c5-3.5 12-10 8-14.5Z" />,
    trash: <><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6m4-6v6" /></>,
    journal: <><path d="M7 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM8 3v18M11 8h6m-6 4h4" /><path d="M2 8h4m-4 8h4" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Blossom({ size = 40, style }: { size?: number; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" style={style}>
      <path d="M24 25C2 28 2 6 13 6c8 0 11 11 11 19Z" fill="#b5c79e" />
      <path d="M24 25C21 3 43 3 43 14c0 8-11 11-19 11Z" fill="#c5b3dc" />
      <path d="M24 25c22-3 22 19 11 19-8 0-11-11-11-19Z" fill="#b5c79e" />
      <path d="M24 25C27 47 5 47 5 36c0-8 11-11 19-11Z" fill="#c5b3dc" />
      <circle cx="24" cy="25" r="4" fill="#fffefb" />
    </svg>
  );
}
