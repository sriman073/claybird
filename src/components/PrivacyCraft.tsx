import { ArrowUpRight, ClipboardX, Database, FileLock2, KeyRound, UserCheck, WifiOff } from 'lucide-react'
import { FramedIcon } from './FramedIcon'
import { Eyebrow } from './ui'
import { privacy } from '../data/studio'

const SPEC = [
  { label: 'Network', icon: WifiOff, badge: 'INTERNET · absent', body: 'The app never asks Android to go online. No servers, accounts or analytics, so there is nowhere for data to go.' },
  { label: 'Database', icon: Database, badge: 'SQLCipher · AES-256', body: 'Messages, categories and the ledger sit in an encrypted database on the phone.' },
  { label: 'Key', icon: KeyRound, badge: 'Android Keystore', body: 'The database key is held by the phone’s Keystore, not written to storage.' },
  { label: 'Backups', icon: FileLock2, badge: 'PBKDF2 · 600k', body: 'A .smsbak file is sealed with your passphrase using AES\u2011256\u2011GCM. Claybird can’t open it.' },
  { label: 'Clipboard', icon: ClipboardX, badge: 'Auto-clear · 30 s', body: 'Copied codes are marked sensitive and cleared after thirty seconds.' },
  { label: 'Consent', icon: UserCheck, badge: `DPDP Notice v${privacy.noticeVersion}`, body: 'Nothing is read before you agree. Withdraw or erase everything from Settings.' },
]

export function PrivacyCraft() {
  return (
    <section id="privacy-craft" aria-labelledby="privacy-craft-title" className="relative scroll-mt-20 border-t border-hairline bg-canvas-2 py-20 md:py-28">
      <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] gap-10 md:w-[min(1200px,calc(100%-48px))] lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Eyebrow>Privacy Craft · SMS Space</Eyebrow>
          <h2 id="privacy-craft-title" className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance text-ink md:text-[40px] md:leading-[1.1]">
            Privacy you can check, not just trust.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-pretty text-muted md:text-lg">
            Each line is how the app is built, not a promise about how it behaves.
          </p>
          <a
            href={privacy.smsSpaceUrl}
            className="group mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-indigo-text"
          >
            Read the privacy policy
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </a>
        </div>
        <dl className="border-t border-hairline-strong">
          {SPEC.map((row) => (
            <div key={row.label} className="grid gap-x-6 gap-y-2 border-b border-hairline py-5 sm:grid-cols-[150px_1fr_auto] sm:items-center">
              <dt className="flex items-center gap-2.5 font-mono text-[12px] tracking-[0.08em] text-muted-2 uppercase">
                <FramedIcon icon={row.icon} tone="indigo" size="sm" />
                {row.label}
              </dt>
              <dd className="text-[15px] leading-relaxed text-ink-2">{row.body}</dd>
              <dd className="sm:justify-self-end">
                <span className="inline-block rounded-md border border-hairline bg-card px-2 py-1 font-mono text-[11px] whitespace-nowrap text-ink shadow-edge">
                  {row.badge}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
