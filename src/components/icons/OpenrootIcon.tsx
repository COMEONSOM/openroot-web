import type { CSSProperties } from "react";

export type OpenrootIconName =
  | "check"
  | "verified"
  | "lock"
  | "card"
  | "download"
  | "share"
  | "diamond"
  | "key"
  | "shield"
  | "mail"
  | "info"
  | "save"
  | "plus"
  | "split"
  | "pin"
  | "refresh"
  | "trash"
  | "globe"
  | "help"
  | "document"
  | "edit"
  | "warning"
  | "error";

export interface OpenrootIconProps {
  name: OpenrootIconName;
  size?: number;
  accent?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Centralized geometric SVG icon system for Openroot Systems.
 * Uses a uniform 24x24 viewBox, sharp architectural stroke geometry,
 * and inherits theme foreground color (with optional Royal Blue accent).
 */
export default function OpenrootIcon({
  name,
  size = 18,
  accent = false,
  className,
  style,
}: OpenrootIconProps) {
  const mergedStyle: CSSProperties = {
    display: "inline-block",
    flexShrink: 0,
    verticalAlign: "middle",
    color: accent ? "var(--ot-button-blue, #4169e1)" : "currentColor",
    ...style,
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={className}
      style={mergedStyle}
    >
      {renderPaths(name)}
    </svg>
  );
}

function renderPaths(name: OpenrootIconName) {
  switch (name) {
    case "check":
      return (
        <>
          <rect x="3" y="3" width="18" height="18" />
          <polyline points="7.5 12.2 10.6 15.3 16.5 9" />
        </>
      );
    case "verified":
      return (
        <>
          <path d="M12 2.75l7.5 3.25v5.5c0 4.65-3.2 8.1-7.5 9.5-4.3-1.4-7.5-4.85-7.5-9.5V6L12 2.75z" />
          <polyline points="8.8 12.1 11.1 14.4 15.5 9.6" />
        </>
      );
    case "lock":
      return (
        <>
          <rect x="4.5" y="10.5" width="15" height="10" />
          <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
          <line x1="12" y1="14.5" x2="12" y2="16.5" />
        </>
      );
    case "card":
      return (
        <>
          <rect x="2.5" y="5" width="19" height="14" />
          <line x1="2.5" y1="10" x2="21.5" y2="10" />
          <line x1="6" y1="15" x2="11" y2="15" />
        </>
      );
    case "download":
      return (
        <>
          <path d="M12 3.5v11.5" />
          <polyline points="7.5 11 12 15.5 16.5 11" />
          <polyline points="4 17.5 4 20.5 20 20.5 20 17.5" />
        </>
      );
    case "share":
      return (
        <>
          <path d="M4 12v8h16v-8" />
          <polyline points="8 7 12 3 16 7" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </>
      );
    case "diamond":
      return (
        <>
          <polygon points="6.5 4 17.5 4 21.5 9.5 12 20.5 2.5 9.5" />
          <line x1="2.5" y1="9.5" x2="21.5" y2="9.5" />
          <polyline points="8.5 4 12 9.5 15.5 4" />
        </>
      );
    case "key":
      return (
        <>
          <circle cx="8" cy="12" r="4" />
          <line x1="12" y1="12" x2="21" y2="12" />
          <line x1="18" y1="12" x2="18" y2="16" />
          <line x1="21" y1="12" x2="21" y2="15" />
        </>
      );
    case "shield":
      return (
        <path d="M12 2.75l7.5 3.25v5.5c0 4.65-3.2 8.1-7.5 9.5-4.3-1.4-7.5-4.85-7.5-9.5V6L12 2.75z" />
      );
    case "mail":
      return (
        <>
          <rect x="3" y="5" width="18" height="14" />
          <polyline points="3 6.5 12 13 21 6.5" />
        </>
      );
    case "info":
      return (
        <>
          <rect x="3" y="3" width="18" height="18" />
          <line x1="12" y1="11" x2="12" y2="16.5" />
          <line x1="12" y1="7.5" x2="12.01" y2="7.5" />
        </>
      );
    case "save":
      return (
        <>
          <polygon points="4 3 17 3 20 6 20 21 4 21" />
          <rect x="7.5" y="3" width="7" height="5" />
          <rect x="7" y="13" width="10" height="8" />
        </>
      );
    case "plus":
      return (
        <>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </>
      );
    case "split":
      return (
        <>
          <line x1="12" y1="20" x2="12" y2="11" />
          <polyline points="5 7 12 11 19 7" />
          <polyline points="5 11 5 7 9 7" />
          <polyline points="15 7 19 7 19 11" />
        </>
      );
    case "pin":
      return (
        <>
          <path d="M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21z" />
          <circle cx="12" cy="10.5" r="2" />
        </>
      );
    case "refresh":
      return (
        <>
          <path d="M20 11a8 8 0 0 0-14.5-4.5L4 8.5" />
          <polyline points="4 4 4 8.5 8.5 8.5" />
          <path d="M4 13a8 8 0 0 0 14.5 4.5L20 15.5" />
          <polyline points="20 20 20 15.5 15.5 15.5" />
        </>
      );
    case "trash":
      return (
        <>
          <line x1="4" y1="6.5" x2="20" y2="6.5" />
          <path d="M9 6.5V4h6v2.5" />
          <polygon points="6.5 6.5 17.5 6.5 16.5 20.5 7.5 20.5" />
        </>
      );
    case "globe":
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <line x1="3" y1="12" x2="21" y2="12" />
        </>
      );
    case "help":
      return (
        <>
          <rect x="3" y="3" width="18" height="18" />
          <path d="M9.5 9.2a2.6 2.6 0 0 1 5 .8c0 1.8-2.5 2.1-2.5 3.6" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </>
      );
    case "document":
      return (
        <>
          <polygon points="5 3 15 3 19 7 19 21 5 21" />
          <polyline points="15 3 15 7 19 7" />
          <line x1="8.5" y1="12" x2="15.5" y2="12" />
          <line x1="8.5" y1="16" x2="15.5" y2="16" />
        </>
      );
    case "edit":
      return (
        <>
          <polygon points="15.5 4 20 8.5 8.5 20 4 20 4 15.5" />
          <line x1="13" y1="6.5" x2="17.5" y2="11" />
        </>
      );
    case "warning":
      return (
        <>
          <polygon points="12 3.5 21.5 20 2.5 20" />
          <line x1="12" y1="10" x2="12" y2="14.5" />
          <line x1="12" y1="17.2" x2="12.01" y2="17.2" />
        </>
      );
    case "error":
      return (
        <>
          <rect x="3" y="3" width="18" height="18" />
          <line x1="8.5" y1="8.5" x2="15.5" y2="15.5" />
          <line x1="15.5" y1="8.5" x2="8.5" y2="15.5" />
        </>
      );
  }
}
