import type { ReactNode } from 'react'
import { BarChart3, Inbox, Map as MapIcon, Plus, Receipt, Route, Search, Tag, Users, Wallet } from 'lucide-react'
import { ClaybirdMark, SmsSpaceIcon } from './ui'
import { FramedIcon } from './FramedIcon'
import { STUDIO_APPS, statusLabel, ROADMAP_SLOT } from '../data/studio'

/** A crisp Android frame: one bezel, one screen, a punch-hole camera. */
export function AndroidFrame({ children, width = 300, className = '' }: { children: ReactNode; width?: number; className?: string }) {
  return (
    <div
      className={`relative rounded-[42px] border border-hairline-strong bg-card p-[7px] shadow-float ${className}`}
      style={{ width }}
    >
      <div className="relative overflow-hidden rounded-[35px] bg-canvas">
        <div className="flex items-center justify-between px-6 pt-3 pb-1 font-mono text-[10px] text-muted-2" aria-hidden>
          <span>9:41</span>
          <span className="absolute top-2.5 left-1/2 size-[9px] -translate-x-1/2 rounded-full bg-ink" />
          <span>82%</span>
        </div>
        {children}
      </div>
    </div>
  )
}

const ROWS = [
  { name: 'Amma', initial: 'A', tint: 'bg-[#E6EEFF] text-[#1659D1] dark:bg-[#16233F] dark:text-[#6EA6FF]', time: '9:38', text: 'Reached home safely. Call when free.', tag: 'Personal', unread: true },
  { name: 'HDFC Bank', initial: 'H', tint: 'bg-[#EFEDFF] text-[#4535B8] dark:bg-[#221F4D] dark:text-[#AEA4FF]', time: '9:36', text: 'OTP 482913 for NetBanking login', tag: 'OTP', unread: true },
  { name: 'ICICI Bank', initial: 'I', tint: 'bg-[#E3F6EC] text-[#0B7A4B] dark:bg-[#123326] dark:text-[#4ED19A]', time: '8:12', text: '₹349.00 debited via UPI to Swiggy', tag: 'Finance' },
  { name: 'IRCTC', initial: 'I', tint: 'bg-[#FFF3DC] text-[#8A4B00] dark:bg-[#3A2A10] dark:text-[#FFC163]', time: 'Yest.', text: 'PNR 4521986730 · B2 34 · HYB to MAS', tag: 'Travel' },
  { name: 'Airtel', initial: 'A', tint: 'bg-[#FFF3DC] text-[#8A4B00] dark:bg-[#3A2A10] dark:text-[#FFC163]', time: 'Yest.', text: 'Postpaid bill ₹599 due on 24 Dec', tag: 'Bills' },
  { name: 'Zomato', initial: 'Z', tint: 'bg-canvas-3 text-muted-2', time: 'Mon', text: 'Flat 40% off on your next order', tag: 'Offers · silent' },
]

/** SMS Space's inbox, drawn flat: hairline rows, cobalt accents, no nested cards. */
export function SmsSpaceInbox() {
  return (
    <div className="pb-2">
      <div className="flex items-center justify-between px-5 pt-2 pb-3">
        <p className="font-display text-[20px] font-semibold tracking-tight text-ink">Inbox</p>
        <Search className="size-[18px] text-muted-2" aria-hidden />
      </div>
      <div className="flex gap-1.5 px-4 pb-2.5">
        {['All', 'OTP', 'Finance', 'Bills'].map((chip, i) => (
          <span
            key={chip}
            className={`rounded-full px-3 py-1 text-[11px] font-medium ${i === 0 ? 'bg-cobalt text-white' : 'bg-canvas-2 text-muted'}`}
          >
            {chip}
          </span>
        ))}
      </div>
      <ul className="border-t border-hairline">
        {ROWS.map((row) => (
          <li key={row.name + row.time} className="flex gap-3 border-b border-hairline px-4 py-2.5 last:border-0">
            <span className={`grid size-8 shrink-0 place-items-center rounded-full text-[12px] font-semibold ${row.tint}`}>{row.initial}</span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className={`truncate text-[12.5px] text-ink ${row.unread ? 'font-semibold' : 'font-medium'}`}>{row.name}</p>
                <span className="shrink-0 font-mono text-[9.5px] text-muted-2">{row.time}</span>
              </div>
              <p className="truncate text-[11.5px] leading-snug text-muted">{row.text}</p>
              <p className="mt-0.5 text-[9.5px] font-semibold tracking-wide text-muted-2 uppercase">{row.tag}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mx-4 mt-1 flex items-center justify-around rounded-full border border-hairline bg-card py-2 text-muted-2" aria-hidden>
        <Inbox className="size-4 text-cobalt" />
        <BarChart3 className="size-4" />
        <Receipt className="size-4" />
        <Tag className="size-4" />
      </div>
    </div>
  )
}

const STOPS = [
  { place: 'Hyderabad', note: 'Sat 5:30 AM', done: true },
  { place: 'Kurnool', note: 'Breakfast', done: true },
  { place: 'Hampi', note: 'Lunch, 1:30 PM', done: false, next: true },
  { place: 'Goa', note: 'Check-in, 7 PM', done: false },
]

/** Wandrly's trip screen: an abstract route map and the stop timeline. Sample data only. */
export function WandrlyTrip() {
  return (
    <div className="pb-2">
      <div className="px-5 pt-2 pb-3">
        <p className="font-display text-[20px] font-semibold tracking-tight text-ink">Goa trip</p>
        <p className="font-mono text-[10px] text-muted-2">HYD → GOA · 4 friends · 2 cars</p>
      </div>
      <div className="relative mx-4 h-[150px] overflow-hidden rounded-2xl border border-hairline bg-canvas-2" aria-hidden>
        <svg viewBox="0 0 260 150" className="absolute inset-0 size-full">
          <g stroke="var(--hairline-strong)" strokeWidth="1" fill="none">
            <path d="M0 40 H260 M0 95 H260 M70 0 V150 M180 0 V150" opacity="0.6" />
          </g>
          <path d="M 28 26 C 70 40, 80 70, 112 78 S 170 92, 196 104 S 226 126, 236 130" fill="none" stroke="var(--coral)" strokeWidth="3" strokeLinecap="round" />
          <path d="M 28 26 C 70 40, 80 70, 112 78" fill="none" stroke="var(--coral)" strokeWidth="3" strokeLinecap="round" opacity="0.35" strokeDasharray="1 7" />
          {[
            [28, 26],
            [112, 78],
            [196, 104],
            [236, 130],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === 2 ? 6 : 4.5} fill={i < 2 ? 'var(--coral)' : 'var(--card)'} stroke="var(--coral)" strokeWidth="2" />
          ))}
        </svg>
        <span className="absolute top-2 right-2 rounded-full bg-card px-2 py-0.5 font-mono text-[9.5px] text-muted shadow-edge">Car 2 · 12 km behind</span>
      </div>
      <ol className="mt-3 px-5">
        {STOPS.map((s, i) => (
          <li key={s.place} className="relative flex gap-3 pb-3 last:pb-1">
            {i < STOPS.length - 1 && <span className="absolute top-3 left-[4.5px] h-full w-px bg-hairline-strong" aria-hidden />}
            <span
              className={`relative mt-1 size-2.5 shrink-0 rounded-full ${s.done ? 'bg-coral' : s.next ? 'border-2 border-coral bg-card' : 'border border-hairline-strong bg-card'}`}
              aria-hidden
            />
            <p className="flex min-w-0 flex-1 items-baseline justify-between gap-2 text-[12.5px]">
              <span className={`font-medium ${s.next ? 'text-ink' : 'text-ink-2'}`}>{s.place}</span>
              <span className="truncate text-[11px] text-muted-2">{s.note}</span>
            </p>
          </li>
        ))}
      </ol>
      <div className="mx-4 mt-1 flex items-center justify-around rounded-full border border-hairline bg-card py-2 text-muted-2" aria-hidden>
        <MapIcon className="size-4 text-coral" />
        <Route className="size-4" />
        <Wallet className="size-4" />
        <Users className="size-4" />
      </div>
    </div>
  )
}

/** The studio's own shelf: every app in STUDIO_APPS, then the open slot. */
export function StudioShelf() {
  return (
    <div className="pb-3">
      <div className="flex items-center gap-2.5 px-5 pt-2 pb-3">
        <ClaybirdMark className="size-7" />
        <div>
          <p className="font-display text-[18px] leading-tight font-semibold tracking-tight text-ink">Claybird</p>
          <p className="font-mono text-[9.5px] text-muted-2">Independent studio · Hyderabad</p>
        </div>
      </div>
      <ul className="border-t border-hairline">
        {STUDIO_APPS.map((app) => (
          <li key={app.id} className="flex items-center gap-3 border-b border-hairline px-4 py-3">
            {app.id === 'sms-space' ? (
              <FramedIcon size="md">
                <SmsSpaceIcon className="size-full !rounded-none" />
              </FramedIcon>
            ) : (
              <FramedIcon icon={Route} tone={app.tone === 'clay' ? 'clay' : app.tone} />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold text-ink">{app.name}</p>
              <p className="truncate text-[11px] text-muted">{app.category}</p>
            </div>
            <span className="shrink-0 rounded-full bg-canvas-2 px-2 py-0.5 text-[10px] font-semibold text-muted">{statusLabel(app)}</span>
          </li>
        ))}
        <li className="m-4 flex items-center gap-3 rounded-2xl border border-dashed border-hairline-strong px-3 py-3">
          <FramedIcon icon={Plus} tone="neutral" />
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-ink">{ROADMAP_SLOT.title}</p>
            <p className="text-[11px] text-muted">Next app, in design</p>
          </div>
        </li>
      </ul>
    </div>
  )
}
