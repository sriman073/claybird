import { useId } from 'react'

/**
 * The Claybird ribbon: three crisp bands rising from bottom left to top right in indigo, frosted
 * periwinkle and sky cyan, with a thin light catch and fine grain. Only a light blur softens the edges.
 */
export function Ribbon({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={`pointer-events-none absolute overflow-hidden ${className || 'inset-0'}`} aria-hidden>
      <svg
        viewBox="0 0 900 820"
        preserveAspectRatio="xMidYMid slice"
        className="ribbon-drift absolute inset-0 size-full opacity-95 dark:opacity-80"
      >
        <defs>
          <linearGradient id={`${id}a`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#3c2c9c" />
            <stop offset="0.32" stopColor="#5b4ad8" />
            <stop offset="0.62" stopColor="#8c93f5" />
            <stop offset="1" stopColor="#6fd0f5" />
          </linearGradient>
          <linearGradient id={`${id}b`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#8c93f5" stopOpacity="0" />
            <stop offset="0.35" stopColor="#a9aefb" />
            <stop offset="1" stopColor="#9ee3fb" />
          </linearGradient>
          <linearGradient id={`${id}c`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.7" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.15" />
          </linearGradient>
          <filter id={`${id}soft`} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          <filter id={`${id}grain`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.22 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <g filter={`url(#${id}soft)`} strokeLinecap="round" fill="none">
          <path d="M -80 900 C 180 820, 360 640, 520 470 S 800 150, 1000 80" stroke={`url(#${id}b)`} strokeWidth="96" opacity="0.7" />
          <path d="M -80 770 C 190 700, 350 560, 520 390 S 820 80, 1000 10" stroke={`url(#${id}a)`} strokeWidth="168" />
          <path d="M -80 690 C 190 620, 350 480, 520 310 S 820 0, 1000 -70" stroke={`url(#${id}c)`} strokeWidth="7" />
        </g>
        <g filter={`url(#${id}grain)`}>
          <path d="M -80 770 C 190 700, 350 560, 520 390 S 820 80, 1000 10" stroke="#fff" strokeWidth="168" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}
