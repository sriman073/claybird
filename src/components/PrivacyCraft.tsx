import { Database, FileLock2, UserCheck, WifiOff } from 'lucide-react'
import { SectionHeading } from './ui'
import { privacy } from '../data/studio'

const PILLARS = [
  {
    icon: WifiOff,
    title: 'No internet permission',
    body: 'SMS Space never asks Android to go online. No servers, no accounts, no analytics. There is nowhere for your data to go.',
    proof: '<uses-permission INTERNET> · absent',
  },
  {
    icon: Database,
    title: 'Encrypted on your phone',
    body: 'Messages, categories and your ledger sit in an AES-256 encrypted database. The key is held by the Android Keystore.',
    proof: 'SQLCipher · AES-256',
  },
  {
    icon: FileLock2,
    title: 'Backups only you can open',
    body: 'Save a .smsbak file wherever you like. It is sealed with your passphrase, so not even Claybird could read it.',
    proof: 'AES-256-GCM · PBKDF2 600k',
  },
  {
    icon: UserCheck,
    title: 'Your DPDP rights, in Settings',
    body: 'Agree to a clear notice first. See your consent record, withdraw it, or erase everything in one tap.',
    proof: `Notice Version ${privacy.noticeVersion}`,
  },
]

export function PrivacyCraft() {
  return (
    <section id="privacy-craft" aria-labelledby="privacy-craft-title" className="relative scroll-mt-20 border-t border-hairline bg-canvas-2 py-20 md:py-28">
      <div className="mx-auto w-[min(1200px,calc(100%-32px))] md:w-[min(1200px,calc(100%-48px))]">
        <SectionHeading
          id="privacy-craft-title"
          eyebrow="Privacy Craft"
          title="Privacy you can check, not just trust."
          lead={
            <>
              Every claim below comes from how the app is built. The full details are in the{' '}
              <a className="font-medium text-indigo-text underline decoration-1 underline-offset-4 hover:decoration-2" href={privacy.smsSpaceUrl}>
                SMS Space Privacy Policy
              </a>
              .
            </>
          }
        />
        <div className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, body, proof }) => (
            <div key={title} className="flex flex-col bg-card p-6">
              <span className="grid size-10 place-items-center rounded-xl bg-indigo-soft text-indigo-text">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">{title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{body}</p>
              <p className="mt-5 border-t border-dashed border-hairline-strong pt-3 font-mono text-[11px] text-muted-2">{proof}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
