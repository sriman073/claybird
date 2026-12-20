import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Package } from 'lucide-react'
import { SmsSpaceIcon } from './ui'
import { apps, statusLabel, studio } from '../data/studio'

export function Hero({ onExplore }: { onExplore: () => void }) {
  const reduced = useReducedMotion()
  const smsSpace = apps['sms-space']
  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="top" className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-x-0 top-[44%] bottom-0 -z-10 md:inset-y-0 md:right-0 md:left-auto md:w-[62%]" aria-hidden>
        <div className="ribbon [mask-image:linear-gradient(to_bottom,transparent,black_30%)] md:[mask-image:linear-gradient(to_right,transparent,black_22%)]">
          <div className="ribbon__band ribbon__band--a" />
          <div className="ribbon__band ribbon__band--b" />
          <div className="grain" />
        </div>
      </div>
      <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] items-center gap-12 pt-14 pb-16 md:w-[min(1200px,calc(100%-48px))] md:grid-cols-[1.1fr_0.9fr] md:pt-24 md:pb-28">
        <div>
          <motion.p
            {...rise(0)}
            className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-hairline bg-card px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            {studio.name} · {studio.city}
            <span className="text-hairline-strong" aria-hidden>
              ·
            </span>
            <span className="text-indigo-text">0 bytes sent to cloud</span>
          </motion.p>
          <motion.h1
            {...rise(0.06)}
            id="hero-title"
            className="mt-6 font-display text-[42px] leading-[1.04] font-semibold tracking-[-0.03em] text-balance sm:text-[56px] lg:text-[72px]"
          >
            <span className="text-ink">Calm, offline-first tools for your phone.</span>{' '}
            <span className="text-muted-2">Starting with SMS Space, which never goes online.</span>
          </motion.h1>
          <motion.p {...rise(0.12)} className="mt-6 max-w-xl text-[17px] leading-relaxed text-pretty text-muted md:text-lg">
            {smsSpace.tagline} No servers, no ads, no trackers. Your messages stay on your phone.
          </motion.p>
          <motion.div {...rise(0.18)} className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-2 rounded-full bg-indigo px-5 py-3 text-[15px] font-semibold text-on-indigo shadow-card transition-colors hover:bg-indigo-strong"
            >
              Explore SMS Space
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </button>
            <a
              href={studio.releasesUrl}
              className="inline-flex items-center gap-2 rounded-full border border-hairline-strong bg-card px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:border-ink/30"
            >
              <Package className="size-4" aria-hidden />
              GitHub Releases
            </a>
          </motion.div>
        </div>
        <motion.div
          {...(reduced ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] } })}
          className="relative mx-auto w-full max-w-[380px]"
        >
          <div className="rounded-[28px] border border-hairline bg-card p-5 shadow-card">
            <div className="flex items-center gap-3">
              <SmsSpaceIcon className="size-12" />
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold tracking-tight text-ink">{smsSpace.name}</p>
                <p className="text-[13px] text-muted-2">by {studio.name} · Android</p>
              </div>
              <span className="ml-auto shrink-0 rounded-full bg-amber-soft px-2.5 py-1 text-[11px] font-semibold text-amber">
                {statusLabel(smsSpace)}
              </span>
            </div>
            <div className="mt-5 space-y-2">
              {[
                { who: 'HDFC Bank', what: 'OTP 482913 · copied, clears in 30 s', tone: 'text-indigo-text' },
                { who: 'ICICI Bank', what: '₹349 to Swiggy · Food and dining', tone: 'text-success' },
                { who: '+91 98•• ••7 412', what: 'KYC .apk link · flagged as a scam', tone: 'text-danger' },
              ].map((row) => (
                <div key={row.who} className="rounded-2xl border border-hairline bg-canvas-2 px-3.5 py-2.5">
                  <p className="text-[13px] font-semibold text-ink">{row.who}</p>
                  <p className={`mt-0.5 font-mono text-[12px] ${row.tone}`}>{row.what}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[11px] text-muted-2">
              <span>android.permission.INTERNET</span>
              <span className="rounded bg-success-soft px-1.5 py-0.5 font-semibold text-success">ABSENT</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
