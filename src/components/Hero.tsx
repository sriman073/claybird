import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, Copy, Package } from 'lucide-react'
import { Ribbon } from './Ribbon'
import { AndroidFrame, SmsSpaceInbox } from './Device'
import { apps, studio } from '../data/studio'
import { spendCategories } from '../data/demo'
import { EASE } from '../lib/motion'

const TOTAL = spendCategories.reduce((sum, c) => sum + c.amount, 0)
const FOOD = spendCategories[0]
const FOOD_SHARE = Math.round((FOOD.amount / TOTAL) * 100)

function MiniRing() {
  const r = 15
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 40 40" className="size-10 -rotate-90" aria-hidden>
      <circle cx="20" cy="20" r={r} fill="none" stroke="var(--canvas-3)" strokeWidth="6" />
      <circle cx="20" cy="20" r={r} fill="none" stroke={FOOD.color} strokeWidth="6" strokeDasharray={`${(FOOD_SHARE / 100) * c} ${c}`} />
    </svg>
  )
}

export function Hero({ onExplore }: { onExplore: () => void }) {
  const reduced = useReducedMotion()
  const smsSpace = apps['sms-space']
  const { scrollY } = useScroll()
  const deviceY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -16])
  const otpY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -44])
  const spendY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -76])

  const rise = (delay: number) =>
    reduced
      ? {}
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: EASE } }

  return (
    <section id="top" className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      <Ribbon className="top-0 right-0 bottom-0 left-[38%] -z-10 [mask-composite:intersect] [mask-image:linear-gradient(to_right,transparent,black_30%),linear-gradient(to_bottom,black_70%,transparent)] max-lg:left-0 max-lg:top-[40%]" />
      <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] items-center gap-14 pt-14 pb-20 md:w-[min(1200px,calc(100%-48px))] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-24 lg:pb-28">
        <div>
          <motion.p
            {...rise(0)}
            className="border-l-2 border-indigo pl-3 font-mono text-[11px] font-medium tracking-[0.14em] text-muted uppercase"
          >
            {studio.name} · Independent studio, {studio.city}
          </motion.p>
          <motion.h1
            {...rise(0.06)}
            id="hero-title"
            className="mt-6 font-display text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] text-balance sm:text-[52px] lg:text-[62px]"
          >
            <span className="text-ink">Calm apps that stay on your phone.</span>{' '}
            <span className="text-muted-2">{smsSpace.name.replace(' ', '\u00a0')} is the first.</span>
          </motion.h1>
          <motion.p {...rise(0.12)} className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-pretty text-muted md:text-lg">
            An SMS organizer for India that sorts OTPs, bank alerts, bills and offers, tracks what you spend and flags
            scams. It has no internet permission, so your messages never leave the device.
          </motion.p>
          <motion.div {...rise(0.18)} className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-3 text-[15px] font-semibold text-on-indigo transition-colors duration-200 hover:bg-indigo-strong"
            >
              Explore {smsSpace.name}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </button>
            <a
              href={studio.releasesUrl}
              className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-card px-5 py-3 text-[15px] font-semibold text-ink transition-colors duration-200 hover:border-ink/30"
            >
              <Package className="size-4" aria-hidden />
              GitHub Releases
            </a>
          </motion.div>
        </div>

        <motion.div
          {...(reduced ? {} : { initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay: 0.15, ease: EASE } })}
          className="relative mx-auto h-[600px] w-full max-w-[520px]"
          aria-label="SMS Space inbox with a copied one-time code and a monthly spend summary"
          role="img"
        >
          <motion.div style={{ y: deviceY }} className="absolute top-2 left-1/2 -translate-x-1/2">
            <AndroidFrame width={292}>
              <SmsSpaceInbox />
            </AndroidFrame>
          </motion.div>

          <motion.div
            style={{ y: otpY }}
            whileHover={reduced ? undefined : { y: -4 }}
            className="absolute top-[118px] left-0 w-[220px] rounded-2xl border border-hairline bg-card p-3.5 shadow-float sm:-left-2 lg:-left-10"
          >
            <p className="text-[11px] font-medium text-muted-2">HDFC Bank · One-time code</p>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span className="font-mono text-[22px] font-semibold tracking-[0.06em] text-ink tabular">482 913</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-cobalt px-2 py-1 text-[11px] font-semibold text-white">
                <Copy className="size-3" aria-hidden />
                Copied
              </span>
            </div>
            <p className="mt-1.5 text-[11px] text-muted">Auto-clears in 30 s</p>
          </motion.div>

          <motion.div
            style={{ y: spendY }}
            whileHover={reduced ? undefined : { y: -4 }}
            className="absolute right-0 bottom-[70px] flex w-[208px] items-center gap-3 rounded-2xl border border-hairline bg-card p-3.5 shadow-float sm:-right-2 lg:-right-10"
          >
            <MiniRing />
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-muted-2">December spend</p>
              <p className="font-display text-[20px] leading-tight font-semibold tracking-tight text-ink tabular">₹{TOTAL.toLocaleString('en-IN')}</p>
              <p className="text-[11px] text-muted tabular">Food {FOOD_SHARE}% of spend</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
