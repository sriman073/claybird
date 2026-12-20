import { useState } from 'react'
import { ArrowUpRight, KeyRound, ShieldCheck } from 'lucide-react'
import { SheetOverview, StatCard } from '../components/ui'
import { privacy } from '../data/studio'

interface PermissionRow {
  name: string
  state: 'absent' | 'present' | 'optional'
  why: string
}

export const manifestRows: PermissionRow[] = [
  { name: 'INTERNET', state: 'absent', why: 'Not declared, so Android gives the app no way to go online. This is what keeps your messages on the phone.' },
  { name: 'SYSTEM_ALERT_WINDOW', state: 'absent', why: 'Not declared. The app cannot draw over other apps.' },
  { name: 'BIND_ACCESSIBILITY_SERVICE', state: 'absent', why: 'No accessibility service. The app cannot read or control other apps’ screens.' },
  { name: 'READ_SMS · RECEIVE_SMS · SEND_SMS · WRITE_SMS', state: 'present', why: 'The core of a default SMS app. Used only while SMS Space is your default SMS app and you have agreed to the notice.' },
  { name: 'RECEIVE_MMS · RECEIVE_WAP_PUSH', state: 'present', why: 'Android requires these of every default SMS app. MMS content is not downloaded, because there is no internet.' },
  { name: 'READ_CONTACTS', state: 'optional', why: 'Shows saved names and photos instead of numbers. You can say no and keep using the app.' },
  { name: 'POST_NOTIFICATIONS', state: 'present', why: 'Message, OTP and transaction notifications, in separate types you can turn off one by one.' },
  { name: 'ACCESS_NETWORK_STATE', state: 'present', why: 'Added by Android’s WorkManager library for background sorting. It can only check whether a network exists. Without INTERNET, nothing can be sent.' },
]

const STATE_STYLE: Record<PermissionRow['state'], string> = {
  absent: 'bg-success-soft text-success',
  present: 'bg-canvas-3 text-muted',
  optional: 'bg-amber-soft text-amber',
}

/** Bento view: the merged manifest as a diff, one permission per line, never wrapped. */
function ManifestDiff() {
  const absent = manifestRows.filter((r) => r.state === 'absent')
  return (
    <div className="overflow-hidden rounded-2xl border border-hairline bg-card font-mono text-[12px] leading-[1.9]">
      <div className="flex items-center justify-between gap-3 border-b border-hairline px-3.5 py-2 text-[11px] text-muted-2">
        <span className="whitespace-nowrap">AndroidManifest.xml</span>
        <span className="whitespace-nowrap">merged</span>
      </div>
      <div className="overflow-x-auto px-1.5 py-2 no-scrollbar">
        <p className="px-2 text-muted-2">{'<!-- not declared -->'}</p>
        {absent.map((row) => (
          <p key={row.name} className="flex gap-2.5 rounded-md bg-success-soft/60 px-2 whitespace-nowrap">
            <span className="text-success select-none" aria-hidden>−</span>
            <span className="text-ink-2">
              <span className="sr-only">Not declared: </span>
              {row.name}
            </span>
          </p>
        ))}
        <p className="mt-1 px-2 text-muted-2">{'<!-- declared -->'}</p>
        <p className="flex gap-2.5 px-2 whitespace-nowrap">
          <span className="text-muted-2 select-none" aria-hidden>+</span>
          <span className="text-muted">READ_SMS · RECEIVE_SMS</span>
        </p>
      </div>
    </div>
  )
}

export function ManifestInspector({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState<string>(manifestRows[0].name)
  if (compact) return <ManifestDiff />
  return (
    <div className="overflow-hidden rounded-2xl border border-hairline bg-card font-mono text-[12px]">
      <div className="flex items-center justify-between border-b border-hairline bg-canvas-2 px-3 py-2 text-muted-2">
        <span>AndroidManifest.xml · merged</span>
        <span className="hidden sm:inline">com.claybird.smsspace</span>
      </div>
      <ul>
        {manifestRows.map((row) => {
          const expanded = open === row.name
          return (
            <li key={row.name} className="border-b border-hairline last:border-0">
              <button
                type="button"
                onClick={() => setOpen(row.name)}
                aria-expanded={expanded}
                className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors duration-200 hover:bg-canvas-2"
              >
                <span className={`min-w-0 ${row.state === 'absent' ? 'text-muted-2 line-through decoration-1' : 'text-ink-2'}`}>
                  {row.name}
                </span>
                <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-wide ${STATE_STYLE[row.state]}`}>
                  {row.state.toUpperCase()}
                </span>
              </button>
              {expanded && <p className="px-3 pb-3 font-sans text-[13px] leading-relaxed text-muted">{row.why}</p>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function PrivacySheet() {
  return (
    <div className="space-y-8">
      <SheetOverview
        eyebrow="Zero internet · DPDP Act 2023"
        title="Private because it can't go online, not because we promise."
        body={
          <>
            <p>
              SMS Space does not ask Android for the internet permission. There are no servers, no accounts, no ads and no
              analytics. Your messages, categories and ledger live in an encrypted database on your phone.
            </p>
            <p>
              Under India's DPDP Act, 2023, you agree to a clear notice before any SMS is processed, and you can withdraw
              that consent and erase everything from Settings at any time.
            </p>
          </>
        }
        highlights={[
          'Database encrypted with AES-256 (SQLCipher), key held by the Android Keystore.',
          'Android cloud backup and device transfer are turned off for app data.',
          'Your own backups are .smsbak files encrypted with your passphrase.',
          'Data leaves only when you send, share or export it yourself.',
        ]}
      />
      <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="mb-3 text-[13px] text-muted-2">Tap a permission to see why it is there, or not.</p>
          <ManifestInspector />
        </div>
        <div className="space-y-3">
          <div className="rounded-2xl border border-hairline bg-card p-5">
            <p className="flex items-center gap-2 font-display text-base font-semibold text-ink">
              <KeyRound className="size-4 text-indigo-text" aria-hidden />
              .smsbak backups
            </p>
            <dl className="mt-3 space-y-2 font-mono text-[12px]">
              {[
                ['Cipher', 'AES-256-GCM'],
                ['Key from', 'Your passphrase'],
                ['Derivation', 'PBKDF2-HMAC-SHA256'],
                ['Rounds', '600,000'],
                ['Salt and IV', 'New for every file'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 border-b border-hairline pb-2 last:border-0 last:pb-0">
                  <dt className="text-muted-2">{k}</dt>
                  <dd className="text-right text-ink-2">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <a
            href={privacy.smsSpaceUrl}
            className="group flex items-center justify-between gap-3 rounded-2xl bg-indigo px-5 py-4 text-on-indigo transition-colors hover:bg-indigo-strong"
          >
            <span className="flex items-center gap-2 font-medium">
              <ShieldCheck className="size-5" aria-hidden />
              Read the SMS Space Privacy Policy
            </span>
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard value="0" label="Servers run by Claybird" tint="success" />
        <StatCard value="0" label="Analytics, ad or crash SDKs" tint="success" />
        <StatCard value="AES-256" label="On-device database encryption" />
        <StatCard value={`v${privacy.noticeVersion}`} label="Current privacy notice version" tint="cobalt" />
      </div>
    </div>
  )
}
