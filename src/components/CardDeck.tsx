import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react'
import { FramedIcon, type FrameTone } from './FramedIcon'
import type { SheetId } from '../lib/sheets'
import { EASE } from '../lib/motion'

interface CardProps {
  id: SheetId
  title: string
  blurb: string
  icon: LucideIcon
  tone: FrameTone
  className?: string
  onOpen: (id: SheetId) => void
  children: ReactNode
}

export function BentoCard({ id, title, blurb, icon, tone, className = '', onOpen, children }: CardProps) {
  return (
    <article
      data-card
      data-tone={tone === 'clay' || tone === 'emerald' ? tone : undefined}
      className={`glass lumen tilt group flex w-[86vw] max-w-[360px] shrink-0 snap-center flex-col rounded-[22px] border border-hairline md:w-auto md:max-w-none ${className}`}
    >
      <div className="flex items-start justify-between gap-4 p-6 pb-5">
        <div className="flex min-w-0 gap-3.5">
          <FramedIcon icon={icon} tone={tone} />
          <div className="min-w-0">
            <h3 className="font-display text-[19px] leading-tight font-semibold tracking-tight text-ink">
              <button
                type="button"
                onClick={() => onOpen(id)}
                className="text-left after:absolute after:inset-0 after:z-0 after:rounded-[22px] after:content-['']"
              >
                {title}
              </button>
            </h3>
            <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-muted">{blurb}</p>
          </div>
        </div>
        <span
          className="grid size-8 shrink-0 place-items-center rounded-full border border-hairline text-muted-2 transition-[color,border-color,transform] duration-200 group-hover:scale-105 group-hover:border-hairline-strong group-hover:text-ink"
          aria-hidden
        >
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
      <div className="relative z-10 flex flex-1 flex-col px-6 pb-6">{children}</div>
    </article>
  )
}

/** Below 768px the cards become a swipe carousel. This keeps the dots and arrows in step with it. */
function useCarousel(count: number) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()

  const cards = () => Array.from(track.current?.querySelectorAll<HTMLElement>('[data-card]') ?? [])

  useEffect(() => {
    const el = track.current
    if (!el) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const centre = el.scrollLeft + el.clientWidth / 2
        let best = 0
        let bestDist = Infinity
        cards().forEach((card, i) => {
          const dist = Math.abs(card.offsetLeft + card.clientWidth / 2 - centre)
          if (dist < bestDist) {
            bestDist = dist
            best = i
          }
        })
        setIndex(best)
      })
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const go = useCallback(
    (i: number) => {
      const el = track.current
      const card = cards()[Math.max(0, Math.min(count - 1, i))]
      if (!el || !card) return
      el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2, behavior: reduced ? 'auto' : 'smooth' })
    },
    [count, reduced],
  )

  return { track, index, go }
}

/**
 * A row of BentoCards: a 12-column bento grid from 768px, a swipe carousel with dots, a counter and
 * arrows below it. Both app tabs use the same deck, so they behave alike.
 */
export function CardDeck({
  count,
  label,
  accent = 'indigo',
  children,
}: {
  count: number
  label: string
  accent?: 'indigo' | 'emerald'
  children: ReactNode
}) {
  const { track, index, go } = useCarousel(count)
  const reduced = useReducedMotion()
  const dot = accent === 'emerald' ? 'bg-emerald' : 'bg-indigo'
  return (
    <>
      <div
        ref={track}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:snap-none md:grid-cols-12 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
        aria-label={label}
      >
        {children}
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
        <div className="flex items-center gap-1.5" aria-hidden>
          {Array.from({ length: count }, (_, i) => (
            <motion.span
              key={i}
              className={`h-1.5 rounded-full ${i === index ? dot : 'bg-hairline-strong'}`}
              animate={{ width: i === index ? 20 : 6 }}
              transition={reduced ? { duration: 0 } : { duration: 0.3, ease: EASE }}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[12px] text-muted tabular" aria-live="polite">
            {index + 1} / {count}
          </span>
          <button
            type="button"
            onClick={() => go(index - 1)}
            disabled={index === 0}
            className="grid size-9 place-items-center rounded-full border border-hairline bg-card text-ink transition-[opacity,transform] duration-200 active:scale-[0.94] disabled:opacity-35"
            aria-label="Previous card"
          >
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            disabled={index === count - 1}
            className="grid size-9 place-items-center rounded-full border border-hairline bg-card text-ink transition-[opacity,transform] duration-200 active:scale-[0.94] disabled:opacity-35"
            aria-label="Next card"
          >
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </>
  )
}
