import type { ReactNode } from 'react'
import { Car, Maximize2 } from 'lucide-react'
import { SectionHeading } from './ui'
import { SmsSpacePhone } from '../sheets/InboxSheet'
import { SpendDonut } from '../sheets/FinanceSheet'
import { HeaderPlayground } from '../sheets/ScamSheet'
import { ManifestInspector } from '../sheets/PrivacySheet'
import type { SheetId } from '../lib/sheets'
import { apps, statusLabel } from '../data/studio'

interface CardProps {
  id: SheetId
  title: string
  blurb: string
  wash: string
  className?: string
  onOpen: (id: SheetId) => void
  children: ReactNode
}

function BentoCard({ id, title, blurb, wash, className = '', onOpen, children }: CardProps) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[24px] border border-hairline bg-card shadow-card transition-[border-color,transform] duration-200 hover:border-hairline-strong ${className}`}
    >
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full opacity-60 blur-3xl transition-opacity duration-300 group-hover:opacity-90 dark:opacity-20 dark:group-hover:opacity-35"
        style={{ background: wash }}
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-4 p-6 pb-4">
        <div>
          <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
            <button
              type="button"
              onClick={() => onOpen(id)}
              className="text-left after:absolute after:inset-0 after:z-0 after:content-['']"
            >
              {title}
            </button>
          </h3>
          <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-muted">{blurb}</p>
        </div>
        <button
          type="button"
          onClick={() => onOpen(id)}
          className="relative z-10 grid size-9 shrink-0 place-items-center rounded-[10px] border border-hairline bg-card text-muted transition-colors group-hover:border-hairline-strong group-hover:text-ink"
          aria-label={`Expand: ${title}`}
          tabIndex={-1}
        >
          <Maximize2 className="size-4" aria-hidden />
        </button>
      </div>
      <div className="relative z-10 flex flex-1 flex-col px-6 pb-6">{children}</div>
    </article>
  )
}

/** A tiny road-trip strip: three stops joined by a dashed road, with the convoy partway along. */
function RouteStrip() {
  const stops = ['Start', 'Lunch stop', 'Stay']
  return (
    <div aria-hidden className="relative pt-1">
      <div className="absolute top-[13px] right-3 left-3 border-t-2 border-dashed border-hairline-strong" />
      <div className="absolute top-[12px] left-3 h-[3px] w-[46%] rounded-full bg-indigo" />
      <div className="relative flex justify-between">
        {stops.map((stop, i) => (
          <div key={stop} className="flex flex-col items-center gap-1.5">
            <span className={`size-[11px] rounded-full border-2 ${i === 0 ? 'border-indigo bg-indigo' : 'border-hairline-strong bg-card'}`} />
            <span className="font-mono text-[10px] text-muted-2">{stop}</span>
          </div>
        ))}
      </div>
      <span className="absolute top-[3px] left-[calc(46%-6px)] grid size-[22px] place-items-center rounded-full bg-coral text-white shadow-card">
        <Car className="size-3" strokeWidth={2.5} />
      </span>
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
          eyebrow="Apps · SMS Space"
          title="Everything an SMS app should do, and nothing it shouldn't."
          lead="Try each part right here, then open a card for the full tour."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-12 md:gap-5">
          <BentoCard
            id="inbox"
            title="Smart Inbox & 1-tap OTPs"
            blurb="Personal, OTP, Finance, Bills & Travel and Offers, sorted on your phone."
            wash="radial-gradient(circle, #8d93f6, transparent 70%)"
            className="md:col-span-7"
            onOpen={onOpen}
          >
            <div className="flex-1 rounded-2xl bg-canvas-2 px-3 pt-4 pb-2">
              <SmsSpacePhone compact />
            </div>
          </BentoCard>
          <BentoCard
            id="finance"
            title="Offline finance, PDF & Excel"
            blurb="Bank SMS become a monthly ledger. Export a visual PDF or a 3-sheet workbook."
            wash="radial-gradient(circle, #74cdf2, transparent 70%)"
            className="md:col-span-5"
            onOpen={onOpen}
          >
            <div className="flex flex-1 items-center justify-center rounded-2xl bg-canvas-2 p-4">
              <SpendDonut size={176} />
            </div>
          </BentoCard>
          <BentoCard
            id="scam-guard"
            title="TRAI DLT decoder & Scam Guard"
            blurb="Reads the sender header and flags messages that pretend to be someone else."
            wash="radial-gradient(circle, #ff9c7a, transparent 70%)"
            className="md:col-span-4"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col justify-center rounded-2xl bg-canvas-2 p-4">
              <HeaderPlayground compact />
            </div>
          </BentoCard>
          <BentoCard
            id="privacy-proof"
            title="Zero internet, by design"
            blurb="The permission that would let it go online isn't there. Check the manifest."
            wash="radial-gradient(circle, #6e5ff2, transparent 70%)"
            className="md:col-span-4"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col justify-center">
              <ManifestInspector compact />
            </div>
          </BentoCard>
          <BentoCard
            id="wandrly"
            title="Also from Claybird"
            blurb="Wandrly, for group road trips and fair cost splits, plus a note from the studio."
            wash="radial-gradient(circle, #ffc27a, transparent 70%)"
            className="md:col-span-4"
            onOpen={onOpen}
          >
            <div className="flex flex-1 flex-col justify-center gap-4 rounded-2xl border border-hairline bg-canvas-2 p-4">
              <RouteStrip />
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold tracking-tight text-ink">{wandrly.name}</p>
                  <p className="mt-0.5 text-[13px] text-muted">{wandrly.tagline}</p>
                </div>
                <span className="shrink-0 rounded-full bg-amber-soft px-2.5 py-1 text-[11px] font-semibold text-amber">
                  {statusLabel(wandrly)}
                </span>
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  )
}
