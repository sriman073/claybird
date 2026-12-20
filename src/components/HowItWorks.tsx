import { Download, ShieldCheck, Smartphone, Share2 } from 'lucide-react'
import { SectionHeading } from './ui'
import { FramedIcon } from './FramedIcon'

const STEPS = [
  { icon: Download, title: 'Install from a trusted place', body: 'Google Play once it’s live, or the signed APK on GitHub Releases.' },
  { icon: ShieldCheck, title: 'Agree, then set as default', body: 'Read the short notice and agree. Nothing is read before both.' },
  { icon: Smartphone, title: 'Sorted on the phone', body: 'Headers, codes, amounts and links are checked by rules on the device.' },
  { icon: Share2, title: 'Leaves only when you choose', body: 'Send, share, export or back up. Each is your own action.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-[min(1200px,calc(100%-32px))] md:w-[min(1200px,calc(100%-48px))]">
        <SectionHeading id="how-title" eyebrow="How It Works · SMS Space" title="From install to inbox in four steps." />
        <ol className="relative mt-14 grid gap-0 md:grid-cols-4 md:gap-8">
          <span className="absolute top-[18px] right-[12%] left-5 hidden h-px bg-hairline-strong md:block" aria-hidden />
          <span className="absolute top-5 bottom-5 left-[18px] w-px bg-hairline-strong md:hidden" aria-hidden />
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[36px_1fr] gap-4 pb-8 last:pb-0 md:block md:pb-0">
              <span className="relative z-10 inline-grid rounded-xl bg-canvas">
                <FramedIcon icon={step.icon} tone="indigo" />
              </span>
              <div className="md:mt-6">
                <p className="font-mono text-[11px] font-semibold text-indigo-text">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 font-display text-[17px] font-semibold tracking-tight text-ink">{step.title}</h3>
                <p className="mt-1.5 max-w-[16rem] text-[14px] leading-relaxed text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
