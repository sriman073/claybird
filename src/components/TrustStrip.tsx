import { FileSpreadsheet, Landmark, Languages, Radio, ShieldOff, Smartphone } from 'lucide-react'

const ITEMS = [
  { icon: Landmark, label: 'DPDP Act 2023' },
  { icon: Radio, label: 'TRAI DLT headers' },
  { icon: Smartphone, label: 'Android 16 ready' },
  { icon: FileSpreadsheet, label: 'PDF · XLSX · CSV' },
  { icon: Languages, label: '5 Indian languages' },
  { icon: ShieldOff, label: 'No ads or trackers' },
]

export function TrustStrip() {
  return (
    <section aria-label="What SMS Space guarantees" className="relative border-y border-hairline bg-canvas">
      <ul className="mx-auto grid w-[min(1200px,calc(100%-32px))] grid-cols-2 gap-px bg-hairline md:w-[min(1200px,calc(100%-48px))] md:grid-cols-3 lg:grid-cols-6">
        {ITEMS.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2.5 bg-canvas px-3 py-4 font-mono text-[12px] text-ink-2 md:px-4 md:py-5">
            <Icon className="size-4 shrink-0 text-muted-2" aria-hidden />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
