import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpRight,
  Download,
  FileText,
  Inbox,
  Map,
  Package,
  PieChart,
  Plus,
  Route,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  WifiOff,
} from 'lucide-react'
import { SectionHeading } from './ui'
import { AppIcon } from './AppIcon'
import { FramedIcon } from './FramedIcon'
import { BentoCard, CardDeck } from './CardDeck'
import { SmsSpacePhone } from '../sheets/InboxSheet'
import { ExportFormats, SpendDonut } from '../sheets/FinanceSheet'
import { HeaderPlayground } from '../sheets/ScamSheet'
import { ManifestInspector } from '../sheets/PrivacySheet'
import { AiPlanner, ConvoyBoard, SettleUp, TripDays } from '../sheets/wandrly/demos'
import { APP_IDS, ROADMAP_SLOT, apps, privacy, statusLabel, studio, type AppId, type StudioApp } from '../data/studio'
import { useAppTab } from '../lib/appTab'
import type { SheetId } from '../lib/sheets'
import { EASE } from '../lib/motion'

const ACCENT: Record<AppId, { pill: string; badge: string }> = {
  'sms-space': { pill: 'bg-cobalt', badge: 'bg-cobalt-soft text-cobalt-text' },
  wandrly: { pill: 'bg-emerald', badge: 'bg-emerald-soft text-emerald-text' },
}

/** The segmented control at the top of #apps: one tab per app, each in its own brand colour. */
function AppSwitcher({ value, onChange, panelId }: { value: AppId; onChange: (id: AppId) => void; panelId: string }) {
  const reduced = useReducedMotion()
  const pillId = useId()
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})

  const onKey = (e: KeyboardEvent) => {
    const i = APP_IDS.indexOf(value)
    const next = e.key === 'ArrowRight' ? APP_IDS[(i + 1) % APP_IDS.length] : e.key === 'ArrowLeft' ? APP_IDS[(i - 1 + APP_IDS.length) % APP_IDS.length] : null
    if (!next) return
    e.preventDefault()
    onChange(next)
    refs.current[next]?.focus()
  }

  return (
    <div className="sticky top-[72px] z-20 mt-6 flex justify-center py-2 md:justify-start">
      <div
        role="tablist"
        aria-label="Claybird apps"
        onKeyDown={onKey}
        className="inline-flex gap-1 rounded-full border border-hairline bg-card/85 p-1 shadow-float backdrop-blur-md backdrop-saturate-150"
      >
        {APP_IDS.map((id) => {
          const app = apps[id]
          const active = id === value
          return (
            <button
              key={id}
              ref={(el) => {
                refs.current[id] = el
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(id)}
              className={`relative inline-flex items-center gap-2 rounded-full py-2 pr-4 pl-2 text-[14px] font-semibold transition-[color,transform] duration-200 active:scale-[0.97] ${
                active ? 'text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`app-tab-${pillId}`}
                  className={`absolute inset-0 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] ${ACCENT[id].pill}`}
                  transition={reduced ? { duration: 0 } : { duration: 0.38, ease: EASE }}
                  aria-hidden
                />
              )}
              <AppIcon id={id} className={`relative size-6 ${active ? 'ring-1 ring-white/45' : ''}`} />
              <span className="relative">{app.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

const LINK =
  'group inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-card px-3.5 py-2 text-[13px] font-semibold text-ink transition-[border-color,transform] duration-200 hover:border-ink/30 active:scale-[0.97]'

/** The compact strip that opens each app's module: icon, name, status, and where to go next. */
function AppStrip({ app, actions }: { app: StudioApp; actions: ReactNode }) {
  const id = app.id as AppId
  return (
    <div className="flex flex-col gap-5 rounded-[22px] border border-hairline bg-card/70 p-5 shadow-edge md:flex-row md:items-center md:justify-between md:p-6">
      <div className="flex min-w-0 items-center gap-4">
        <AppIcon id={id} className="size-14 shadow-card" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-[24px] leading-tight font-semibold tracking-tight text-ink">{app.name}</h3>
            <span className={`rounded-full px-2.5 py-1 text-[11.5px] font-semibold ${ACCENT[id].badge}`}>
              {statusLabel(app)} · {app.platform}
            </span>
          </div>
          <p className="mt-1 font-mono text-[11.5px] tracking-[0.03em] text-muted-2">{app.category}</p>
          <p className="mt-1.5 max-w-xl text-[14.5px] leading-relaxed text-muted">{app.tagline}</p>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>
    </div>
  )
}

const FLOW = [
  { icon: Download, title: 'Install from a trusted place', body: 'Google Play once it’s live, or the signed APK on GitHub Releases.' },
  { icon: ShieldCheck, title: 'Agree, then set as default', body: 'Nothing is read before you agree to the short notice.' },
  { icon: Smartphone, title: 'Sorted on the phone', body: 'Headers, codes, amounts and links are checked on the device.' },
  { icon: Share2, title: 'Leaves only when you choose', body: 'Send, share, export or back up: each is your own action.' },
]

/** SMS Space's offline flow, folded into four short steps inside its tab. */
function FlowStrip() {
  return (
    <div className="rounded-[22px] border border-hairline bg-canvas-2/60 p-5 md:p-6">
      <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-cobalt-text uppercase">How SMS Space works, offline</p>
      <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {FLOW.map((step, i) => (
          <li key={step.title} className="flex gap-3">
            <FramedIcon icon={step.icon} tone="cobalt" size="sm" className="mt-0.5" />
            <div>
              <p className="text-[14px] font-semibold text-ink">
                <span className="mr-1.5 font-mono text-[11px] text-cobalt-text">{String(i + 1).padStart(2, '0')}</span>
                {step.title}
              </p>
              <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function SmsSpaceModule({ onOpen }: { onOpen: (id: SheetId) => void }) {
  const app = apps['sms-space']
  return (
    <div className="space-y-6">
      <AppStrip
        app={app}
        actions={
          <>
            <a href={studio.releasesUrl} className={LINK}>
              <Package className="size-4" aria-hidden />
              GitHub Releases
            </a>
            <a href={privacy.smsSpaceUrl} className={LINK}>
              <FileText className="size-4" aria-hidden />
              Privacy Policy v{privacy.noticeVersion}
            </a>
          </>
        }
      />
      <CardDeck count={4} label="SMS Space feature cards">
        <BentoCard
          id="inbox"
          title="Smart Inbox & 1-tap OTPs"
          blurb="Five categories, sorted on the phone. Codes copy in one tap."
          icon={Inbox}
          tone="cobalt"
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
          icon={PieChart}
          tone="indigo"
          className="md:col-span-6 lg:col-span-5"
          onOpen={onOpen}
        >
          <div className="flex flex-1 flex-col gap-5">
            <div className="flex justify-center">
              <SpendDonut size={176} legend="compact" />
            </div>
            <div className="mt-auto">
              <ExportFormats />
            </div>
          </div>
        </BentoCard>
        <BentoCard
          id="scam-guard"
          title="TRAI DLT decoder & Scam Guard"
          blurb="Reads the sender header. Flags what pretends to be a bank."
          icon={ShieldCheck}
          tone="success"
          className="md:col-span-6 lg:col-span-5"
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
          icon={WifiOff}
          tone="indigo"
          className="md:col-span-6 lg:col-span-7"
          onOpen={onOpen}
        >
          <div className="flex flex-1 flex-col justify-center">
            <ManifestInspector compact />
          </div>
        </BentoCard>
      </CardDeck>
      <FlowStrip />
    </div>
  )
}

function WandrlyModule({ onOpen }: { onOpen: (id: SheetId) => void }) {
  const app = apps.wandrly
  return (
    <div className="space-y-6">
      <AppStrip
        app={app}
        actions={
          app.webUrl && (
            <a
              href={app.webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-emerald px-4.5 py-2.5 text-[14px] font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-emerald-strong active:scale-[0.97]"
            >
              Open Wandrly
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )
        }
      />
      <CardDeck count={4} label="Wandrly feature cards" accent="emerald">
        <BentoCard
          id="wandrly-plan"
          title="Plan the trip together"
          blurb="One shared plan: the route, the stops for each day, the budget."
          icon={Route}
          tone="emerald"
          className="md:col-span-6 lg:col-span-7"
          onOpen={onOpen}
        >
          <TripDays compact />
        </BentoCard>
        <BentoCard
          id="wandrly-convoy"
          title="Live map & convoy"
          blurb="Everyone who is sharing, on today’s route. One tap tells the group."
          icon={Map}
          tone="emerald"
          className="md:col-span-6 lg:col-span-5"
          onOpen={onOpen}
        >
          <ConvoyBoard compact />
        </BentoCard>
        <BentoCard
          id="wandrly-split"
          title="Split costs & settle up"
          blurb="One expense list, then the fewest payments that settle it."
          icon={Wallet}
          tone="emerald"
          className="md:col-span-6 lg:col-span-5"
          onOpen={onOpen}
        >
          <SettleUp compact />
        </BentoCard>
        <BentoCard
          id="wandrly-ideas"
          title="Plan with AI & route ideas"
          blurb="Ask for a day, a drive or a stay; find real places from OpenStreetMap."
          icon={Sparkles}
          tone="emerald"
          className="md:col-span-6 lg:col-span-7"
          onOpen={onOpen}
        >
          <AiPlanner compact />
        </BentoCard>
      </CardDeck>
      <p className="text-center text-[12.5px] text-muted-2 md:text-left">
        The cards use Wandrly’s own demo trip, Goa Coastal Run, with sample people and amounts.
      </p>
    </div>
  )
}

/** A quiet strip after the showcase: the next app will slot into the same switcher. */
function RoadmapStrip() {
  return (
    <div className="mt-12 flex flex-col gap-4 rounded-[22px] border border-dashed border-hairline-strong p-5 md:flex-row md:items-center md:gap-5 md:p-6">
      <FramedIcon icon={Plus} tone="neutral" size="lg" />
      <div className="min-w-0 flex-1">
        <p className="font-display text-[18px] font-semibold tracking-tight text-ink">{ROADMAP_SLOT.title}</p>
        <p className="mt-1 text-[14px] leading-relaxed text-muted">
          {ROADMAP_SLOT.body} The next Claybird app will take its place in the switcher above as it ships to Google Play.
        </p>
      </div>
      <span className="self-start rounded-full bg-canvas-2 px-3 py-1 font-mono text-[11px] font-semibold text-muted md:self-center">Next app · In design</span>
    </div>
  )
}

export function Apps({ onOpen }: { onOpen: (id: SheetId) => void }) {
  const [app, setApp] = useAppTab()
  const reduced = useReducedMotion()
  const panelId = useId()
  return (
    <section id="apps" aria-labelledby="apps-title" className="relative scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto w-[min(1200px,calc(100%-32px))] md:w-[min(1200px,calc(100%-48px))]">
        <SectionHeading
          id="apps-title"
          eyebrow="Apps · Claybird studio"
          title="Two apps, built the same careful way."
          lead="Pick an app. Every card below is live: tap, switch and try it with sample data, or open it for the full tour."
        />
        <AppSwitcher value={app} onChange={setApp} panelId={panelId} />
        <div id={panelId} role="tabpanel" aria-labelledby={`tab-${app}`} className="mt-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={app}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0.12 : 0.32, ease: EASE }}
            >
              {app === 'wandrly' ? <WandrlyModule onOpen={onOpen} /> : <SmsSpaceModule onOpen={onOpen} />}
            </motion.div>
          </AnimatePresence>
        </div>
        <RoadmapStrip />
      </div>
    </section>
  )
}
