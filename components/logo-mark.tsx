// The "S" mark from the brand sheet: two equal pills at 45°, offset by one
// pill width. Drawn on a 64 grid; inherits its color from `currentColor`.
export const MARK_PILLS = [
  { x1: 16, y1: 31, x2: 39, y2: 8 },
  { x1: 25, y1: 56, x2: 48, y2: 33 },
] as const;

export const MARK_STROKE = 15;

export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      {MARK_PILLS.map((p) => (
        <line
          key={p.y1}
          {...p}
          stroke="currentColor"
          strokeWidth={MARK_STROKE}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
