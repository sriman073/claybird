import { useId } from 'react'

// Soft slate-indigo, airy sky, muted periwinkle; coral is a whisper on two accent strands.
const SLATE = '#5a5fc4'
const SKY = '#56b4e6'
const PERI = '#979df0'
const CORAL = '#ee8c68'
const COUNT = 13
const CORAL_STRANDS = new Set([3, 10])

/** Where strand i sits across the bundle, from -1 to 1. */
const offset = (i: number) => (i / (COUNT - 1)) * 2 - 1

/**
 * One strand. The bundle is broad on the left, narrows to a soft waist (never a knot) near the
 * centre right, then fans wide again across the right edge. Coordinates are in a 1440 x 760 box
 * that stretches to the whole hero; strokes keep their pixel width.
 */
function path(i: number) {
  const k = offset(i)
  const y0 = 470 + k * 250 // left edge: broad
  const c1 = 470 + k * 210
  const c2 = 330 + k * 96
  const waist = 345 + k * 74 // gentle waist
  const c4 = 470 + k * 250
  const y1 = 250 + k * 330 // right edge: fanned wide
  return `M -60 ${y0} C 300 ${c1}, 640 ${c2}, 940 ${waist} S 1300 ${c4}, 1500 ${y1}`
}

function colours(i: number): [string, string] {
  if (CORAL_STRANDS.has(i)) return [PERI, CORAL]
  return ([
    [SLATE, SKY],
    [PERI, SLATE],
    [SKY, PERI],
  ] as const)[i % 3] as [string, string]
}

const WIDTHS = [1.25, 1.75, 1.5, 2.25, 1.25, 2, 2.5, 1.5, 1.75, 1.25, 2, 1.5, 1.25]

/** Traveling light pulses: six staggered strands, 5 to 9 second loops, short and long dashes. */
const PULSES = [
  { strand: 1, color: SKY, length: 70, duration: 7.5, delay: -1.2 },
  { strand: 3, color: CORAL, length: 110, duration: 9, delay: -6.4 },
  { strand: 5, color: PERI, length: 55, duration: 5.5, delay: -3.1 },
  { strand: 7, color: SKY, length: 130, duration: 8.2, delay: -4.8 },
  { strand: 9, color: PERI, length: 85, duration: 6.4, delay: -0.4 },
  { strand: 10, color: CORAL, length: 60, duration: 7, delay: -5.6 },
]

/** Three wave layers, each drifting on its own slow tide. */
const LAYERS = [0, 1, 2] as const

/**
 * Flowing streamlines behind the whole hero: 13 strands, 1.25 to 2.5px, tapered at both ends, in
 * three layers that each sway about 2px on their own slow tide. Six light pulses travel the
 * strands. Pure SVG and CSS; all motion stops when the visitor prefers reduced motion.
 */
export function Threads({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={`threads pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {LAYERS.map((layer) => (
        <svg
          key={layer}
          viewBox="0 0 1440 760"
          preserveAspectRatio="none"
          className={`tide tide-${layer} absolute inset-0 size-full`}
        >
          <defs>
            {Array.from({ length: COUNT }, (_, i) => {
              if (i % 3 !== layer) return null
              const [a, b] = colours(i)
              return (
                <linearGradient key={i} id={`${id}g${i}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor={a} stopOpacity="0" />
                  <stop offset="0.14" stopColor={a} />
                  <stop offset="0.58" stopColor={b} />
                  <stop offset="0.9" stopColor={b} />
                  <stop offset="1" stopColor={b} stopOpacity="0" />
                </linearGradient>
              )
            })}
          </defs>
          <g fill="none" strokeLinecap="round">
            {Array.from({ length: COUNT }, (_, i) =>
              i % 3 !== layer ? null : (
                <path
                  key={i}
                  className="strand"
                  d={path(i)}
                  stroke={`url(#${id}g${i})`}
                  strokeWidth={WIDTHS[i]}
                  // Outer strands are lighter, so the bundle reads as one soft form.
                  strokeOpacity={0.45 + (1 - Math.abs(offset(i))) * 0.45}
                  vectorEffect="non-scaling-stroke"
                />
              ),
            )}
            {PULSES.filter((p) => p.strand % 3 === layer).map((p) => (
              <path
                key={p.strand}
                className="pulse"
                d={path(p.strand)}
                pathLength={1000}
                stroke={p.color}
                strokeWidth={2.5}
                vectorEffect="non-scaling-stroke"
                style={{
                  strokeDasharray: `${p.length} ${1000 - p.length}`,
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                }}
              />
            ))}
          </g>
        </svg>
      ))}
    </div>
  )
}
