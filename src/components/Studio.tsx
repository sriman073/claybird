import { HeartHandshake, MapPinned, User } from 'lucide-react'
import { FramedIcon } from './FramedIcon'
import { ClaybirdMark, Eyebrow } from './ui'
import { STUDIO_APPS, studio } from '../data/studio'

const FACTS = [
  { icon: User, title: 'One person, start to finish', body: 'Design, code, testing and every email come from the same desk.' },
  { icon: HeartHandshake, title: 'Free wherever possible', body: `Both apps are free and carry no ads. Anything paid later stays fair and low-cost.` },
  { icon: MapPinned, title: `Made in ${studio.city}`, body: 'For everyday life in India first, and useful anywhere.' },
]

/** About Claybird: why the studio exists, in its own plain voice. */
export function Studio() {
  const founder = studio.founder
  return (
    <section id="studio" aria-labelledby="studio-title" className="relative scroll-mt-16 overflow-hidden border-t border-hairline py-20 md:py-28">
      <ClaybirdMark mono className="pointer-events-none absolute -right-16 -bottom-20 size-[360px] opacity-[0.05]" />
      <div className="relative mx-auto grid w-[min(1200px,calc(100%-32px))] gap-12 md:w-[min(1200px,calc(100%-48px))] lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <Eyebrow>About Claybird · Why we build</Eyebrow>
          <h2 id="studio-title" className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance text-ink md:text-[44px] md:leading-[1.08]">
            Everyday problems deserve better apps.
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-[16.5px] leading-relaxed text-pretty text-ink-2 md:text-[17.5px]">
            <p>
              {studio.name} is an independent, one-person studio in {studio.city}. It makes apps for everyday problems,
              including the small ones most people have quietly learned to live with.
            </p>
            <p className="text-muted">
              Most free utility apps ask for a bad trade. They are packed with ads, clumsy to use, or locked behind a
              subscription that still doesn't feel good to use.
            </p>
            <p>
              {studio.name} is here to raise that bar: fast, thoughtful apps with clean screens, smooth flows and real
              use. Free wherever possible. If a feature is ever paid, it will be fair, low-cost and worth it first, and
              never ad clutter or dark patterns.
            </p>
          </div>
          {founder.showPublicly && (
            <p className="mt-6 text-[14px] text-muted">
              Made by{' '}
              {founder.portfolioUrl ? (
                <a href={founder.portfolioUrl} className="font-semibold text-indigo-text underline decoration-1 underline-offset-4">
                  {founder.name}
                </a>
              ) : (
                <span className="font-semibold text-ink">{founder.name}</span>
              )}
              .
            </p>
          )}
        </div>
        <ul className="grid content-start gap-3">
          {FACTS.map(({ icon, title, body }) => (
            <li key={title} className="glass flex gap-4 rounded-[20px] border border-hairline p-5">
              <FramedIcon icon={icon} tone="indigo" />
              <div>
                <p className="font-display text-[17px] font-semibold tracking-tight text-ink">{title}</p>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">{body}</p>
              </div>
            </li>
          ))}
          <li className="px-1 pt-1 font-mono text-[11.5px] tracking-[0.04em] text-muted-2">
            {STUDIO_APPS.length} apps so far: {STUDIO_APPS.map((a) => a.name).join(' and ')}.
          </li>
        </ul>
      </div>
    </section>
  )
}
