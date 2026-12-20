import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, Package, Plus, Route } from 'lucide-react'
import { Threads } from './Threads'
import { HeroStage } from './HeroStage'
import { SmsSpaceIcon } from './ui'
import { ROADMAP_SLOT, STUDIO_APPS, studio } from '../data/studio'
import type { SheetId } from '../lib/sheets'
import { EASE } from '../lib/motion'

interface Slide {
  id: string
  pill: string
  word: string
  sheet: SheetId | null
}

const SLIDES: Slide[] = [
  ...STUDIO_APPS.map((a) => ({ id: a.id, pill: a.name, word: a.name, sheet: a.sheet })),
  { id: ROADMAP_SLOT.id, pill: ROADMAP_SLOT.name, word: ROADMAP_SLOT.heroWord, sheet: null },
]
const CYCLE_MS = 4800

function PillGlyph({ id }: { id: string }) {
  if (id === 'sms-space') return <SmsSpaceIcon className="size-4 !rounded-[5px]" />
  if (id === ROADMAP_SLOT.id) return <Plus className="size-3.5" aria-hidden />
  return <Route className="size-3.5" aria-hidden />
}

export function Hero({ onOpen }: { onOpen: (id: SheetId) => void }) {
  const reduced = useReducedMotion()
  const pillId = useId()
  const [index, setIndex] = useState(0)
  const [hovering, setHovering] = useState(false)
  const [picked, setPicked] = useState(false)
  const slide = SLIDES[index]

  // Cycle gently until the visitor picks an app. Hover or focus pauses it; reduced motion turns it off.
  useEffect(() => {
    if (reduced || picked || hovering) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % SLIDES.length)
    }, CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [reduced, picked, hovering])

  const { scrollY } = useScroll()
  const deviceY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -16])
  const nearY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -44])
  const farY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -76])

  const rise = (delay: number) =>
    reduced ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: EASE } }

  const pick = (i: number) => {
    setPicked(true)
    setIndex(i)
  }

  const allWords = SLIDES.map((s) => s.word)
  const spoken = `${allWords.slice(0, -1).join(', ')} and ${allWords[allWords.length - 1]}`

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      aria-labelledby="hero-title"
      onPointerEnter={() => setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={() => setHovering(false)}
    >
      <Threads className="-z-10 [mask-composite:intersect] [mask-image:linear-gradient(to_right,rgba(0,0,0,0.5),rgba(0,0,0,0.62)_40%,black_62%),linear-gradient(to_bottom,transparent,black_10%,black_82%,transparent)]" />
      <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] items-center gap-14 pt-14 pb-20 md:w-[min(1200px,calc(100%-48px))] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-24 lg:pb-28">
        <div className="min-w-0">
          <motion.p
            {...rise(0)}
            className="border-l-2 border-indigo pl-3 font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase"
          >
            {studio.name} · Independent studio, {studio.city}
          </motion.p>
          <motion.h1
            {...rise(0.06)}
            id="hero-title"
            className="mt-6 font-display text-[clamp(34px,4.5vw,60px)] leading-[1.06] font-semibold tracking-[-0.03em]"
          >
            <span className="sr-only">Calm apps built for real life: {spoken}.</span>
            <span aria-hidden className="block text-balance text-ink">
              Calm apps built for real life:
            </span>
            <span aria-hidden className="relative block h-[1.2em] overflow-hidden">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={slide.word}
                  className="absolute inset-x-0 top-0 block leading-[1.2] whitespace-nowrap text-indigo-text"
                  initial={reduced ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={reduced ? { opacity: 0 } : { y: '-100%', opacity: 0 }}
                  transition={{ duration: reduced ? 0.15 : 0.55, ease: EASE }}
                >
                  {slide.word}.
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          <motion.div {...rise(0.1)} className="mt-6 inline-flex max-w-full flex-wrap gap-1 rounded-full border border-hairline bg-card p-1 shadow-edge" role="group" aria-label="Claybird apps">
            {SLIDES.map((s, i) => {
              const active = i === index
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => pick(i)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-[color,transform] duration-200 active:scale-[0.97] ${
                    active ? 'text-on-indigo' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`hero-pill-${pillId}`}
                      className="absolute inset-0 rounded-full bg-indigo"
                      transition={reduced ? { duration: 0 } : { duration: 0.36, ease: EASE }}
                      aria-hidden
                    />
                  )}
                  <span className="relative grid size-4 place-items-center">
                    <PillGlyph id={s.id} />
                  </span>
                  <span className="relative">{s.pill}</span>
                </button>
              )
            })}
          </motion.div>

          <motion.p {...rise(0.14)} className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-pretty text-muted md:text-lg">
            {studio.name} is an independent studio in {studio.city}. We make Android apps that do one job well, ask only
            for what they need and stay out of your way.
          </motion.p>
          <motion.div {...rise(0.18)} className="mt-8 flex flex-wrap items-center gap-3">
            {slide.sheet ? (
              <button
                type="button"
                onClick={() => slide.sheet && onOpen(slide.sheet)}
                className="group inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-3 text-[15px] font-semibold text-on-indigo transition-[background-color,transform] duration-200 hover:bg-indigo-strong active:scale-[0.97]"
              >
                Explore {slide.pill}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </button>
            ) : (
              <a
                href="#apps"
                className="group inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-3 text-[15px] font-semibold text-on-indigo transition-[background-color,transform] duration-200 hover:bg-indigo-strong active:scale-[0.97]"
              >
                See all apps
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
              </a>
            )}
            <a
              href={studio.releasesUrl}
              className="group inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-card px-5 py-3 text-[15px] font-semibold text-ink transition-[border-color,transform] duration-200 hover:border-ink/30 active:scale-[0.97]"
            >
              <Package className="size-4 transition-transform duration-200 group-hover:-rotate-6" aria-hidden />
              GitHub Releases
            </a>
          </motion.div>
        </div>

        <motion.div
          {...(reduced ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 0.15, ease: EASE } })}
          className="relative mx-auto h-[600px] w-full max-w-[520px]"
          role="img"
          aria-label={`${slide.pill}: a preview of the app with sample data`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              className="absolute inset-0"
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.985 }}
              transition={{ duration: reduced ? 0.15 : 0.42, ease: EASE }}
            >
              <HeroStage id={slide.id} device={deviceY} near={nearY} far={farY} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
