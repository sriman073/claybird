import type { ReactNode } from 'react'
import { BarChart3, Bell, Car, Home, Inbox, Map as MapIcon, MessageCircle, Navigation, Plus, Receipt, Search, Tag, User, Wallet } from 'lucide-react'
import { ClaybirdMark } from './ui'
import { AppIcon } from './AppIcon'
import { WandrlyWordmark } from './WandrlyIcon'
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
  { name: 'IRCTC', initial: 'I', tint: 'bg-[#FFF3DC] text-[#8A4B00] dark:bg-[#3A2A10] dark:text-[#FFC163]', time: 'Yest.', text: 'PNR 4521986730 · B2 34 · HYB to MAS', tag: 'Services · Travel' },
  { name: 'Airtel', initial: 'A', tint: 'bg-[#FFF3DC] text-[#8A4B00] dark:bg-[#3A2A10] dark:text-[#FFC163]', time: 'Yest.', text: 'Postpaid bill ₹599 due on 24 Dec', tag: 'Services · Bills' },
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
        {['All', 'OTP', 'Finance', 'Services'].map((chip, i) => (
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

/**
 * Wandrly's home screen, drawn after its own demo (wandrly-demo.vercel.app): the trip on the road,
 * the From/To progress line with the car, the three quick actions, today's spend and the next stop.
 * Emerald is Wandrly's brand colour; the trip and the people are the demo's sample data.
 */
export function WandrlyTrip() {
  return (
    <div className="bg-canvas-2 pb-2">
      <div className="flex items-center justify-between px-5 pt-2 pb-2.5">
        <span className="text-emerald-text">
          <WandrlyWordmark className="h-[22px] w-auto" />
        </span>
        <span className="relative grid size-7 place-items-center rounded-full bg-card text-ink-2 shadow-edge" aria-hidden>
          <Bell className="size-3.5" />
          <span className="absolute top-1 right-1.5 size-1.5 rounded-full bg-emerald" />
        </span>
      </div>
      <div className="mx-3 overflow-hidden rounded-[20px] border border-hairline bg-card shadow-card">
        <div className="relative h-[92px] overflow-hidden bg-[linear-gradient(160deg,#0e8f86_0%,#0a8a5c_45%,#06603f_100%)]" aria-hidden>
          <svg viewBox="0 0 280 92" className="absolute inset-0 size-full" preserveAspectRatio="none">
            <path d="M0 62 C 50 50, 90 70, 140 60 S 230 46, 280 58 V92 H0 Z" fill="rgba(255,255,255,0.12)" />
            <path d="M0 74 C 60 66, 110 84, 170 74 S 250 66, 280 72 V92 H0 Z" fill="rgba(255,255,255,0.16)" />
          </svg>
          <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-semibold text-[#0f1f18]">On the road · day 3 of 6</span>
          <p className="absolute bottom-2 left-3 font-display text-[16px] font-semibold tracking-tight text-white">Goa Coastal Run</p>
        </div>
        <div className="px-3.5 pt-2.5 pb-3">
          <div className="flex items-end justify-between gap-2 text-[9px] font-semibold tracking-[0.08em] text-muted-2 uppercase">
            <span>From</span>
            <span>To</span>
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="font-display text-[14px] font-semibold text-ink">Mumbai</span>
            <span className="relative h-[3px] flex-1 rounded-full bg-canvas-3" aria-hidden>
              <span className="absolute inset-y-0 left-0 w-[45%] rounded-full bg-emerald" />
              <span className="absolute top-1/2 left-[45%] grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-emerald text-white">
                <Car className="size-2.5" />
              </span>
            </span>
            <span className="font-display text-[14px] font-semibold text-ink">Goa</span>
          </div>
          <p className="mt-1 text-[10px] text-muted">18 Dec, 7:00 am to 23 Dec, 5:00 pm</p>
          <div className="mt-2.5 grid grid-cols-3 gap-1.5" aria-hidden>
            {[
              { label: 'Live map', icon: Navigation, on: true },
              { label: 'Chat', icon: MessageCircle },
              { label: 'Add expense', icon: Receipt },
            ].map((a) => (
              <span
                key={a.label}
                className={`flex flex-col items-center gap-1 rounded-xl py-2 text-[9.5px] font-semibold ${a.on ? 'bg-emerald-strong text-white dark:bg-emerald' : 'bg-canvas-3 text-ink-2'}`}
              >
                <a.icon className="size-3.5" />
                {a.label}
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex justify-between border-t border-hairline pt-2">
            <div>
              <p className="text-[9.5px] text-muted-2">Spent today</p>
              <p className="font-display text-[15px] font-semibold text-ink tabular">₹4,340</p>
            </div>
            <div className="text-right">
              <p className="text-[9.5px] text-muted-2">You owe</p>
              <p className="text-[12px] font-semibold text-ink tabular">Meera ₹1,169</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-3 mt-2 rounded-[18px] border border-hairline bg-card px-3.5 py-2.5 shadow-edge">
        <p className="text-[9.5px] font-semibold text-muted-2">Next</p>
        <p className="text-[13px] font-semibold text-ink">Baga Beach sunset</p>
        <p className="text-[10px] text-muted">4:30 pm · in 3 h 47 min</p>
      </div>
      <div className="mx-3 mt-2 flex items-center justify-around rounded-full border border-hairline bg-card py-2 text-muted-2" aria-hidden>
        <Home className="size-4 text-emerald-text" />
        <MapIcon className="size-4" />
        <Wallet className="size-4" />
        <User className="size-4" />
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
            <AppIcon id={app.id} className="size-9" />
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
