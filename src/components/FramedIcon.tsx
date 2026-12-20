import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

export type FrameTone = 'indigo' | 'cobalt' | 'clay' | 'emerald' | 'success' | 'danger' | 'neutral'

const TONE: Record<FrameTone, string> = {
  indigo: 'bg-indigo-soft text-indigo-text',
  cobalt: 'bg-cobalt-soft text-cobalt-text',
  clay: 'bg-clay-soft text-clay-text',
  emerald: 'bg-emerald-soft text-emerald-text',
  success: 'bg-success-soft text-success',
  danger: 'bg-danger-soft text-danger',
  neutral: 'bg-canvas-2 text-ink-2',
}

const SIZE = {
  sm: 'size-7 rounded-[9px] [&_svg]:size-3.5',
  md: 'size-9 rounded-xl [&_svg]:size-[18px]',
  lg: 'size-12 rounded-[14px] [&_svg]:size-6',
} as const

/**
 * A small squircle that anchors a title: 1px hairline, a soft tonal fill, a specular line along
 * the top edge and one glyph. Pass `icon` for a Lucide glyph, or children for an app icon.
 */
export function FramedIcon({
  icon: Icon,
  tone = 'indigo',
  size = 'md',
  className = '',
  children,
}: {
  icon?: LucideIcon
  tone?: FrameTone
  size?: keyof typeof SIZE
  className?: string
  children?: ReactNode
}) {
  return (
    <span
      className={`framed relative inline-grid shrink-0 place-items-center overflow-hidden border border-hairline-strong ${SIZE[size]} ${
        children ? 'bg-card' : TONE[tone]
      } ${className}`}
      aria-hidden
    >
      {Icon ? <Icon strokeWidth={1.9} /> : children}
    </span>
  )
}
