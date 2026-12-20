import { SectionHeading } from './ui'

const STEPS = [
  { title: 'Install from a trusted place', body: 'Google Play once it’s live, or the signed APK on GitHub Releases.' },
  { title: 'Agree, then set as default', body: 'Read the short notice and agree. Nothing is read before both.' },
  { title: 'Sorted on the phone', body: 'Headers, codes, amounts and links are checked by rules on the device.' },
  { title: 'Leaves only when you choose', body: 'Send, share, export or back up. Each is your own action.' },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-[min(1200px,calc(100%-32px))] md:w-[min(1200px,calc(100%-48px))]">
        <SectionHeading id="how-title" eyebrow="How It Works" title="From install to inbox in four steps." />
        <ol className="relative mt-14 grid gap-0 md:grid-cols-4 md:gap-8">
          <span className="absolute top-[15px] right-[12%] left-4 hidden h-px bg-hairline-strong md:block" aria-hidden />
          <span className="absolute top-4 bottom-4 left-[15px] w-px bg-hairline-strong md:hidden" aria-hidden />
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[32px_1fr] gap-4 pb-8 last:pb-0 md:block md:pb-0">
              <span className="relative z-10 grid size-8 place-items-center rounded-full border border-hairline-strong bg-canvas font-mono text-[12px] font-semibold text-indigo-text">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="md:mt-6">
                <h3 className="font-display text-[17px] font-semibold tracking-tight text-ink">{step.title}</h3>
                <p className="mt-1.5 max-w-[16rem] text-[14px] leading-relaxed text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
