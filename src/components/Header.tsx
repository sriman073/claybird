import { useEffect, useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Menu, Package, X } from 'lucide-react'
import { ClaybirdMark } from './ui'
import { ThemeToggle } from './ThemeToggle'
import { privacy, studio } from '../data/studio'
import { EASE } from '../lib/motion'

const NAV = [
  { href: '#apps', label: 'Apps' },
  { href: '#privacy-craft', label: 'Privacy Craft' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: privacy.smsSpaceUrl, label: 'Privacy Policy' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [section, setSection] = useState<string | null>(null)
  const reduced = useReducedMotion()
  const pillId = useId()

  // Highlight the nav link for the section that fills the middle of the screen.
  useEffect(() => {
    const ids = NAV.filter((n) => n.href.startsWith('#')).map((n) => n.href.slice(1))
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(entry.target.id)
          else setSection((current) => (current === entry.target.id ? null : current))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || menuOpen
          ? 'border-hairline bg-canvas/75 shadow-[0_8px_24px_-18px_rgba(10,37,64,0.25)] backdrop-blur-md backdrop-saturate-150 dark:shadow-[0_8px_24px_-16px_rgba(0,0,0,0.7)]'
          : 'border-transparent bg-canvas/0'
      }`}
    >
      <div className="mx-auto flex h-16 w-[min(1200px,calc(100%-32px))] items-center justify-between gap-4 md:w-[min(1200px,calc(100%-48px))]">
        <a href="#top" className="flex items-center gap-2.5 rounded-lg" aria-label="Claybird home">
          <ClaybirdMark className="size-8" />
          <span className="font-display text-[19px] font-semibold tracking-tight text-ink">{studio.name}</span>
        </a>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = item.href === `#${section}`
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={active ? 'location' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[14px] font-medium transition-[color,background-color,transform] duration-200 hover:bg-ink/[0.05] hover:text-ink active:scale-[0.97] dark:hover:bg-white/[0.08] ${
                  active ? 'text-ink' : 'text-muted'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`nav-pill-${pillId}`}
                    className="absolute inset-0 rounded-full bg-indigo-soft"
                    transition={reduced ? { duration: 0 } : { duration: 0.36, ease: EASE }}
                    aria-hidden
                  />
                )}
                <span className="relative">{item.label}</span>
              </a>
            )
          })}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <a
            href={studio.releasesUrl}
            className="group hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-canvas shadow-[0_1px_2px_rgba(10,37,64,0.2)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-px hover:bg-ink-2 hover:shadow-[0_8px_18px_-8px_rgba(10,37,64,0.45)] active:translate-y-0 active:scale-[0.96] md:inline-flex dark:hover:shadow-[0_8px_18px_-8px_rgba(0,0,0,0.8)]"
          >
            <Package className="size-4 transition-transform duration-200 group-hover:-rotate-12" aria-hidden />
            GitHub Releases
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl border border-hairline bg-card text-ink transition-transform duration-200 active:scale-[0.94] lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="overflow-hidden border-t border-hairline bg-canvas lg:hidden"
          >
            <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] gap-1 py-3">
              {NAV.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink-2 hover:bg-canvas-2"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={studio.releasesUrl}
                className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink-2 hover:bg-canvas-2 md:hidden"
              >
                GitHub Releases
              </a>
              <div className="flex items-center justify-between px-3 pt-2 sm:hidden">
                <span className="text-[14px] text-muted">Theme</span>
                <ThemeToggle />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
