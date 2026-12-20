import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Map, Receipt, Users } from 'lucide-react'
import { ClaybirdMark, SheetOverview, StatCard } from '../components/ui'
import { AndroidFrame, WandrlyTrip } from '../components/Device'
import { FramedIcon } from '../components/FramedIcon'
import { apps, statusLabel, studio } from '../data/studio'
import { EASE } from '../lib/motion'

const EXPENSES = [
  { what: 'Fuel, both cars', who: 'You', amount: 4200 },
  { what: 'Tolls', who: 'You', amount: 3000 },
  { what: 'Stay in Goa, 2 nights', who: 'Ravi', amount: 6100 },
  { what: 'Lunch at Hampi', who: 'Anu', amount: 1500 },
  { what: 'Dinner on the beach', who: 'Anu', amount: 2400 },
  { what: 'Breakfast at Kurnool', who: 'Kiran', amount: 900 },
  { what: 'Parking and snacks', who: 'Kiran', amount: 1300 },
]
const TOTAL = EXPENSES.reduce((s, e) => s + e.amount, 0)
const SHARE = TOTAL / 4
const SETTLE = [
  { from: 'Kiran', to: 'You', amount: 2350 },
  { from: 'Kiran', to: 'Ravi', amount: 300 },
  { from: 'Anu', to: 'Ravi', amount: 950 },
]
const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`

function SplitDemo() {
  const [view, setView] = useState<'expenses' | 'settle'>('expenses')
  const reduced = useReducedMotion()
  const pillId = useId()
  return (
    <div className="glass lumen flex h-full flex-col rounded-3xl border border-hairline p-5 md:p-6" data-tone="clay">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-ink">Goa trip · shared costs</p>
          <p className="font-mono text-[11px] text-muted-2">4 friends · {inr(TOTAL)} in total</p>
        </div>
        <div className="inline-flex rounded-full border border-hairline bg-card p-0.5" role="radiogroup" aria-label="Split view">
          {(
            [
              ['expenses', 'Expenses'],
              ['settle', 'Settle up'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={view === id}
              onClick={() => setView(id)}
              className={`relative rounded-full px-3 py-1 text-[12.5px] font-semibold transition-colors duration-200 ${view === id ? 'text-white' : 'text-muted hover:text-ink'}`}
            >
              {view === id && (
                <motion.span
                  layoutId={`split-pill-${pillId}`}
                  className="absolute inset-0 rounded-full bg-coral"
                  transition={reduced ? { duration: 0 } : { duration: 0.32, ease: EASE }}
                  aria-hidden
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 min-h-[260px] flex-1" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            {view === 'expenses' ? (
              <ul className="divide-y divide-hairline">
                {EXPENSES.map((e) => (
                  <li key={e.what} className="flex items-baseline justify-between gap-3 py-2.5 text-[14px]">
                    <span className="min-w-0 text-ink-2">
                      {e.what} <span className="text-muted-2">· {e.who} paid</span>
                    </span>
                    <span className="font-medium text-ink tabular">{inr(e.amount)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-2.5">
                {SETTLE.map((p) => (
                  <li key={p.from + p.to} className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-card px-4 py-3 text-[14px]">
                    <span className="flex items-center gap-2 text-ink-2">
                      {p.from}
                      <ArrowRight className="size-4 text-muted-2" aria-label="pays" />
                      {p.to}
                    </span>
                    <span className="font-semibold text-ink tabular">{inr(p.amount)}</span>
                  </li>
                ))}
                <p className="pt-1 text-[13px] text-muted">Three payments and everyone has paid {inr(SHARE)}.</p>
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <p className="mt-4 flex items-center justify-between gap-2 border-t border-hairline pt-3 text-[14px]">
        <span className="text-muted">Each person's share</span>
        <span className="font-semibold text-ink tabular">{inr(SHARE)}</span>
      </p>
    </div>
  )
}

export function WandrlySheet() {
  const wandrly = apps.wandrly
  return (
    <div className="space-y-8">
      <SheetOverview
        eyebrow={`Wandrly · ${statusLabel(wandrly)}`}
        title="Road trips planned together, costs split fairly."
        body={
          <p>
            Wandrly is Claybird's second app, for friends and families who travel by road together. Plan the route and
            stops as a group, see each car on one map while you drive, and settle shared costs without a spreadsheet.
          </p>
        }
        highlights={[
          'One shared plan for the whole group, not a long chat.',
          "A convoy map while you're on the road.",
          'Shared expenses and fair splits, worked out for you.',
          'Made for Indian roads first.',
        ]}
      />
      <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-stretch">
        <div className="stage-clay lumen grid place-items-center rounded-3xl border border-hairline p-5 md:p-8" data-tone="clay">
          <AndroidFrame width={280}>
            <WandrlyTrip />
          </AndroidFrame>
        </div>
        <SplitDemo />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {[
          { icon: Users, title: 'Plan as a group', body: 'Everyone adds stops and ideas to one trip.' },
          { icon: Map, title: 'Drive as a convoy', body: 'See where each car is on one map during the drive.' },
          { icon: Receipt, title: 'Split without fuss', body: 'Add a bill once and see who owes whom.' },
        ].map(({ icon, title, body }) => (
          <div key={title} className="glass lumen rounded-2xl border border-hairline p-5" data-tone="clay">
            <FramedIcon icon={icon} tone="clay" />
            <p className="mt-3 font-display text-base font-semibold text-ink">{title}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard value="4" label="Friends on the sample trip" />
        <StatCard value="3" label="Payments to settle everyone" tint="success" />
        <StatCard value={inr(SHARE)} label="Each person's fair share" tint="amber" />
        <StatCard value="2" label="Cars on one convoy map" tint="cobalt" />
      </div>
      <div data-tone="clay" className="stage-clay lumen relative overflow-hidden rounded-3xl border border-hairline p-6 md:p-8">
        <ClaybirdMark mono className="pointer-events-none absolute -right-6 -bottom-8 size-40 opacity-[0.12]" />
        <p className="font-mono text-[11px] tracking-[0.14em] text-clay-text uppercase">A note from the studio</p>
        <div className="relative mt-3 max-w-2xl space-y-2 text-[16px] leading-relaxed text-ink-2">
          <p>Claybird is a small, independent app studio in {studio.city}.</p>
          <p>We make calm software: apps that do one job well and don't try to keep you scrolling.</p>
          <p>Each app starts with one question: what does it really need from you? The screens here use sample data.</p>
        </div>
      </div>
    </div>
  )
}
