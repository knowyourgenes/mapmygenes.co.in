const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// A "library of tiles" mark — three content tiles plus one gene dot —
// white on the coral badge. Reads as a browsable genetics library.
export function LogoMark({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4.5" y="4.5" width="6" height="6" rx="1.6" fill="#fff" />
      <rect
        x="13.5"
        y="4.5"
        width="6"
        height="6"
        rx="1.6"
        fill="rgba(255,255,255,0.82)"
      />
      <rect
        x="4.5"
        y="13.5"
        width="6"
        height="6"
        rx="1.6"
        fill="rgba(255,255,255,0.82)"
      />
      <circle cx="16.5" cy="16.5" r="3.3" fill="#fff" />
    </svg>
  );
}

export const SearchIcon = ({ className }: { className?: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    className={className}
    aria-hidden
    {...base}
  >
    <circle cx="11" cy="11" r="7" />
    <line x1="16.5" y1="16.5" x2="21" y2="21" />
  </svg>
);

export const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const MenuIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const ChevronDown = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);
