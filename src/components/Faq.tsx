import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Plus } from 'lucide-react'
import { SectionHeading } from './ui'
import { privacy, studio } from '../data/studio'
import { EASE } from '../lib/motion'

const FAQS = [
  {
    q: 'How can it sort SMS with zero internet?',
    a: 'It uses rules that live inside the app. TRAI sender headers say who sent a message and what kind it is, and patterns pick out OTPs, amounts, bills and links. All of that runs on your phone, so there is nothing to look up online.',
  },
  {
    q: 'How do backups work without cloud sync?',
    a: 'You export a .smsbak file and save it wherever you choose, such as your phone storage, a USB drive or a cloud folder you already use. The file is encrypted with your own passphrase before it leaves the app. Android cloud backup is turned off for app data, so nothing is copied without you.',
  },
  {
    q: 'What about UPI spends under ₹500?',
    a: 'From 1 January 2027, banks may stop sending SMS alerts for payments of ₹500 or less. SMS Space has an optional switch, off by default, that reads payment alerts from a fixed list of UPI and bank apps on your phone, so those payments still reach your ledger.',
  },
  {
    q: 'Is it free?',
    a: 'SMS Space has no ads, no subscriptions and no account. It cannot even reach a payment server, because it has no internet access. Google Play details will be on this page when it launches.',
  },
  {
    q: 'Where should I download it from?',
    a: `Only from Google Play, once it is live, or from ${studio.name}'s GitHub Releases page. Copies from anywhere else could be changed.`,
  },
]

function FaqRow({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId()
  const reduced = useReducedMotion()
  return (
    <div className="border-b border-hairline">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[17px] font-medium tracking-tight text-ink md:text-lg"
        >
          {q}
          <Plus
            className={`size-5 shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-45 text-indigo-text' : ''}`}
            aria-hidden
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-muted">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-20 border-t border-hairline bg-canvas-2 py-20 md:py-28">
      <div className="mx-auto grid w-[min(1200px,calc(100%-32px))] gap-10 md:w-[min(1200px,calc(100%-48px))] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
        <SectionHeading
          id="faq-title"
          eyebrow="Questions"
          title="Asked by people, and by Play reviewers."
          lead={
            <>
              Something else? Write to{' '}
              <a className="font-medium text-indigo-text underline decoration-1 underline-offset-4" href={`mailto:${studio.email}`}>
                {studio.email}
              </a>
              . Privacy notice v{privacy.noticeVersion}.
            </>
          }
        />
        </div>
        <div className="border-t border-hairline">
          {FAQS.map((item, index) => (
            <FaqRow key={item.q} {...item} open={open === index} onToggle={() => setOpen(open === index ? null : index)} />
          ))}
        </div>
      </div>
    </section>
  )
}
