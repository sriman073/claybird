import { FileSpreadsheet, Landmark, Radio, ShieldOff, Smartphone, WifiOff } from 'lucide-react'

const ITEMS = [
  { icon: WifiOff, label: 'Zero Internet Permission' },
  { icon: Landmark, label: 'India DPDP Act 2023' },
  { icon: Radio, label: 'TRAI DLT Native' },
  { icon: Smartphone, label: 'Android 16 Ready' },
  { icon: FileSpreadsheet, label: 'Offline PDF & Excel' },
  { icon: ShieldOff, label: 'Zero Ads or Trackers' },
]

export function TrustStrip() {
  return (
    <section aria-label="What SMS Space guarantees" className="relative border-y border-hairline bg-canvas">
      <ul className="mx-auto grid w-[min(1200px,calc(100%-32px))] grid-cols-2 gap-px bg-hairline md:w-[min(1200px,calc(100%-48px))] md:grid-cols-3 lg:grid-cols-6">
        {ITEMS.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2.5 bg-canvas px-3 py-4 text-[13px] font-medium text-ink-2 md:px-4 md:py-5">
            <Icon className="size-4 shrink-0 text-indigo-text" aria-hidden />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
