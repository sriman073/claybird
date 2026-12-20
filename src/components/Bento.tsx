import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Inbox, PieChart, Route, ShieldCheck, WifiOff, type LucideIcon } from 'lucide-react'
import { SectionHeading } from './ui'
import { FramedIcon, type FrameTone } from './FramedIcon'
import { AppRoster } from './AppRoster'
import { SmsSpacePhone } from '../sheets/InboxSheet'
import { ExportFormats, SpendDonut } from '../sheets/FinanceSheet'
import { HeaderPlayground } from '../sheets/ScamSheet'
import { ManifestInspector } from '../sheets/PrivacySheet'
import type { SheetId } from '../lib/sheets'
import { apps, statusLabel } from '../data/studio'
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

function BentoCard({ id, title, blurb, icon, tone, className = '', onOpen, children }: CardProps) {
  return (
    <article
      data-card
      data-tone={tone === 'clay' ? 'clay' : undefined}
      className={`glass lumen group flex w-[86vw] max-w-[360px] shrink-0 snap-center flex-col rounded-[22px] border border-hairline transition-colors duration-200 hover:border-hairline-strong md:w-auto md:max-w-none ${className}`}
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
          className="grid size-8 shrink-0 place-items-center rounded-full border border-hairline text-muted-2 transition-colors duration-200 group-hover:border-hairline-strong group-hover:text-ink"
          aria-hidden
        >
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px" />
        </span>
      </div>
      <div className="relative z-10 flex flex-1 flex-col px-6 pb-6">{children}</div>
    </article>
  )
}

const PEOPLE = [
  { name: 'You', initial: 'Y', color: '#E5603F', paid: 7200 },
  { name: 'Ravi', initial: 'R', color: '#6E5FF2', paid: 6100 },
  { name: 'Anu', initial: 'A', color: '#2C8DF0', paid: 3900 },
  { name: 'Kiran', initial: 'K', color: '#34B3C9', paid: 2200 },
]
const SHARE = PEOPLE.reduce((sum, p) => sum + p.paid, 0) / PEOPLE.length
const STOPS = [
  { place: 'Hyderabad', note: 'Sat 5:30 AM' },
  { place: 'Hampi', note: 'Lunch and a walk' },
  { place: 'Goa', note: 'Check-in 7 PM' },
]
const inr = (n: number) => `₹${Math.abs(n).toLocaleString('en-IN')}`

/** Wandrly's card: the trip route, or who paid what and who owes whom. Sample data. */
function TripSplit() {
  const [view, setView] = useState<'route' | 'split'>('route')
  const reduced = useReducedMotion()
  const pillId = useId()
  return (
    <div className="stage-clay flex flex-1 flex-col rounded-2xl border border-hairline p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-card px-2.5 py-1 font-mono text-[11px] font-semibold whitespace-nowrap text-ink shadow-edge">
          HYD → GOA · 4 friends
        </span>
        <div className="inline-flex rounded-full border border-hairline bg-card p-0.5" role="radiogroup" aria-label="Trip view">
          {(['route', 'split'] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={view === v}
              onClick={() => setView(v)}
              className={`relative rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold capitalize transition-colors duration-200 ${
                view === v ? 'text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {view === v && (
                <motion.span
                  layoutId={`trip-pill-${pillId}`}
                  className="absolute inset-0 rounded-full bg-coral"
                  transition={reduced ? { duration: 0 } : { duration: 0.32, ease: EASE }}
                  aria-hidden
                />
              )}
              <span className="relative">{v}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex min-h-[132px] flex-1 flex-col justify-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            {view === 'route' ? (
              <ol>
                {STOPS.map((s, i) => (
                  <li key={s.place} className="relative flex gap-3 pb-3.5 last:pb-0">
                    {i < STOPS.length - 1 && <span className="absolute top-3 left-[4.5px] h-full w-px bg-hairline-strong" aria-hidden />}
                    <span className={`relative mt-1 size-2.5 shrink-0 rounded-full ${i === 0 ? 'bg-coral' : 'border border-hairline-strong bg-card'}`} aria-hidden />
                    <p className="flex min-w-0 flex-1 items-baseline justify-between gap-2 text-[13px]">
                      <span className="font-medium text-ink">{s.place}</span>
                      <span className="truncate text-[12px] text-muted-2">{s.note}</span>
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="space-y-1.5">
                {PEOPLE.map((p) => {
                  const net = p.paid - SHARE
                  return (
                    <li key={p.name} className="flex items-center gap-2.5 text-[13px]">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full text-[9px] font-bold text-white" style={{ background: p.color }} aria-hidden>
                        {p.initial}
                      </span>
                      <span className="flex-1 text-ink-2">
                        {p.name} <span className="text-muted-2">paid {inr(p.paid)}</span>
                      </span>
                      <span className={`font-semibold tabular ${net >= 0 ? 'text-success' : 'text-danger'}`}>
                        {net >= 0 ? 'gets ' : 'owes '}
                        {inr(net)}
                      </span>
                    </li>
                  )
                })}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-4 flex items-center justify-between gap-2 border-t border-hairline pt-3 text-[13px]">
        <span className="text-muted">{view === 'route' ? 'Split settled' : 'Settled in 3 payments'}</span>
        <span className="font-semibold text-ink tabular">{inr(SHARE)} / person</span>
      </p>
    </div>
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

const COUNT = 5

export function Bento({ onOpen }: { onOpen: (id: SheetId) => void }) {
  const wandrly = apps.wandrly
  const { track, index, go } = useCarousel(COUNT)
  const reduced = useReducedMotion()
  return (
    <section id="apps" aria-labelledby="apps-title" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-[min(1200px,calc(100%-32px))] md:w-[min(1200px,calc(100%-48px))]">
        <SectionHeading
          id="apps-title"
          eyebrow="Apps · Claybird studio"
          title="Two apps on the way, and more in the works."
          lead="Each one does a single job well. Open a tour, or try the pieces below."
        />
        <div className="mt-10">
          <AppRoster onOpen={onOpen} />
        </div>

        <p className="mt-16 border-l-2 border-indigo pl-3 font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase">
          Try it here · SMS Space and Wandrly
        </p>
        <div
          ref={track}
          className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:snap-none md:grid-cols-12 md:gap-5 md:overflow-visible md:px-0 md:pb-0"
          aria-label="Feature cards"
        >
          <BentoCard
            id="inbox"
            title="Smart Inbox & 1-tap OTPs"
            blurb="Five categories, sorted on the phone. Codes copy in one tap."
            icon={Inbox}
            tone="cobalt"
            className="md:col-span-6 lg:col-span-7"
            onOpen={onOpen}
          >
            <div className="stage flex flex-1 items-end justify-center rounded-2xl border border-hairline px-4 pt-6">
              <div className="-mb-px w-full max-w-[272px] [&>div]:rounded-b-none [&>div]:border-b-0 [&>div>div]:rounded-b-none">
                <SmsSpacePhone compact />
              </div>
            </div>
          </BentoCard>
          <BentoCard
            id="finance"
            title="Offline finance, PDF & Excel"
            blurb="Bank alerts become a monthly ledger you can export."
            icon={PieChart}
            tone="indigo"
            className="md:col-span-6 lg:col-span-5"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col gap-5">
              <div className="flex justify-center">
                <SpendDonut size={176} legend="compact" />
              </div>
              <div className="mt-auto">
                <ExportFormats />
              </div>
            </div>
          </BentoCard>
          <BentoCard
            id="scam-guard"
            title="DLT decoder & Scam Guard"
            blurb="Reads the sender header. Flags what pretends to be a bank."
            icon={ShieldCheck}
            tone="success"
            className="md:col-span-6 lg:col-span-4"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col justify-center">
              <HeaderPlayground compact />
            </div>
          </BentoCard>
          <BentoCard
            id="privacy-proof"
            title="Zero internet, by design"
            blurb="The permission to go online was never declared."
            icon={WifiOff}
            tone="indigo"
            className="md:col-span-6 lg:col-span-4"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col justify-center">
              <ManifestInspector compact />
            </div>
          </BentoCard>
          <BentoCard
            id="wandrly"
            title={`${wandrly.name} · Trips & splits`}
            blurb={`Plan the route together and settle costs fairly. ${statusLabel(wandrly)}.`}
            icon={Route}
            tone="clay"
            className="md:col-span-12 lg:col-span-4"
            onOpen={onOpen}
          >
            <TripSplit />
          </BentoCard>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
          <div className="flex items-center gap-1.5" aria-hidden>
            {Array.from({ length: COUNT }, (_, i) => (
              <motion.span
                key={i}
                className={`h-1.5 rounded-full ${i === index ? 'bg-indigo' : 'bg-hairline-strong'}`}
                animate={{ width: i === index ? 20 : 6 }}
                transition={reduced ? { duration: 0 } : { duration: 0.3, ease: EASE }}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[12px] text-muted tabular" aria-live="polite">
              {index + 1} / {COUNT}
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
              disabled={index === COUNT - 1}
              className="grid size-9 place-items-center rounded-full border border-hairline bg-card text-ink transition-[opacity,transform] duration-200 active:scale-[0.94] disabled:opacity-35"
              aria-label="Next card"
            >
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
