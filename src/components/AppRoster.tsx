import { ArrowUpRight, Plus, Route } from 'lucide-react'
import { FramedIcon } from './FramedIcon'
import { SmsSpaceIcon } from './ui'
import { ROADMAP_SLOT, STUDIO_APPS, statusLabel, type StudioApp } from '../data/studio'
import type { SheetId } from '../lib/sheets'

const STATUS_TONE: Record<StudioApp['status'], string> = {
  live: 'bg-success-soft text-success',
  'coming-soon': 'bg-cobalt-soft text-cobalt-text',
  'in-progress': 'bg-clay-soft text-clay-text',
  planned: 'bg-canvas-2 text-muted',
}

export function AppBadge({ app, size = 'lg' }: { app: StudioApp; size?: 'md' | 'lg' }) {
  if (app.id === 'sms-space') {
    return (
      <FramedIcon size={size}>
        <SmsSpaceIcon className="size-full !rounded-none" />
      </FramedIcon>
    )
  }
  return <FramedIcon icon={Route} tone={app.tone} size={size} />
}

/** Every app in STUDIO_APPS, then the open slot. Each app opens its tour. */
export function AppRoster({ onOpen }: { onOpen: (id: SheetId) => void }) {
  return (
    <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
      {STUDIO_APPS.map((app) => (
        <li
          key={app.id}
          data-tone={app.tone === 'clay' ? 'clay' : undefined}
          className="glass lumen group flex flex-col rounded-[20px] border border-hairline p-5 transition-colors duration-200 hover:border-hairline-strong"
        >
          <div className="flex items-start justify-between gap-3">
            <AppBadge app={app} />
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${STATUS_TONE[app.status]}`}>{statusLabel(app)}</span>
          </div>
          <h3 className="mt-4 font-display text-[19px] font-semibold tracking-tight text-ink">
            {app.sheet ? (
              <button
                type="button"
                onClick={() => app.sheet && onOpen(app.sheet)}
                className="text-left after:absolute after:inset-0 after:rounded-[20px] after:content-['']"
              >
                {app.name}
              </button>
            ) : (
              app.name
            )}
          </h3>
          <p className="font-mono text-[11px] tracking-[0.04em] text-muted-2">{app.category}</p>
          <p className="mt-3 text-[14px] leading-relaxed text-muted">{app.tagline}</p>
          {app.sheet && (
            <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-indigo-text" aria-hidden>
              Take the tour
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          )}
        </li>
      ))}
      <li className="flex flex-col rounded-[20px] border border-dashed border-hairline-strong p-5">
        <FramedIcon icon={Plus} tone="neutral" size="lg" />
        <h3 className="mt-4 font-display text-[19px] font-semibold tracking-tight text-ink">{ROADMAP_SLOT.title}</h3>
        <p className="font-mono text-[11px] tracking-[0.04em] text-muted-2">Next Claybird app · In design</p>
        <p className="mt-3 text-[14px] leading-relaxed text-muted">{ROADMAP_SLOT.body}</p>
      </li>
    </ul>
  )
}
