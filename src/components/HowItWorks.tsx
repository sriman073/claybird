import { SectionHeading } from './ui'

const STEPS = [
  {
    n: '01',
    title: 'Install from a trusted place',
    body: 'Google Play, once it is live, or the signed APK on GitHub Releases. Avoid copies from anywhere else.',
  },
  {
    n: '02',
    title: 'Agree, then make it your SMS app',
    body: 'Read the short privacy notice and agree. Then set SMS Space as your default SMS app. Nothing is read before both.',
  },
  {
    n: '03',
    title: 'Sorting happens on the phone',
    body: 'Headers, OTPs, amounts and links are checked by rules on your phone. No message is uploaded to decide anything.',
  },
  {
    n: '04',
    title: 'Data leaves only when you choose',
    body: 'Send an SMS, share a PDF, export to Excel or save an encrypted backup. Each one is your decision.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-[min(1200px,calc(100%-32px))] md:w-[min(1200px,calc(100%-48px))]">
        <SectionHeading id="how-title" eyebrow="How It Works" title="Four steps, and the internet is never one of them." />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.n} className="relative rounded-[20px] border border-hairline bg-card p-6">
              <p className="font-mono text-[12px] font-semibold text-indigo-text">{step.n}</p>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
