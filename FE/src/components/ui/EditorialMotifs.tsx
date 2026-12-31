import { cn } from '@/lib/utils'

/**
 * Subtle 5-petal geometric crest motif echoing SMAN 1 Parakansalak's official emblem.
 */
export function CrestWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <g opacity="0.14" stroke="currentColor" strokeWidth="1.5">
        <circle cx="100" cy="100" r="88" strokeDasharray="4 6" />
        <circle cx="100" cy="100" r="62" />
        {[0, 72, 144, 216, 288].map((angle) => (
          <path
            key={angle}
            d="M100 38 C118 56, 118 82, 100 100 C82 82, 82 56, 100 38 Z"
            transform={`rotate(${angle} 100 100)`}
          />
        ))}
      </g>
    </svg>
  )
}

/**
 * Architectural diagonal stripe accent for editorial highlights.
 */
export function DiagonalAccent({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      <g stroke="currentColor" strokeWidth="2" opacity="0.18">
        <line x1="0" y1="120" x2="120" y2="0" />
        <line x1="20" y1="120" x2="120" y2="20" />
        <line x1="40" y1="120" x2="120" y2="40" />
        <line x1="60" y1="120" x2="120" y2="60" />
        <line x1="80" y1="120" x2="120" y2="80" />
      </g>
    </svg>
  )
}

/**
 * Clean architectural dot matrix pattern for editorial cards & sections.
 */
export function DotMatrix({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={cn('pointer-events-none select-none', className)}
    >
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 5 }).map((__, col) => (
          <circle
            key={`${row}-${col}`}
            cx={10 + col * 20}
            cy={10 + row * 20}
            r="2.2"
            opacity="0.22"
          />
        )),
      )}
    </svg>
  )
}
