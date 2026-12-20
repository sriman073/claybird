import { useCallback, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { TrustStrip } from './components/TrustStrip'
import { Bento } from './components/Bento'
import { PrivacyCraft } from './components/PrivacyCraft'
import { HowItWorks } from './components/HowItWorks'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Sheet } from './components/Sheet'
import { InboxSheet } from './sheets/InboxSheet'
import { FinanceSheet } from './sheets/FinanceSheet'
import { ScamSheet } from './sheets/ScamSheet'
import { PrivacySheet } from './sheets/PrivacySheet'
import { WandrlySheet } from './sheets/WandrlySheet'
import { sheetFromHash, writeSheetHash, type SheetId } from './lib/sheets'

const SHEETS: Record<SheetId, { title: string; render: () => React.ReactNode }> = {
  inbox: { title: 'Smart Inbox & 1-tap OTPs', render: () => <InboxSheet /> },
  finance: { title: 'Offline finance, PDF & Excel', render: () => <FinanceSheet /> },
  'scam-guard': { title: 'TRAI DLT decoder & Scam Guard', render: () => <ScamSheet /> },
  'privacy-proof': { title: 'Zero internet & DPDP architecture', render: () => <PrivacySheet /> },
  wandrly: { title: 'Also from Claybird', render: () => <WandrlySheet /> },
}

export default function App() {
  const [sheet, setSheet] = useState<SheetId | null>(() => sheetFromHash())
  const [shown, setShown] = useState<SheetId | null>(sheet)

  // Keep the last sheet's content mounted while it slides away.
  useEffect(() => {
    if (sheet) setShown(sheet)
  }, [sheet])

  useEffect(() => {
    const onHash = () => setSheet(sheetFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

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
      <div className="relative z-[1]" inert={sheet !== null}>
        <Header />
        <main>
          <Hero onExplore={() => open('inbox')} />
          <TrustStrip />
          <Bento onOpen={open} />
          <PrivacyCraft />
          <HowItWorks />
          <Faq />
        </main>
        <Footer />
      </div>
      <Sheet open={sheet !== null} onClose={close} title={shown ? SHEETS[shown].title : ''}>
        {shown && SHEETS[shown].render()}
      </Sheet>
    </>
  )
}
