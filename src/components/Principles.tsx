import { ArrowUpRight, Gauge, Palette, ShieldCheck, Sprout, type LucideIcon } from 'lucide-react'
import { FramedIcon } from './FramedIcon'
import { Eyebrow } from './ui'
import { privacy } from '../data/studio'

interface Row {
  label: string
  icon: LucideIcon
  title: string
  body: string
  badges: string[]
  link?: { href: string; label: string }
}

const ROWS: Row[] = [
  {
    label: 'Design & flow',
    icon: Palette,
    title: 'Design and flow come first',
    body: 'Calm screens, clear words and interactions that feel smooth on an everyday phone, not only on the newest one.',
    badges: [],
  },
  {
    label: 'Value',
    icon: Gauge,
    title: 'Value over noise',
    body: 'Free-first utility with no ad clutter and no dark patterns. If anything is ever paid, it is optional, fair and low-cost.',
    badges: ['No ads', 'No trackers'],
  },
  {
    label: 'Privacy',
    icon: ShieldCheck,
    title: 'Privacy and restraint by default',
    body: 'An app asks only for the permissions it truly needs. SMS Space goes furthest: it never declares internet access, keeps its data in an encrypted database and reads nothing before you agree.',
    badges: ['INTERNET · absent', 'SQLCipher · AES-256', `DPDP Notice v${privacy.noticeVersion}`],
    link: { href: privacy.smsSpaceUrl, label: 'Read the SMS Space privacy policy' },
  },
  {
    label: 'Real life',
    icon: Sprout,
    title: 'Built for real everyday life',
    body: 'Each app starts from how people in India already live: TRAI SMS headers and UPI alerts in SMS Space, group road trips and shared costs in Wandrly.',
    badges: ['TRAI DLT', 'UPI', 'Rupees first'],
  },
]

/** How Claybird builds every app: a sticky intro on the left, the standards as a spec list on the right. */
export function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-title" className="relative scroll-mt-16 border-t border-hairline bg-canvas-2 py-20 md:py-28">
      <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] gap-10 md:w-[min(1200px,calc(100%-48px))] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Eyebrow>Studio craft standards</Eyebrow>
          <h2 id="principles-title" className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance text-ink md:text-[40px] md:leading-[1.1]">
            How Claybird builds every app.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-pretty text-muted md:text-lg">
            Four rules every app has to meet before it ships. The tags show where SMS Space and Wandrly meet them today.
          </p>
        </div>
        <dl className="border-t border-hairline-strong">
          {ROWS.map((row) => (
            <div key={row.label} className="grid gap-x-6 gap-y-3 border-b border-hairline py-6 sm:grid-cols-[150px_1fr]">
              <dt className="flex items-center gap-2.5 self-start font-mono text-[12px] tracking-[0.08em] text-muted-2 uppercase sm:pt-0.5">
                <FramedIcon icon={row.icon} tone="indigo" size="sm" />
                {row.label}
              </dt>
              <dd>
                <p className="font-display text-[18px] font-semibold tracking-tight text-ink">{row.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{row.body}</p>
                {row.badges.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {row.badges.map((b) => (
                    <span key={b} className="inline-block rounded-md border border-hairline bg-card px-2 py-1 font-mono text-[11px] whitespace-nowrap text-ink shadow-edge">
                      {b}
                    </span>
                  ))}
                </div>
                )}
                {row.link && (
                  <a href={row.link.href} className="group mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-indigo-text">
                    {row.link.label}
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
