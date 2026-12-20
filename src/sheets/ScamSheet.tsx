import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AlertTriangle, ShieldCheck, ShieldAlert } from 'lucide-react'
import { Chip, SheetOverview, StatCard } from '../components/ui'
import { EASE } from '../lib/motion'
import { brandNames, circleCodes, operatorCodes, sampleSenders, suffixMeaning, type SampleSender } from '../data/demo'

const SCAM_TEXT = 'Dear customer, your bank KYC expires today. Install the update now or your account will be blocked:'
const SCAM_LINK = 'kyc-verify.example/KYC_Update.apk'

function Decoded({ sender }: { sender: SampleSender }) {
  if (sender.kind === 'scam') {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl border border-hairline bg-card p-4">
          <p className="font-mono text-[12px] text-muted-2">{sender.raw}</p>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">
            {SCAM_TEXT}{' '}
            <span className="rounded bg-danger-soft px-1 font-mono text-[12px] break-all text-danger line-through decoration-1">{SCAM_LINK}</span>
          </p>
        </div>
        <div className="rounded-2xl border border-danger/30 bg-danger-soft p-4">
          <p className="flex items-center gap-2 font-display font-semibold text-danger">
            <ShieldAlert className="size-5" aria-hidden />
            Likely scam. The link is disabled.
          </p>
          <ul className="mt-2 space-y-1.5 text-[14px] text-ink-2">
            <li className="flex gap-2"><AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />A personal 10-digit number is posing as a bank. Banks send from registered headers.</li>
            <li className="flex gap-2"><AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />The link downloads an app directly (.apk) instead of opening a store.</li>
            <li className="flex gap-2"><AlertTriangle className="mt-0.5 size-4 shrink-0 text-danger" aria-hidden />It pushes urgency: "expires today", "will be blocked".</li>
          </ul>
          <p className="mt-3 text-[13px] text-muted">Scam Guard warns and never deletes anything. The check runs on your phone.</p>
        </div>
      </div>
    )
  }

  const [prefix, brand, suffix] = sender.raw.split('-')
  const meaning = suffixMeaning[suffix]
  const operator = operatorCodes[prefix[0]] ?? 'Unknown network'
  const circle = circleCodes[prefix[1]] ?? 'Unknown circle'

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-[auto_auto_auto] justify-start gap-1.5 font-mono text-[22px] font-semibold tracking-tight md:text-[28px]" aria-hidden>
        <span className="rounded-lg bg-canvas-3 px-2 py-1 text-ink">{prefix}</span>
        <span className="rounded-lg bg-indigo-soft px-2 py-1 text-indigo-text">{brand}</span>
        <span className={`rounded-lg px-2 py-1 ${meaning.tint === 'success' ? 'bg-success-soft text-success' : meaning.tint === 'cobalt' ? 'bg-cobalt-soft text-cobalt-text' : meaning.tint === 'amber' ? 'bg-amber-soft text-amber' : 'bg-indigo-soft text-indigo-text'}`}>
          {suffix}
        </span>
      </div>
      <dl className="grid gap-2 text-[14px] sm:grid-cols-3">
        <div className="rounded-2xl border border-hairline bg-card p-3">
          <dt className="font-mono text-[11px] text-muted-2">{prefix} · route</dt>
          <dd className="mt-1 text-ink-2">{operator} network, {circle}</dd>
        </div>
        <div className="rounded-2xl border border-hairline bg-card p-3">
          <dt className="font-mono text-[11px] text-muted-2">{brand} · sender</dt>
          <dd className="mt-1 text-ink-2">{brandNames[brand] ?? brand}</dd>
        </div>
        <div className="rounded-2xl border border-hairline bg-card p-3">
          <dt className="font-mono text-[11px] text-muted-2">-{suffix} · type</dt>
          <dd className="mt-1 text-ink-2">{meaning.label}. {meaning.detail}.</dd>
        </div>
      </dl>
      <p className="flex flex-wrap items-center gap-2 text-[14px] text-muted">
        <ShieldCheck className="size-4 text-success" aria-hidden />
        Registered header. SMS Space files it under <Chip tint={meaning.tint}>{meaning.filesTo}</Chip>
      </p>
    </div>
  )
}

const MINI: Record<string, { body: string; tag?: string; tint?: string }> = {
  govind: { body: 'Your PAN is linked with Aadhaar. No action is needed from you.', tag: 'Govt · Verified', tint: 'bg-success-soft text-success' },
  hdfc: { body: '₹2,450.00 debited from A/c XX4821 to UPI/Swiggy on 19-12-26.', tag: 'Transactional', tint: 'bg-cobalt-soft text-cobalt-text' },
  jio: { body: 'Your Jio plan renews on 24 Dec. Data left today: 1.2 GB.', tag: 'Service', tint: 'bg-indigo-soft text-indigo-text' },
  zomato: { body: 'Flat 40% off on your next 3 orders. Tap to see restaurants near you.', tag: 'Promo · Silent', tint: 'bg-amber-soft text-amber' },
}

/** The bento card view: one small SMS that changes with the chosen header. */
function MiniMessage({ sender }: { sender: SampleSender }) {
  const scam = sender.kind === 'scam'
  const mini = MINI[sender.id]
  const brand = scam ? null : brandNames[sender.raw.split('-')[1]]
  return (
    <div className="overflow-hidden rounded-2xl border border-hairline bg-card">
      <div className="px-4 pt-3 pb-3.5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="truncate font-mono text-[12px] font-semibold text-ink">{sender.raw}</p>
          <span className="shrink-0 font-mono text-[10px] text-muted-2">9:41</span>
        </div>
        {brand && <p className="text-[11px] text-muted-2">{brand}</p>}
        <p className="mt-2 text-[13px] leading-snug text-ink-2">
          {scam ? (
            <>
              Your bank KYC expires today. Install the update or your account will be blocked:{' '}
              <span className="font-mono text-[11px] break-all text-danger line-through decoration-1">KYC_Update.apk</span>
            </>
          ) : (
            mini.body
          )}
        </p>
        {!scam && mini.tag && (
          <span className={`mt-2.5 inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${mini.tint}`}>{mini.tag}</span>
        )}
      </div>
      {scam && (
        <p className="flex items-center gap-2 border-t border-danger/25 bg-danger-soft px-4 py-2 text-[12px] font-semibold text-danger">
          <ShieldAlert className="size-4 shrink-0" aria-hidden />
          Link Neutralized · Phishing Risk
        </p>
      )}
    </div>
  )
}

export function HeaderPlayground({ compact = false }: { compact?: boolean }) {
  const [selected, setSelected] = useState(sampleSenders[0].id)
  const reduced = useReducedMotion()
  const pillId = useId()
  const sender = sampleSenders.find((s) => s.id === selected)!
  const list = compact ? sampleSenders.filter((s) => s.id !== 'jio') : sampleSenders
  return (
    <div>
      <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Sample SMS senders">
        {list.map((s) => {
          const active = s.id === selected
          const scam = s.kind === 'scam'
          return (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setSelected(s.id)}
              className={`relative rounded-lg border px-2.5 py-1.5 font-mono text-[12px] transition-colors duration-200 ${
                active
                  ? scam
                    ? 'border-transparent text-danger'
                    : 'border-transparent text-indigo-text'
                  : 'border-hairline text-muted hover:border-hairline-strong hover:text-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`dlt-pill-${pillId}`}
                  className={`absolute -inset-px rounded-lg border ${scam ? 'border-danger/50 bg-danger-soft' : 'border-indigo/40 bg-indigo-soft'}`}
                  transition={reduced ? { duration: 0 } : { duration: 0.32, ease: EASE }}
                  aria-hidden
                />
              )}
              <span className="relative whitespace-nowrap">{s.raw}</span>
            </button>
          )
        })}
      </div>
      <div className={compact ? 'mt-4' : 'mt-5 min-h-[230px]'} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={sender.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
          >
            {compact ? <MiniMessage sender={sender} /> : <Decoded sender={sender} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function ScamSheet() {
  return (
    <div className="space-y-8">
      <SheetOverview
        eyebrow="TRAI DLT decoder · Scam Guard"
        title="Know who really sent a message before you trust it."
        body={
          <p>
            Business SMS in India come from registered headers like{' '}
            <span className="font-mono text-[0.92em] whitespace-nowrap text-ink-2">VM-HDFCBK-T</span>. The last letter says what kind of message
            it is: P for promotional, S for service, T for transactional and G for government. SMS Space reads that
            header to file each message, and flags messages that don't add up.
          </p>
        }
        highlights={[
          'Decodes the header to show the real sender and the message type.',
          'Warns about look-alike and spoofed links and direct .apk downloads.',
          'Flags personal numbers that pretend to be banks or brands.',
          'Warns only. It never deletes a message for you.',
        ]}
      />
      <div className="stage lumen rounded-3xl border border-hairline p-5 md:p-8">
        <p className="mb-3 text-[13px] text-muted-2">Pick a sample sender:</p>
        <HeaderPlayground />
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard value="-P" label="Promotional: offers, kept silent" tint="amber" />
        <StatCard value="-S" label="Service: bills, codes, updates" />
        <StatCard value="-T" label="Transactional: bank alerts" tint="cobalt" />
        <StatCard value="-G" label="Government notices" tint="success" />
      </div>
      <p className="text-[13px] leading-relaxed text-muted-2">
        The two letters before the first dash usually show the network and telecom circle the message came through.
        Sample senders are for illustration.
      </p>
    </div>
  )
}
