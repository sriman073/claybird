import { ArrowUpRight, Copy, Mail } from 'lucide-react'
import { ClaybirdMark } from './ui'
import { STUDIO_APPS, apps, privacy, studio, type AppId } from '../data/studio'
import { appHash } from '../lib/appTab'
import { copyText } from '../lib/clipboard'
import { useToast } from '../lib/toast'

export function Footer() {
  const toast = useToast()
  const copyEmail = async () => {
    const ok = await copyText(studio.email)
    toast(ok ? `Copied ${studio.email}` : `Couldn't copy here. The address is ${studio.email}`, ok ? 'success' : 'info')
  }

  const columns: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
    {
      title: 'Apps',
      links: [
        ...STUDIO_APPS.map((app) => ({ label: app.name, href: appHash(app.id as AppId) })),
        ...(apps.wandrly.webUrl ? [{ label: 'Open Wandrly', href: apps.wandrly.webUrl, external: true }] : []),
      ],
    },
    {
      title: 'Studio',
      links: [
        { label: 'About Claybird', href: '#studio' },
        { label: 'How we build', href: '#principles' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    {
      title: 'Trust & Legal',
      links: [
        { label: 'SMS Space Privacy Policy', href: privacy.smsSpaceUrl },
        { label: 'DPDP Rights', href: `${privacy.smsSpaceUrl}#rights` },
        { label: 'GitHub Releases', href: studio.releasesUrl },
      ],
    },
  ]

  return (
    <footer className="relative border-t border-hairline bg-canvas">
      <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] gap-10 py-14 md:w-[min(1200px,calc(100%-48px))] md:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1fr_1.2fr]">
        <div>
          <a href="#top" className="inline-flex items-center gap-2.5" aria-label="Claybird, back to top">
            <ClaybirdMark className="size-9" />
            <span className="font-display text-xl font-semibold tracking-tight text-ink">{studio.name}</span>
          </a>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted">
            An independent, one-person app studio in {studio.city}, making calm apps for everyday problems.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted-2 uppercase">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="inline-flex items-center gap-1 text-[14px] text-ink-2 transition-colors hover:text-indigo-text"
                  >
                    {link.label}
                    {link.external && (
                      <>
                        <ArrowUpRight className="size-3.5" aria-hidden />
                        <span className="sr-only">(opens in a new tab)</span>
                      </>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted-2 uppercase">Contact</p>
          <div className="mt-4 flex items-center gap-2">
            <a
              href={`mailto:${studio.email}`}
              className="inline-flex min-w-0 items-center gap-2 text-[14px] text-ink-2 transition-colors hover:text-indigo-text"
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              <span className="truncate">{studio.email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="grid size-8 shrink-0 place-items-center rounded-lg border border-hairline bg-card text-muted transition-colors hover:text-ink"
              aria-label={`Copy ${studio.email}`}
              title="Copy email address"
            >
              <Copy className="size-3.5" aria-hidden />
            </button>
          </div>
          <p className="mt-3 text-[13px] leading-relaxed text-muted-2">Questions, feedback, privacy requests and grievances.</p>
        </div>
      </div>
      <div className="border-t border-hairline">
        <div className="mx-auto flex w-[min(1200px,calc(100%-32px))] flex-wrap items-center justify-between gap-3 py-6 text-[13px] text-muted-2 md:w-[min(1200px,calc(100%-48px))]">
          <p>© {studio.year} {studio.name}. All rights reserved.</p>
          <p className="font-mono text-[11px]">No cookies · No analytics · No ad scripts</p>
        </div>
      </div>
    </footer>
  )
}
