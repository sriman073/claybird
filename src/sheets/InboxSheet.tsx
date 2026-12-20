import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Copy, Inbox, KeyRound, Receipt } from 'lucide-react'
import { PhoneFrame, SheetOverview, StatCard } from '../components/ui'
import { inboxMessages, type DemoMessage, type InboxTab } from '../data/demo'
import { copyText } from '../lib/clipboard'
import { useToast } from '../lib/toast'
import { EASE } from '../lib/motion'

const TABS: { id: InboxTab; label: string; icon: typeof Inbox }[] = [
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'otps', label: 'OTPs', icon: KeyRound },
  { id: 'bills', label: 'Services', icon: Receipt },
]

const CATEGORY_TINT: Record<DemoMessage['category'], string> = {
  Personal: 'bg-[#E6EEFF] text-[#1659D1] dark:bg-[#16233F] dark:text-[#6EA6FF]',
  OTP: 'bg-[#EFEDFF] text-[#4535B8] dark:bg-[#221F4D] dark:text-[#AEA4FF]',
  Finance: 'bg-[#E3F6EC] text-[#0B7A4B] dark:bg-[#123326] dark:text-[#4ED19A]',
  Services: 'bg-[#FFF3DC] text-[#8A4B00] dark:bg-[#3A2A10] dark:text-[#FFC163]',
  Offers: 'bg-[#FDECEF] text-[#B02A42] dark:bg-[#3A1621] dark:text-[#FF9AAC]',
}

export function SmsSpacePhone({ compact = false }: { compact?: boolean }) {
  const [tab, setTab] = useState<InboxTab>('inbox')
  const toast = useToast()
  const reduced = useReducedMotion()
  const messages = inboxMessages[tab]
  const list = compact ? messages.slice(0, 3) : messages

  const copyOtp = async (code: string) => {
    const ok = await copyText(code)
    toast(
      ok
        ? `Copied ${code}. SMS Space clears it from the clipboard after 30 seconds. Never share an OTP, not even with bank staff.`
        : `Couldn't reach the clipboard here, so the code is ${code}. In the app it copies in one tap and clears after 30 seconds.`,
      ok ? 'success' : 'info',
    )
  }

  const pillId = useId()

  return (
    <PhoneFrame width={compact ? 272 : 300}>
      <div className="px-4 pt-1 pb-2">
        <p className="font-display text-[19px] font-semibold tracking-tight text-ink">Messages</p>
      </div>
      <div className="flex gap-1 px-3 pb-2" role="tablist" aria-label="SMS Space demo views">
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = id === tab
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(id)}
              className={`relative inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors duration-200 ${
                active ? 'text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`inbox-pill-${pillId}`}
                  className="absolute inset-0 rounded-full bg-cobalt"
                  transition={reduced ? { duration: 0 } : { duration: 0.32, ease: EASE }}
                  aria-hidden
                />
              )}
              <Icon className="relative size-3.5" aria-hidden />
              <span className="relative">{label}</span>
            </button>
          )
        })}
      </div>
      <div className={`border-t border-hairline ${compact ? 'min-h-[222px]' : 'min-h-[340px]'}`} role="tabpanel">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={tab}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="divide-y divide-hairline"
          >
            {list.map((m) => (
              <li key={m.id} className="px-4 py-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className={`truncate text-[13px] text-ink ${m.unread ? 'font-semibold' : 'font-medium'}`}>{m.sender}</p>
                  <span className="shrink-0 font-mono text-[10px] text-muted-2">{m.time}</span>
                </div>
                <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-muted">{m.preview}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${CATEGORY_TINT[m.category]}`}>
                    {m.category}
                  </span>
                  {m.chip && (
                    <span className="rounded-full border border-hairline px-2 py-0.5 text-[10px] font-semibold text-muted">{m.chip}</span>
                  )}
                  {m.due && (
                    <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-semibold text-amber">{m.due}</span>
                  )}
                  {m.otp && (
                    <button
                      type="button"
                      onClick={() => copyOtp(m.otp!)}
                      className="ml-auto inline-flex items-center gap-1 rounded-full bg-cobalt px-2.5 py-1 font-mono text-[11px] font-semibold text-white transition-transform active:scale-95"
                      aria-label={`Copy OTP ${m.otp}`}
                    >
                      <Copy className="size-3" aria-hidden />
                      {m.otp}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </PhoneFrame>
  )
}

export function InboxSheet() {
  return (
    <div className="space-y-8">
      <SheetOverview
        eyebrow="Smart Inbox · 1-tap OTPs"
        title="Every SMS lands in the right place, on your phone."
        body={
          <p>
            SMS Space reads the sender header and the words in each message, then files it as Personal, OTP, Finance,
            Services or Offers. The sorting rules run on your phone, so nothing is uploaded to decide where a
            message goes.
          </p>
        }
        highlights={[
          'OTPs show up front with a one-tap Copy button.',
          'Copied codes are marked sensitive and cleared from the clipboard after 30 seconds.',
          'Codes, amounts and balances stay hidden on the lock screen by default.',
          'Offers stay silent, so only messages that matter make a sound.',
        ]}
      />
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <div className="stage lumen rounded-3xl border border-hairline p-5 md:p-8">
          <SmsSpacePhone />
          <p className="mt-4 text-center text-[13px] text-muted-2">Try the tabs and tap a code to copy it. Sample messages only.</p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <StatCard value="5" label="Categories, sorted on the phone" />
          <StatCard value="30 s" label="Until a copied OTP leaves the clipboard" tint="cobalt" />
          <StatCard value="0" label="Network calls to sort a message" tint="success" />
          <StatCard value="5" label="App languages: English, Hindi, Telugu, Tamil, Urdu" tint="amber" />
        </div>
      </div>
    </div>
  )
}
