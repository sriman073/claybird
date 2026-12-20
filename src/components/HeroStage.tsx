import type { ReactNode } from 'react'
import { motion, useReducedMotion, type MotionValue } from 'motion/react'
import { Copy, Navigation, Package } from 'lucide-react'
import { AndroidFrame, SmsSpaceInbox, StudioShelf, WandrlyTrip } from './Device'
import { STUDIO_APPS, studio } from '../data/studio'
import { spendCategories } from '../data/demo'

const TOTAL = spendCategories.reduce((sum, c) => sum + c.amount, 0)
const FOOD = spendCategories[0]
const FOOD_SHARE = Math.round((FOOD.amount / TOTAL) * 100)

function MiniRing() {
  const r = 15
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 40 40" className="size-10 shrink-0 -rotate-90" aria-hidden>
      <circle cx="20" cy="20" r={r} fill="none" stroke="var(--canvas-3)" strokeWidth="6" />
      <circle cx="20" cy="20" r={r} fill="none" stroke={FOOD.color} strokeWidth="6" strokeDasharray={`${(FOOD_SHARE / 100) * c} ${c}`} />
    </svg>
  )
}

const FLOAT = 'glass lumen absolute rounded-2xl border border-hairline p-3.5'

function Floating({ y, className, tone, children }: { y: MotionValue<number>; className: string; tone?: 'clay'; children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <motion.div style={{ y }} data-tone={tone} whileHover={reduced ? undefined : { y: -4 }} className={`${FLOAT} ${className}`}>
      {children}
    </motion.div>
  )
}

function Avatars() {
  return (
    <span className="flex -space-x-1.5" aria-hidden>
      {['#E5603F', '#6E5FF2', '#2C8DF0', '#34B3C9'].map((c, i) => (
        <span key={c} className="grid size-5 place-items-center rounded-full border-2 border-card text-[9px] font-bold text-white" style={{ background: c }}>
          {'YRAK'[i]}
        </span>
      ))}
    </span>
  )
}

const LEFT = 'top-[118px] left-0 w-[220px] sm:-left-2 lg:-left-10'
const RIGHT = 'right-0 bottom-[70px] w-[214px] sm:-right-2 lg:-right-10'

/** The right side of the hero for one app. Unknown ids get a plain card from STUDIO_APPS. */
function Device({ y, children }: { y: MotionValue<number>; children: ReactNode }) {
  return (
    <motion.div style={{ y }} className="absolute top-2 left-1/2 -translate-x-1/2">
      <AndroidFrame width={292}>{children}</AndroidFrame>
    </motion.div>
  )
}

export function HeroStage({
  id,
  device,
  near,
  far,
}: {
  id: string
  device: MotionValue<number>
  near: MotionValue<number>
  far: MotionValue<number>
}) {
  if (id === 'sms-space') {
    return (
      <>
        <Device y={device}>
          <SmsSpaceInbox />
        </Device>
        <Floating y={near} className={LEFT}>
          <p className="text-[11px] font-medium text-muted-2">HDFC Bank · One-time code</p>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="font-mono text-[22px] font-semibold tracking-[0.06em] text-ink tabular">482 913</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-cobalt px-2 py-1 text-[11px] font-semibold text-white">
              <Copy className="size-3" aria-hidden />
              Copied
            </span>
          </div>
          <p className="mt-1.5 text-[11px] text-muted">Auto-clears in 30 s</p>
        </Floating>
        <Floating y={far} className={`${RIGHT} flex items-center gap-3`}>
          <MiniRing />
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted-2">December spend</p>
            <p className="font-display text-[20px] leading-tight font-semibold tracking-tight text-ink tabular">₹{TOTAL.toLocaleString('en-IN')}</p>
            <p className="text-[11px] text-muted tabular">Food {FOOD_SHARE}% of spend</p>
          </div>
        </Floating>
      </>
    )
  }
  if (id === 'wandrly') {
    return (
      <>
        <Device y={device}>
          <WandrlyTrip />
        </Device>
        <Floating y={near} tone="clay" className={LEFT}>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-muted-2">Fuel, stays and food</p>
            <Avatars />
          </div>
          <p className="mt-1.5 font-display text-[20px] leading-tight font-semibold tracking-tight text-ink tabular">₹4,850 / person</p>
          <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-semibold text-success">Split settled</p>
        </Floating>
        <Floating y={far} tone="clay" className={`${RIGHT} flex items-center gap-3`}>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-clay-soft text-clay-text" aria-hidden>
            <Navigation className="size-[18px]" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted-2">Next stop</p>
            <p className="font-display text-[18px] leading-tight font-semibold tracking-tight text-ink">Hampi</p>
            <p className="font-mono text-[10.5px] text-muted">HYD → GOA · lunch 1:30 PM</p>
          </div>
        </Floating>
      </>
    )
  }
  const app = STUDIO_APPS.find((a) => a.id === id)
  if (app) {
    return (
      <Device y={device}>
        <div className="grid min-h-[480px] place-content-center gap-2 px-6 text-center">
          <p className="font-display text-2xl font-semibold tracking-tight text-ink">{app.name}</p>
          <p className="text-[13px] text-muted">{app.tagline}</p>
        </div>
      </Device>
    )
  }
  return (
    <>
      <Device y={device}>
        <StudioShelf />
      </Device>
      <Floating y={near} className={LEFT}>
        <p className="font-mono text-[10.5px] tracking-[0.08em] text-muted-2 uppercase">Studio rule</p>
        <p className="mt-1.5 text-[13.5px] leading-snug font-medium text-ink">Every app starts with one question: what does it really need from you?</p>
      </Floating>
      <Floating y={far} className={`${RIGHT} flex items-center gap-3`}>
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo-soft text-indigo-text" aria-hidden>
          <Package className="size-[18px]" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-muted-2">{studio.name}</p>
          <p className="text-[13px] leading-snug font-semibold text-ink">Signed builds on GitHub Releases</p>
        </div>
      </Floating>
    </>
  )
}
