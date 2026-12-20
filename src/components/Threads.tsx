import { useId } from 'react'

const PALETTE = ['#5b4ad8', '#8c93f5', '#3fb8ec', '#f08a5d', '#e3a03c']
const WIDTHS = [1, 1.25, 1.5, 1, 1.75, 1.25, 1, 1.5, 1.25, 1]
const COUNT = 10
// How far each strand drifts from the centre line at each anchor. Mixed signs make strands cross.
const SPREAD = [12, 22, -12, 17, -10, 22]

function strand(i: number) {
  const k = i - (COUNT - 1) / 2
  const [a, b, c, d, e, f] = SPREAD.map((s) => s * k)
  return `M -60 ${600 + a} C 260 ${660 + b}, 430 ${170 + c}, 760 ${300 + d} S 1180 ${640 + e}, 1500 ${150 + f}`
}

/**
 * Hairline strands that sweep across the hero in an S-curve, in the studio palette, with tapered
 * ends and three slow light pulses. Strokes stay 1 to 1.75px at any size. Pulses stop when the
 * visitor prefers reduced motion.
 */
export function Threads({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const pulses = [
    { strand: 2, color: '#6e5ff2', delay: '0s', duration: '9s' },
    { strand: 5, color: '#3fb8ec', delay: '-3.5s', duration: '11s' },
    { strand: 8, color: '#f08a5d', delay: '-6s', duration: '13s' },
  ]
  return (
    <div className={`threads pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <svg viewBox="0 0 1440 760" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <defs>
          {Array.from({ length: COUNT }, (_, i) => (
            <linearGradient key={i} id={`${id}g${i}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={PALETTE[i % PALETTE.length]} stopOpacity="0" />
              <stop offset="0.2" stopColor={PALETTE[i % PALETTE.length]} />
              <stop offset="0.62" stopColor={PALETTE[(i + 2) % PALETTE.length]} />
              <stop offset="1" stopColor={PALETTE[(i + 2) % PALETTE.length]} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        <g fill="none" strokeLinecap="round">
          {Array.from({ length: COUNT }, (_, i) => (
            <path
              key={i}
              className="strand"
              d={strand(i)}
              stroke={`url(#${id}g${i})`}
              strokeWidth={WIDTHS[i]}
              strokeOpacity={0.55 + (i % 3) * 0.15}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {pulses.map((p) => (
            <path
              key={p.strand}
              className="pulse"
              d={strand(p.strand)}
              pathLength={1000}
              stroke={p.color}
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              style={{ animationDelay: p.delay, animationDuration: p.duration }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
