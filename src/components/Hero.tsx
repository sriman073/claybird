import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, Package, Plus } from 'lucide-react'
import { Threads } from './Threads'
import { HeroStage } from './HeroStage'
import { SmsSpaceIcon } from './ui'
import { WandrlyIcon } from './WandrlyIcon'
import { ROADMAP_SLOT, STUDIO_APPS, apps, studio, type AppId } from '../data/studio'
import { selectApp } from '../lib/appTab'
import { EASE } from '../lib/motion'

interface Slide {
  id: string
  pill: string
  word: string
  /** The active pill's fill, the rotating word's colour: each app keeps its own brand colour. */
  fill: string
  text: string
}

const TONES: Record<string, { fill: string; text: string }> = {
  cobalt: { fill: 'bg-cobalt', text: 'text-cobalt-text' },
  emerald: { fill: 'bg-emerald', text: 'text-emerald-text' },
  indigo: { fill: 'bg-indigo', text: 'text-indigo-text' },
}

const SLIDES: Slide[] = [
  ...STUDIO_APPS.map((a) => ({ id: a.id, pill: a.name, word: a.name, ...TONES[a.tone] })),
  { id: ROADMAP_SLOT.id, pill: ROADMAP_SLOT.name, word: ROADMAP_SLOT.heroWord, ...TONES.indigo },
]
const CYCLE_MS = 5200

function PillGlyph({ id, active }: { id: string; active: boolean }) {
  if (id === 'sms-space') return <SmsSpaceIcon className="size-4 !rounded-[5px]" />
  if (id === 'wandrly') return <WandrlyIcon className={`size-4 !rounded-[5px] ${active ? 'ring-1 ring-white/50' : ''}`} />
  return <Plus className="size-3.5" aria-hidden />
}

const PRIMARY =
  'group inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-semibold text-white transition-[background-color,transform] duration-200 active:scale-[0.97]'
const SECONDARY =
  'group inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-card px-5 py-3 text-[15px] font-semibold text-ink transition-[border-color,transform] duration-200 hover:border-ink/30 active:scale-[0.97]'

function ExploreButton({ id, label, primary }: { id: AppId; label: string; primary?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => selectApp(id, { scroll: true })}
      className={primary ? `${PRIMARY} bg-indigo hover:bg-indigo-strong` : SECONDARY}
    >
      {label}
      <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden />
    </button>
  )
}

/** The two buttons under the headline follow the app on show. */
function HeroActions({ id }: { id: string }) {
  let content: ReactNode
  if (id === 'wandrly' && apps.wandrly.webUrl) {
    content = (
      <>
        <a href={apps.wandrly.webUrl} target="_blank" rel="noopener noreferrer" className={`${PRIMARY} bg-emerald hover:bg-emerald-strong`}>
          Open Wandrly
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <ExploreButton id="wandrly" label="Explore Wandrly" />
      </>
    )
  } else {
    content = (
      <>
        {id === 'sms-space' ? (
          <ExploreButton id="sms-space" label="Explore SMS Space" primary />
        ) : (
          <a href="#apps" className={`${PRIMARY} bg-indigo hover:bg-indigo-strong`}>
            See all apps
            <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden />
          </a>
        )}
        <a href={studio.releasesUrl} className={SECONDARY}>
          <Package className="size-4 transition-transform duration-200 group-hover:-rotate-6" aria-hidden />
          GitHub Releases
        </a>
      </>
    )
  }
  return <div className="flex flex-wrap items-center gap-3">{content}</div>
}

export function Hero() {
  const reduced = useReducedMotion()
  const pillId = useId()
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(false)
  const slide = SLIDES[index]

  // Auto-advance, with a thin bar filling under the active pill so the showcase reads as live.
  // Hovering or focusing the switcher or the stage holds the bar where it is; a click stops the
  // cycle for good, so it never fights the visitor; reduced motion turns it off entirely.
  const progress = useMotionValue(0)
  const holds = useRef(new Set<string>())
  const [held, setHeld] = useState(false)
  const hold = (key: string, on: boolean) => {
    if (on) holds.current.add(key)
    else holds.current.delete(key)
    setHeld(holds.current.size > 0)
  }
  const heldRef = useRef(held)
  heldRef.current = held
  const cycling = !reduced && !picked

  useEffect(() => {
    if (!cycling) return
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const step = Math.min(now - last, 100)
      last = now
      if (!heldRef.current && !document.hidden) {
        const next = progress.get() + step / CYCLE_MS
        if (next >= 1) {
          progress.set(0)
          setIndex((i) => (i + 1) % SLIDES.length)
        } else {
          progress.set(next)
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [cycling, progress])

  const holdProps = (key: string) => ({
    onPointerEnter: (e: React.PointerEvent) => e.pointerType !== 'touch' && hold(key, true),
    onPointerLeave: () => hold(key, false),
    onFocus: () => hold(`${key}-focus`, true),
    onBlur: (e: React.FocusEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) hold(`${key}-focus`, false)
    },
  })

  const { scrollY } = useScroll()
  const deviceY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -16])
  const nearY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -44])
  const farY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -76])

  const rise = (delay: number) =>
    reduced ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: EASE } }

  const pick = (i: number) => {
    setPicked(true)
    progress.set(0)
    setIndex(i)
  }

  const allWords = SLIDES.map((s) => s.word)
  const spoken = `${allWords.slice(0, -1).join(', ')} and ${allWords[allWords.length - 1]}`

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden"
      aria-labelledby="hero-title"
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
                  className={`absolute inset-x-0 top-0 block leading-[1.2] whitespace-nowrap ${slide.text}`}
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

          <motion.div
            {...rise(0.1)}
            {...holdProps('switcher')}
            className="mt-6 inline-flex max-w-full flex-wrap gap-1 rounded-full border border-hairline bg-card p-1 shadow-edge"
            role="group"
            aria-label={cycling ? 'Claybird apps, showing each in turn' : 'Claybird apps'}
          >
            {SLIDES.map((s, i) => {
              const active = i === index
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => pick(i)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-[color,transform] duration-200 active:scale-[0.97] ${
                    active ? 'text-white' : 'text-muted hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`hero-pill-${pillId}`}
                      className={`absolute inset-0 overflow-hidden rounded-full transition-colors duration-300 ${s.fill}`}
                      transition={reduced ? { duration: 0 } : { duration: 0.36, ease: EASE }}
                      aria-hidden
                    >
                      <AnimatePresence>
                        {cycling && (
                          <motion.span
                            className="absolute inset-x-3.5 bottom-[3px] h-[2px] overflow-hidden rounded-full bg-white/30"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                          >
                            <motion.span className="absolute inset-0 origin-left rounded-full bg-white" style={{ scaleX: progress }} />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.span>
                  )}
                  <span className="relative grid size-4 place-items-center">
                    <PillGlyph id={s.id} active={active} />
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
          <motion.div {...rise(0.18)} className="mt-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: reduced ? 0 : 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
              >
                <HeroActions id={slide.id} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div
          {...(reduced ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 0.15, ease: EASE } })}
          {...holdProps('stage')}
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
