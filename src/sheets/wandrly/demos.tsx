import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  Bed,
  Car,
  Check,
  Coffee,
  Eye,
  Fuel,
  Landmark,
  MapPin,
  Sparkles,
  Utensils,
  type LucideIcon,
} from 'lucide-react'
import {
  CONVOY_STATUSES,
  CREW,
  DAYS,
  NEARBY,
  PAYMENTS,
  RIDERS,
  ROUTE,
  TRIP,
  inr,
  person,
  type ConvoyStatus,
  type Person,
  type Stop,
} from '../../data/wandrly'
import { EASE } from '../../lib/motion'

/** A small segmented control with Wandrly's emerald pill. */
export function Seg<T extends string>({
  value,
  options,
  onChange,
  label,
  size = 'sm',
}: {
  value: T
  options: readonly (readonly [T, string])[]
  onChange: (v: T) => void
  label: string
  size?: 'sm' | 'md'
}) {
  const reduced = useReducedMotion()
  const id = useId()
  return (
    <div className="inline-flex rounded-full border border-hairline bg-card p-0.5" role="radiogroup" aria-label={label}>
      {options.map(([v, text]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={`relative rounded-full font-semibold transition-colors duration-200 ${size === 'md' ? 'px-3 py-1 text-[12.5px]' : 'px-2.5 py-0.5 text-[11.5px]'} ${
            value === v ? 'text-white' : 'text-muted hover:text-ink'
          }`}
        >
          {value === v && (
            <motion.span
              layoutId={`seg-${id}`}
              className="absolute inset-0 rounded-full bg-emerald"
              transition={reduced ? { duration: 0 } : { duration: 0.32, ease: EASE }}
              aria-hidden
            />
          )}
          <span className="relative">{text}</span>
        </button>
      ))}
    </div>
  )
}

export function Face({ who, className = 'size-6 text-[10px]' }: { who: Person; className?: string }) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-bold text-white ${className}`} style={{ background: who.color }} aria-hidden>
      {who.initial}
    </span>
  )
}

function Swap({ k, children }: { k: string | number; children: React.ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={k}
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

const STOP_ICON: Record<Stop['kind'], LucideIcon> = {
  viewpoint: Eye,
  food: Utensils,
  rest: Coffee,
  fuel: Fuel,
  attraction: Landmark,
  stay: Bed,
  drive: Car,
}

/** The itinerary, one day at a time. Stops others added carry their initial. */
export function TripDays({ compact = false, start = 3 }: { compact?: boolean; start?: number }) {
  const [day, setDay] = useState(start)
  const reduced = useReducedMotion()
  const pill = useId()
  const current = DAYS.find((d) => d.day === day)!
  const km = current.stops.reduce((s, x) => s + x.km, 0)
  return (
    <div className={`flex flex-1 flex-col rounded-2xl border border-hairline ${compact ? 'stage-emerald p-4' : 'glass p-5 md:p-6'}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-card px-2.5 py-1 font-mono text-[11px] font-semibold whitespace-nowrap text-ink shadow-edge">
          {TRIP.route.join(' → ')}
        </span>
        <div className="flex gap-1" role="radiogroup" aria-label="Day of the trip">
          {DAYS.map((d) => (
            <button
              key={d.day}
              type="button"
              role="radio"
              aria-checked={d.day === day}
              aria-label={`Day ${d.day}`}
              onClick={() => setDay(d.day)}
              className={`relative grid size-7 place-items-center rounded-full font-mono text-[11px] font-semibold transition-colors duration-200 ${
                d.day === day ? 'text-white' : 'bg-card text-muted hover:text-ink'
              }`}
            >
              {d.day === day && (
                <motion.span
                  layoutId={`day-${pill}`}
                  className="absolute inset-0 rounded-full bg-emerald"
                  transition={reduced ? { duration: 0 } : { duration: 0.3, ease: EASE }}
                  aria-hidden
                />
              )}
              <span className="relative">{d.day}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={`mt-4 flex-1 ${compact ? 'min-h-[150px]' : 'min-h-[220px]'}`} aria-live="polite">
        <Swap k={day}>
          <p className="flex items-baseline justify-between gap-2 text-[12px] text-muted-2">
            <span className="font-semibold tracking-[0.06em] text-emerald-text uppercase">
              Day {current.day} · {current.title}
            </span>
            {day === TRIP.day && <span className="rounded-full bg-emerald-soft px-2 py-0.5 text-[10.5px] font-semibold text-emerald-text">Today</span>}
          </p>
          <ol className="mt-3">
            {current.stops.map((s, i) => {
              const Icon = STOP_ICON[s.kind]
              const by = s.by ? person(s.by) : null
              return (
                <li key={s.name} className="relative flex gap-3 pb-3 last:pb-0">
                  {i < current.stops.length - 1 && <span className="absolute top-7 left-[13px] h-[calc(100%-22px)] w-px bg-hairline-strong" aria-hidden />}
                  <span className="relative grid size-7 shrink-0 place-items-center rounded-full border border-hairline bg-card text-emerald-text" aria-hidden>
                    <Icon className="size-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-baseline justify-between gap-2 text-[13.5px]">
                      <span className="truncate font-medium text-ink">{s.name}</span>
                      <span className="shrink-0 font-mono text-[11px] text-muted-2">{s.time}</span>
                    </p>
                    {(!compact || i === 0) && (s.note || by) && (
                      <p className="mt-0.5 flex items-center gap-1.5 truncate text-[12px] text-muted">
                        {by && <Face who={by} className="size-4 text-[8px]" />}
                        <span className="truncate">{s.note ?? `Added by ${by?.short}`}</span>
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </Swap>
      </div>
      <p className="mt-4 flex items-center justify-between gap-2 border-t border-hairline pt-3 text-[13px]">
        <span className="text-muted">
          {TRIP.vehicle} · {TRIP.people} people
        </span>
        <span className="font-semibold text-ink tabular">{km ? `${km} km between stops` : 'Drive home'}</span>
      </p>
    </div>
  )
}

/** The live map: today's route as a line with each sharing person on it, and the one-tap convoy statuses. */
export function ConvoyBoard({ compact = false }: { compact?: boolean }) {
  const [mine, setMine] = useState<ConvoyStatus | null>(null)
  const shown = compact ? (['Stopped for petrol', 'Stopped for food', 'Break', 'Back on the road'] as const) : CONVOY_STATUSES
  const you = person('you')
  const youKm = 34
  return (
    <div className={`flex flex-1 flex-col rounded-2xl border border-hairline ${compact ? 'stage-emerald p-4' : 'glass p-5 md:p-6'}`}>
      <div className="rounded-xl border border-hairline bg-card px-4 pt-5 pb-3 shadow-edge">
        <div className="relative h-8" role="img" aria-label={`Today's route, ${ROUTE.km} km. Aria at 52 km${mine ? `, you at ${youKm} km` : ''}.`}>
          <span className="absolute top-1/2 right-3 left-1 h-[3px] -translate-y-1/2 rounded-full bg-canvas-3" />
          <span className="absolute top-1/2 left-1 h-[3px] w-[35%] -translate-y-1/2 rounded-full bg-emerald" />
          <span className="absolute top-1/2 left-0 size-2.5 -translate-y-1/2 rounded-full border-2 border-emerald bg-card" />
          <MapPin className="absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted-2" aria-hidden />
          {RIDERS.filter((r) => r.state === 'sharing').map((r) => (
            <span key={r.id} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${((r.km ?? 0) / ROUTE.km) * 100}%` }}>
              <Face who={person(r.id)} className="size-7 text-[11px] ring-2 ring-card" />
            </span>
          ))}
          <AnimatePresence>
            {mine && (
              <motion.span
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(youKm / ROUTE.km) * 100}%` }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
              >
                <Face who={you} className="size-7 text-[11px] ring-2 ring-card" />
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-muted-2">
          <span>{ROUTE.from}</span>
          <span>
            {ROUTE.to} · {ROUTE.km} km
          </span>
        </div>
      </div>

      <ul className={`mt-3 space-y-1.5 ${compact ? '' : 'md:mt-4'}`} aria-live="polite">
        {[{ id: 'you' as const, state: mine ? ('sharing' as const) : ('off' as const), status: mine ?? undefined }, ...(compact ? RIDERS.slice(0, 1) : RIDERS)].map((r) => {
          const who = person(r.id)
          return (
            <li key={r.id} className="flex items-center gap-2.5 text-[13px]">
              <Face who={who} />
              <span className={`font-semibold ${r.id === 'you' ? 'text-emerald-text' : 'text-ink'}`}>{who.short}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                  r.state === 'sharing' ? 'bg-emerald-soft text-emerald-text' : 'bg-canvas-3 text-muted'
                }`}
              >
                {r.state === 'sharing' ? 'Sharing' : r.state === 'waiting' ? 'Waiting for position' : 'Not sharing'}
              </span>
              {r.status && <span className="ml-auto truncate text-[12px] text-ink-2">{r.status}</span>}
            </li>
          )
        })}
      </ul>

      <div className="mt-4 border-t border-hairline pt-3">
        <p className="text-[12px] font-semibold text-ink">Tell the convoy</p>
        <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Tell the convoy">
          {shown.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={mine === s}
              onClick={() => setMine(mine === s ? null : s)}
              className={`rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.96] ${
                mine === s ? 'border-emerald bg-emerald text-white' : 'border-hairline bg-card text-ink-2 hover:border-hairline-strong'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        {!compact && <p className="mt-2 text-[12px] text-muted">One tap. It ends when you tap Back on the road, or after 2 hours.</p>}
      </div>
    </div>
  )
}

/** Settle up: who owes whom in three payments, each one marked settled with a tap. */
export function SettleUp({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState<Set<number>>(new Set())
  const left = PAYMENTS.length - done.size
  const toggle = (i: number) =>
    setDone((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  return (
    <div className={`flex flex-1 flex-col rounded-2xl border border-hairline ${compact ? 'stage-emerald p-4' : 'glass p-5 md:p-6'}`}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-[12px] font-semibold tracking-[0.06em] text-muted-2 uppercase">Who owes whom</p>
        <p className="text-[12px] text-muted tabular" aria-live="polite">
          {left ? `${left} payment${left === 1 ? '' : 's'} left` : 'Everyone is square'}
        </p>
      </div>
      <ul className="mt-3 space-y-2">
        {PAYMENTS.map((p, i) => {
          const from = person(p.from)
          const to = person(p.to)
          const settled = done.has(i)
          return (
            <li key={i} className={`flex items-center gap-3 rounded-xl border border-hairline bg-card px-3 py-2.5 transition-opacity duration-200 ${settled ? 'opacity-60' : ''}`}>
              <span className="flex items-center gap-1" aria-hidden>
                <Face who={from} />
                <ArrowRight className="size-3 text-muted-2" />
                <Face who={to} />
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block font-display text-[16px] leading-tight font-semibold text-ink tabular ${settled ? 'line-through decoration-1' : ''}`}>{inr(p.amount)}</span>
                <span className="block truncate text-[11.5px] text-muted">
                  {from.short} {p.from === 'you' ? 'pay' : 'pays'} {to.short}
                </span>
              </span>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={settled}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11.5px] font-semibold transition-[background-color,color,transform] duration-200 active:scale-[0.96] ${
                  settled ? 'bg-emerald-soft text-emerald-text' : 'bg-emerald-strong text-white dark:bg-emerald'
                }`}
              >
                {settled ? <Check className="size-3" aria-hidden /> : null}
                {settled ? 'Settled' : 'Mark settled'}
              </button>
            </li>
          )
        })}
      </ul>
      {!compact && (
        <p className="mt-3 text-[12px] text-muted">On the payment that is yours, Wandrly also offers Pay with UPI. Settled payments sync to everyone on the trip.</p>
      )}
      <p className="mt-auto flex items-center justify-between gap-2 border-t border-hairline pt-3 text-[13px]">
        <span className="text-muted">Spent on the trip</span>
        <span className="font-semibold text-ink tabular">₹19,000 · 9 expenses</span>
      </p>
    </div>
  )
}

/** "Add from payment messages": paste a bank or UPI SMS and Wandrly fills in the expense. */
export function PasteToAdd() {
  const [read, setRead] = useState(false)
  return (
    <div className="glass flex h-full flex-col rounded-2xl border border-hairline p-5 md:p-6">
      <p className="font-display text-[17px] font-semibold tracking-tight text-ink">Add from payment messages</p>
      <p className="mt-1 text-[13px] text-muted">Copy the bank or UPI message, then paste it below.</p>
      <p className="mt-4 rounded-xl border border-hairline bg-canvas-2 px-3 py-2.5 font-mono text-[12px] leading-relaxed text-ink-2">
        Rs.450 debited from A/c XX1234 to Swiggy…
      </p>
      <div className="mt-3 min-h-[76px]" aria-live="polite">
        <Swap k={read ? 'read' : 'idle'}>
          {read ? (
            <div className="flex items-center gap-3 rounded-xl border border-emerald/30 bg-emerald-soft px-3 py-2.5">
              <span className="grid size-8 place-items-center rounded-full bg-card text-emerald-text" aria-hidden>
                <Utensils className="size-4" />
              </span>
              <span className="min-w-0 flex-1 text-[13px]">
                <span className="block font-semibold text-ink">₹450 · Swiggy</span>
                <span className="block text-[12px] text-muted">Added to your list. Check it, then save.</span>
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setRead(true)}
              className="inline-flex items-center gap-2 rounded-full bg-emerald-strong px-4 py-2 text-[13px] font-semibold text-white transition-transform active:scale-[0.97] dark:bg-emerald"
            >
              Paste and read
            </button>
          )}
        </Swap>
      </div>
      {read && (
        <button type="button" onClick={() => setRead(false)} className="mt-auto self-start text-[12px] font-semibold text-emerald-text underline-offset-4 hover:underline">
          Try again
        </button>
      )}
    </div>
  )
}

const ASKS = [
  {
    id: 'day',
    label: 'Plan day 1 in Goa',
    lines: [
      ['4:30 pm', 'Baga Beach sunset', 'Shacks open from 4'],
      ['8:00 pm', 'Beachside dinner', 'Table for four'],
      ['Next day, 10:00 am', 'Fort Aguada', '12 km away'],
    ],
  },
  {
    id: 'leg',
    label: 'Goa to Gokarna',
    lines: [
      ['Morning', 'Leave Goa after Fort Aguada', 'About 150 km on the coast road'],
      ['11:00 am', 'Om Beach, Gokarna', 'Walk over the hill to Kudle Beach'],
    ],
  },
  {
    id: 'near',
    label: 'Ideas near Panjim',
    lines: NEARBY.map((n) => [n.kind, n.name, n.where] as const),
  },
] as const

/** Plan with AI: the trip facts it knows, suggestions to send and a sample of what comes back. */
export function AiPlanner({ compact = false }: { compact?: boolean }) {
  const [ask, setAsk] = useState<(typeof ASKS)[number]['id']>('day')
  const current = ASKS.find((a) => a.id === ask)!
  return (
    <div className={`flex flex-1 flex-col rounded-2xl border border-hairline ${compact ? 'stage-emerald p-4' : 'glass p-5 md:p-6'}`}>
      <div className="flex flex-wrap items-center gap-1.5">
        {['Mumbai → Goa → Gokarna', '6 days', 'SUV', '4 people'].map((f) => (
          <span key={f} className="rounded-full border border-hairline bg-card px-2 py-0.5 text-[11px] font-medium text-ink-2">
            {f}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Ask the planner">
        {ASKS.map((a) => (
          <button
            key={a.id}
            type="button"
            role="radio"
            aria-checked={ask === a.id}
            onClick={() => setAsk(a.id)}
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.96] ${
              ask === a.id ? 'border-emerald bg-emerald text-white' : 'border-hairline bg-card text-ink-2 hover:border-hairline-strong'
            }`}
          >
            {ask === a.id && <Sparkles className="size-3" aria-hidden />}
            {a.label}
          </button>
        ))}
      </div>
      <div className={`mt-3 flex-1 rounded-xl border border-hairline bg-card px-3.5 py-3 ${compact ? 'min-h-[132px]' : 'min-h-[160px]'}`} aria-live="polite">
        <Swap k={ask}>
          <p className="text-[10.5px] font-semibold tracking-[0.08em] text-muted-2 uppercase">{ask === 'near' ? 'From OpenStreetMap' : 'Sample plan'}</p>
          <ul className="mt-2 space-y-2">
            {current.lines.map(([when, what, note]) => (
              <li key={what} className="grid grid-cols-[88px_1fr] gap-2 text-[12.5px]">
                <span className="font-mono text-[11px] text-muted-2">{when}</span>
                <span className="min-w-0">
                  <span className="block font-medium text-ink">{what}</span>
                  <span className="block truncate text-[11.5px] text-muted">{note}</span>
                </span>
              </li>
            ))}
          </ul>
        </Swap>
      </div>
      <p className="mt-3 flex items-center justify-between gap-2 border-t border-hairline pt-3 text-[12.5px]">
        <span className="text-muted">Nothing goes to the AI until you press Send</span>
        <span className="font-semibold whitespace-nowrap text-ink tabular">17 of 20 left today</span>
      </p>
    </div>
  )
}

/** One poll from the demo trip; a tap casts your vote. */
export function TripPoll() {
  const options = [
    { id: 'baga', text: 'Beach shack at Baga', votes: 2 },
    { id: 'panjim', text: 'Fish thali in Panjim', votes: 1 },
    { id: 'pizza', text: 'Pizza at the hotel', votes: 0 },
  ]
  const [vote, setVote] = useState<string | null>(null)
  const total = options.reduce((s, o) => s + o.votes, 0) + (vote ? 1 : 0)
  return (
    <div className="glass flex h-full flex-col rounded-2xl border border-hairline p-5 md:p-6">
      <p className="text-[11px] font-semibold tracking-[0.08em] text-muted-2 uppercase">Poll · Aria asked</p>
      <p className="mt-1 font-display text-[17px] font-semibold tracking-tight text-ink">Where should we have dinner tonight?</p>
      <ul className="mt-4 space-y-2">
        {options.map((o) => {
          const n = o.votes + (vote === o.id ? 1 : 0)
          const share = total ? n / total : 0
          return (
            <li key={o.id}>
              <button
                type="button"
                aria-pressed={vote === o.id}
                onClick={() => setVote(vote === o.id ? null : o.id)}
                className={`relative w-full overflow-hidden rounded-xl border px-3 py-2 text-left text-[13px] transition-[border-color] duration-200 ${
                  vote === o.id ? 'border-emerald' : 'border-hairline hover:border-hairline-strong'
                }`}
              >
                <motion.span
                  className="absolute inset-y-0 left-0 bg-emerald-soft"
                  initial={false}
                  animate={{ width: vote ? `${share * 100}%` : '0%' }}
                  transition={{ duration: 0.4, ease: EASE }}
                  aria-hidden
                />
                <span className="relative flex items-center justify-between gap-2">
                  <span className="font-medium text-ink">{o.text}</span>
                  {vote && <span className="font-mono text-[11px] text-muted tabular">{n}</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      <p className="mt-auto pt-3 text-[12px] text-muted">{vote ? 'Your vote is in. Tap again to take it back.' : 'Tap an option to vote.'}</p>
    </div>
  )
}

/** The packing list, with who has claimed what. */
export function PackingList() {
  const items: { label: string; by?: Person['id']; done: boolean }[] = [
    { label: 'Driving licence', by: 'you', done: true },
    { label: 'Sunscreen', by: 'aria', done: true },
    { label: 'First aid kit', by: 'you', done: true },
    { label: 'Spare tyre check', done: false },
    { label: 'Music playlist', by: 'aria', done: false },
    { label: 'Camera', by: 'meera', done: false },
  ]
  return (
    <div className="glass flex h-full flex-col rounded-2xl border border-hairline p-5 md:p-6">
      <p className="text-[11px] font-semibold tracking-[0.08em] text-muted-2 uppercase">Packing · shared</p>
      <ul className="mt-3 divide-y divide-hairline">
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-2.5 py-2 text-[13px]">
            <span
              className={`grid size-4 shrink-0 place-items-center rounded-[5px] border ${it.done ? 'border-emerald bg-emerald text-white' : 'border-hairline-strong'}`}
              aria-hidden
            >
              {it.done && <Check className="size-3" strokeWidth={3} />}
            </span>
            <span className={`flex-1 ${it.done ? 'text-muted line-through decoration-1' : 'text-ink'}`}>{it.label}</span>
            {it.by ? <Face who={person(it.by)} className="size-5 text-[9px]" /> : <span className="text-[11px] text-muted-2">Unclaimed</span>}
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-3 text-[12px] text-muted">
        {CREW.length} people · 8 of 14 packed in the demo
      </p>
    </div>
  )
}
