import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { useTheme } from '../lib/theme'
import markLight from '../../brand/claybird-mark-full.svg'
import markDark from '../../brand/claybird-mark-full-dark.svg'
import markIndigo from '../../brand/claybird-mark-indigo.svg'
import markWhite from '../../brand/claybird-mark-white.svg'
import smsSpaceIcon from '../../assets/sms-space-icon.png'

export function ClaybirdMark({ className = 'size-8', mono = false }: { className?: string; mono?: boolean }) {
  const { resolved } = useTheme()
  const src = mono ? (resolved === 'dark' ? markWhite : markIndigo) : resolved === 'dark' ? markDark : markLight
  return <img src={src} alt="" className={className} width={64} height={64} decoding="async" draggable={false} />
}

export function SmsSpaceIcon({ className = 'size-10' }: { className?: string }) {
  return (
    <img
      src={smsSpaceIcon}
      alt=""
      className={`${className} rounded-[22%]`}
      width={96}
      height={96}
      decoding="async"
      draggable={false}
    />
  )
}

export function Eyebrow({ children, className = '', accent }: { children: ReactNode; className?: string; accent?: 'emerald' }) {
  return (
    <p className={`font-mono text-[11px] font-medium tracking-[0.14em] uppercase ${accent === 'emerald' ? 'text-emerald-text' : 'text-indigo-text'} ${className}`}>
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
}: {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  id?: string
}) {
  return (
    <div className="max-w-2xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance text-ink md:text-[40px] md:leading-[1.1]">
        {title}
      </h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-pretty text-muted md:text-lg">{lead}</p>}
    </div>
  )
}

export function Highlights({ items, accent }: { items: ReactNode[]; accent?: 'emerald' }) {
  return (
    <ul className="grid gap-3">
      {items.map((item, index) => (
        <li key={index} className="flex gap-3 text-[15px] leading-relaxed text-ink-2">
          <span
            className={`mt-1 grid size-[18px] shrink-0 place-items-center rounded-full ${
              accent === 'emerald' ? 'bg-emerald-soft text-emerald-text' : 'bg-indigo-soft text-indigo-text'
            }`}
          >
            <Check className="size-3" strokeWidth={3} aria-hidden />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

type Tint = 'indigo' | 'cobalt' | 'emerald' | 'success' | 'amber' | 'danger'
const VALUE_TINTS: Record<Tint, string> = {
  indigo: 'text-indigo-text',
  cobalt: 'text-cobalt-text',
  emerald: 'text-emerald-text',
  success: 'text-success',
  amber: 'text-amber',
  danger: 'text-danger',
}
const TINTS: Record<Tint, string> = {
  indigo: 'bg-indigo-soft text-indigo-text',
  cobalt: 'bg-cobalt-soft text-cobalt-text',
  emerald: 'bg-emerald-soft text-emerald-text',
  success: 'bg-success-soft text-success',
  amber: 'bg-amber-soft text-amber',
  danger: 'bg-danger-soft text-danger',
}

export function StatCard({ value, label, tint = 'indigo' }: { value: ReactNode; label: string; tint?: Tint }) {
  return (
    <div className="rounded-2xl border border-hairline bg-card px-4 py-4 shadow-edge">
      <p className={`font-display text-2xl font-semibold tracking-tight tabular ${VALUE_TINTS[tint]}`}>{value}</p>
      <p className="mt-1 text-[13px] leading-snug text-muted">{label}</p>
    </div>
  )
}

export function Chip({ children, tint = 'indigo' }: { children: ReactNode; tint?: Tint }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium ${TINTS[tint]}`}>
      {children}
    </span>
  )
}

/** Two-column sheet top: what it is on the left, checked highlights on the right. */
export function SheetOverview({
  eyebrow,
  title,
  body,
  highlights,
  accent,
}: {
  eyebrow: string
  title: string
  body: ReactNode
  highlights: ReactNode[]
  accent?: 'emerald'
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
      <div>
        <Eyebrow accent={accent}>{eyebrow}</Eyebrow>
        <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-balance text-ink md:text-[30px] md:leading-tight">
          {title}
        </p>
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted">{body}</div>
      </div>
      <div className="md:pt-7">
        <Highlights items={highlights} accent={accent} />
      </div>
    </div>
  )
}

/** A crisp Android phone frame for the SMS Space demos: one bezel, one screen, a punch-hole camera. */
export function PhoneFrame({ children, width = 300, className = '' }: { children: ReactNode; width?: number; className?: string }) {
  return (
    <div
      className={`relative mx-auto w-full rounded-[38px] border border-hairline-strong bg-card p-[6px] shadow-card ${className}`}
      style={{ maxWidth: width }}
    >
      <div className="relative overflow-hidden rounded-[32px] bg-canvas">
        <div className="relative flex items-center justify-between px-5 pt-3 pb-1 font-mono text-[10px] text-muted-2" aria-hidden>
          <span>9:41</span>
          <span className="absolute top-2.5 left-1/2 size-[9px] -translate-x-1/2 rounded-full bg-ink" />
          <span>82%</span>
        </div>
        {children}
      </div>
    </div>
  )
}
