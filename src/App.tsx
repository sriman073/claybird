import { useCallback, useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { OverlayScrollbar } from './components/OverlayScrollbar'
import { EASE } from './lib/motion'
import { useMediaQuery } from './lib/useMediaQuery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { TrustStrip } from './components/TrustStrip'
import { Apps } from './components/Apps'
import { Studio } from './components/Studio'
import { Principles } from './components/Principles'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Sheet } from './components/Sheet'
import { InboxSheet } from './sheets/InboxSheet'
import { FinanceSheet } from './sheets/FinanceSheet'
import { ScamSheet } from './sheets/ScamSheet'
import { PrivacySheet } from './sheets/PrivacySheet'
import { WandrlyConvoySheet, WandrlyIdeasSheet, WandrlyPlanSheet, WandrlySplitSheet } from './sheets/wandrly/WandrlySheets'
import { Inbox, Map, PieChart, Route, ShieldCheck, Sparkles, Wallet, WifiOff, type LucideIcon } from 'lucide-react'
import type { FrameTone } from './components/FramedIcon'
import { sheetFromHash, writeSheetHash, type SheetId } from './lib/sheets'

const SHEETS: Record<SheetId, { title: string; icon: LucideIcon; tone: FrameTone; render: () => React.ReactNode }> = {
  inbox: { title: 'Smart Inbox & 1-tap OTPs', icon: Inbox, tone: 'cobalt', render: () => <InboxSheet /> },
  finance: { title: 'Offline finance, PDF & Excel', icon: PieChart, tone: 'indigo', render: () => <FinanceSheet /> },
  'scam-guard': { title: 'TRAI DLT decoder & Scam Guard', icon: ShieldCheck, tone: 'success', render: () => <ScamSheet /> },
  'privacy-proof': { title: 'Zero internet & DPDP architecture', icon: WifiOff, tone: 'indigo', render: () => <PrivacySheet /> },
  'wandrly-plan': { title: 'Wandrly · Plan the trip together', icon: Route, tone: 'emerald', render: () => <WandrlyPlanSheet /> },
  'wandrly-convoy': { title: 'Wandrly · Live map & convoy', icon: Map, tone: 'emerald', render: () => <WandrlyConvoySheet /> },
  'wandrly-split': { title: 'Wandrly · Split costs & settle up', icon: Wallet, tone: 'emerald', render: () => <WandrlySplitSheet /> },
  'wandrly-ideas': { title: 'Wandrly · Plan with AI & route ideas', icon: Sparkles, tone: 'emerald', render: () => <WandrlyIdeasSheet /> },
}

export default function App() {
  const [sheet, setSheet] = useState<SheetId | null>(() => sheetFromHash())
  const [shown, setShown] = useState<SheetId | null>(sheet)
  const reduced = useReducedMotion()
  const desktop = useMediaQuery('(min-width: 768px)')
  const [origin, setOrigin] = useState('50% 50%')
  const recede = sheet !== null && desktop && !reduced

  // Keep the last sheet's content mounted while it slides away.
  useEffect(() => {
    if (sheet) setShown(sheet)
  }, [sheet])

  useEffect(() => {
    const onHash = () => setSheet(sheetFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // The page recedes toward the middle of what is on screen, not the middle of the whole document.
  useEffect(() => {
    if (sheet) setOrigin(`50% ${window.scrollY + window.innerHeight / 2}px`)
  }, [sheet])

  const open = useCallback((id: SheetId) => {
    writeSheetHash(id)
    setSheet(id)
  }, [])

  const close = useCallback(() => {
    writeSheetHash(null)
    setSheet(null)
  }, [])

  return (
    <>
      <a
        href="#apps"
        className="sr-only z-[90] rounded-lg bg-ink px-4 py-2 text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div className="column-guides" aria-hidden>
        <div>
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <motion.div
        className="relative z-[1]"
        inert={sheet !== null}
        style={{ transformOrigin: origin }}
        animate={recede ? { scale: 0.985, opacity: 0.92 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.42, ease: EASE }}
      >
        <Header />
        <main>
          <Hero />
          <TrustStrip />
          <Apps onOpen={open} />
          <Studio />
          <Principles />
          <Faq />
        </main>
        <Footer />
      </motion.div>
      <OverlayScrollbar />
      <Sheet
        open={sheet !== null}
        onClose={close}
        title={shown ? SHEETS[shown].title : ''}
        icon={shown ? SHEETS[shown].icon : undefined}
        tone={shown ? SHEETS[shown].tone : undefined}
      >
        {shown && SHEETS[shown].render()}
      </Sheet>
    </>
  )
}
