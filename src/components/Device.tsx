import type { ReactNode } from 'react'
import { BarChart3, Inbox, Receipt, Search, Tag } from 'lucide-react'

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
