// A repeating 8-pointed star lattice motif, inspired by jali stonework —
// traditional Indian architectural lattice that is, itself, precision
// geometry. Rendered as thin gold line art so it reads as "engineered
// pattern" rather than decoration, and stays on-brand with CircuitDivider
// elsewhere on the site. Used only on location pages for distinct identity.
export function JaliDivider({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        viewBox="0 0 240 24"
        preserveAspectRatio="xMidYMid meet"
        className="h-6 w-full opacity-70"
      >
        <defs>
          <pattern id="jali-unit" width="24" height="24" patternUnits="userSpaceOnUse">
            <g stroke="var(--gold)" strokeWidth="0.7" fill="none">
              <path d="M12 1 L23 12 L12 23 L1 12 Z" />
              <path d="M12 6 L18 12 L12 18 L6 12 Z" />
            </g>
          </pattern>
        </defs>
        <rect width="240" height="24" fill="url(#jali-unit)" />
      </svg>
    </div>
  );
}
