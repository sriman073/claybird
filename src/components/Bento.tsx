import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from './ui'
import { SmsSpacePhone } from '../sheets/InboxSheet'
import { ExportFormats, SpendDonut } from '../sheets/FinanceSheet'
import { HeaderPlayground } from '../sheets/ScamSheet'
import { ManifestInspector } from '../sheets/PrivacySheet'
import type { SheetId } from '../lib/sheets'
import { apps, statusLabel } from '../data/studio'

interface CardProps {
  id: SheetId
  title: string
  blurb: string
  className?: string
  onOpen: (id: SheetId) => void
  children: ReactNode
}

function BentoCard({ id, title, blurb, className = '', onOpen, children }: CardProps) {
  return (
    <article
      className={`group relative flex flex-col rounded-[22px] border border-hairline bg-card shadow-edge transition-colors duration-200 hover:border-hairline-strong ${className}`}
    >
      <div className="flex items-start justify-between gap-4 p-6 pb-5">
        <div>
          <h3 className="font-display text-[19px] font-semibold tracking-tight text-ink">
            <button
              type="button"
              onClick={() => onOpen(id)}
              className="text-left after:absolute after:inset-0 after:z-0 after:rounded-[22px] after:content-['']"
            >
              {title}
            </button>
          </h3>
          <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-muted">{blurb}</p>
        </div>
        <span
          className="grid size-8 shrink-0 place-items-center rounded-full border border-hairline text-muted-2 transition-colors duration-200 group-hover:border-hairline-strong group-hover:text-ink"
          aria-hidden
        >
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-px group-hover:-translate-y-px" />
        </span>
      </div>
      <div className="@container relative z-10 flex flex-1 flex-col px-6 pb-6">{children}</div>
    </article>
  )
}

/** Wandrly's trip and split card: a route chip, three stops and the settled split. */
function TripCard() {
  const stops = [
    { place: 'Hyderabad', note: 'Sat 5:30 AM' },
    { place: 'Hampi', note: 'Lunch and a walk' },
    { place: 'Goa', note: 'Check-in 7 PM' },
  ]
  return (
    <div className="stage-clay rounded-2xl border border-hairline p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-card px-2.5 py-1 font-mono text-[11px] font-semibold whitespace-nowrap text-ink shadow-edge">
          HYD → GOA · 4 friends
        </span>
        <span className="flex -space-x-1.5" aria-hidden>
          {['#E5603F', '#6E5FF2', '#2C8DF0', '#34B3C9'].map((c, i) => (
            <span key={c} className="grid size-5 place-items-center rounded-full border-2 border-card text-[9px] font-bold text-white" style={{ background: c }}>
              {'SRAK'[i]}
            </span>
          ))}
        </span>
      </div>
      <ol className="mt-4 space-y-0">
        {stops.map((s, i) => (
          <li key={s.place} className="relative flex gap-3 pb-3 last:pb-0">
            {i < stops.length - 1 && <span className="absolute top-3 left-[4.5px] h-full w-px bg-hairline-strong" aria-hidden />}
            <span className={`relative mt-1 size-2.5 shrink-0 rounded-full ${i === 0 ? 'bg-coral' : 'border border-hairline-strong bg-card'}`} aria-hidden />
            <p className="flex min-w-0 flex-1 items-baseline justify-between gap-2 text-[13px]">
              <span className="font-medium text-ink">{s.place}</span>
              <span className="truncate text-[12px] text-muted-2">{s.note}</span>
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex items-center justify-between gap-2 border-t border-hairline pt-3 text-[13px]">
        <span className="text-muted">Split settled</span>
        <span className="font-semibold text-ink tabular">₹4,850 / person</span>
      </p>
    </div>
  )
}

export function Bento({ onOpen }: { onOpen: (id: SheetId) => void }) {
  const wandrly = apps.wandrly
  return (
    <section id="apps" aria-labelledby="apps-title" className="relative scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto w-[min(1200px,calc(100%-32px))] md:w-[min(1200px,calc(100%-48px))]">
        <SectionHeading
          id="apps-title"
          eyebrow="SMS Space · Try it here"
          title="Everything an SMS app should do, and nothing it shouldn't."
          lead="Each card works. Open one for the full tour."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-12 md:gap-5">
          <BentoCard
            id="inbox"
            title="Smart Inbox & 1-tap OTPs"
            blurb="Five categories, sorted on the phone. Codes copy in one tap."
            className="md:col-span-6 lg:col-span-7"
            onOpen={onOpen}
          >
            <div className="stage flex flex-1 items-end justify-center rounded-2xl border border-hairline px-4 pt-6">
              <div className="-mb-px w-full max-w-[272px] [&>div]:rounded-b-none [&>div]:border-b-0 [&>div>div]:rounded-b-none">
                <SmsSpacePhone compact />
              </div>
            </div>
          </BentoCard>
          <BentoCard
            id="finance"
            title="Offline finance, PDF & Excel"
            blurb="Bank alerts become a monthly ledger you can export."
            className="md:col-span-6 lg:col-span-5"
            onOpen={onOpen}
          >
            <div className="grid flex-1 content-center items-center gap-5 @[400px]:grid-cols-[auto_1fr]">
              <div className="justify-self-center">
                <SpendDonut size={168} legend={false} />
              </div>
              <ExportFormats />
            </div>
          </BentoCard>
          <BentoCard
            id="scam-guard"
            title="DLT decoder & Scam Guard"
            blurb="Reads the sender header. Flags what pretends to be a bank."
            className="md:col-span-6 lg:col-span-4"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col justify-center">
              <HeaderPlayground compact />
            </div>
          </BentoCard>
          <BentoCard
            id="privacy-proof"
            title="Zero internet, by design"
            blurb="The permission to go online was never declared."
            className="md:col-span-6 lg:col-span-4"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col justify-center">
              <ManifestInspector compact />
            </div>
          </BentoCard>
          <BentoCard
            id="wandrly"
            title={`Next: ${wandrly.name}`}
            blurb={`Group road trips and fair splits. ${statusLabel(wandrly)}.`}
            className="md:col-span-12 lg:col-span-4"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col justify-center">
              <TripCard />
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
