import { useEffect, useId, useRef, type ReactNode } from 'react'
import { AnimatePresence, motion, useDragControls, useReducedMotion, type PanInfo } from 'motion/react'
import { X } from 'lucide-react'
import { useMediaQuery } from '../lib/useMediaQuery'
import { OverlayScrollbar } from './OverlayScrollbar'
import { FramedIcon, type FrameTone } from './FramedIcon'
import type { LucideIcon } from 'lucide-react'
import { EASE } from '../lib/motion'

interface SheetProps {
  open: boolean
  onClose: () => void
  title: string
  icon?: LucideIcon
  tone?: FrameTone
  children: ReactNode
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * Bottom sheet. On screens 768px and wider it rises as a centred, rounded panel; below that it is a
 * full-width drawer with a grab handle that can be dragged down to close. Locks page scroll, traps focus, closes on Esc or a backdrop
 * click, and gives focus back to whatever opened it.
 */
export function Sheet({ open, onClose, title, icon, tone = 'indigo', children }: SheetProps) {
  const desktop = useMediaQuery('(min-width: 768px)')
  const reduced = useReducedMotion()
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const dragControls = useDragControls()
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    returnFocus.current = document.activeElement as HTMLElement | null
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    // Focus the scrolling area so arrow keys, Page Down and Space scroll the sheet straight away.
    const frame = requestAnimationFrame(() => (scrollRef.current ?? panelRef.current)?.focus({ preventScroll: true }))
    return () => {
      cancelAnimationFrame(frame)
      root.style.overflow = previous
      const target = returnFocus.current
      if (target && document.contains(target)) target.focus({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      )
      if (items.length === 0) {
        event.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || active === panelRef.current || active === scrollRef.current)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 120 || info.velocity.y > 600) onClose()
  }

  const spring = reduced
    ? { duration: 0.18 }
    : { type: 'spring' as const, stiffness: 340, damping: 36, mass: 0.9 }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]" key="sheet-root">
          <motion.div
            className="absolute inset-0 bg-[var(--scrim)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.12 : 0.28, ease: EASE }}
            onClick={onClose}
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center md:px-6">
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              tabIndex={-1}
              className="pointer-events-auto relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-b-0 border-hairline bg-canvas shadow-sheet outline-none md:max-h-[88dvh] md:max-w-[1080px] md:rounded-t-[32px]"
              initial={reduced ? { opacity: 0 } : { y: '100%' }}
              animate={reduced ? { opacity: 1 } : { y: 0 }}
              exit={reduced ? { opacity: 0 } : { y: '100%' }}
              transition={spring}
              drag={desktop || reduced ? false : 'y'}
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.7 }}
              onDragEnd={onDragEnd}
            >
              {!desktop && (
                <div
                  className="flex shrink-0 cursor-grab touch-none justify-center pt-3 pb-1 active:cursor-grabbing"
                  onPointerDown={(event) => dragControls.start(event)}
                  aria-hidden
                >
                  <span className="h-1.5 w-11 rounded-full bg-hairline-strong" />
                </div>
              )}
              <div
                className="flex shrink-0 items-center justify-between gap-4 border-b border-hairline px-5 pt-2 pb-3 md:px-8 md:pt-5 md:pb-4"
                onPointerDown={desktop ? undefined : (event) => dragControls.start(event)}
                style={desktop ? undefined : { touchAction: 'none' }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  {icon && <FramedIcon icon={icon} tone={tone} />}
                  <h2 id={titleId} className="truncate font-display text-lg font-semibold tracking-tight text-ink md:text-xl">
                    {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  onPointerDown={(event) => event.stopPropagation()}
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-hairline bg-card text-muted transition-[color,border-color,transform] duration-200 hover:border-hairline-strong hover:text-ink active:scale-[0.94]"
                  aria-label="Close"
                >
                  <X className="size-[18px]" aria-hidden />
                </button>
              </div>
              <div className="relative min-h-0 flex-1">
                <div
                  ref={scrollRef}
                  tabIndex={-1}
                  className="os-host h-full outline-none overflow-y-auto overscroll-contain px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-8 md:pt-7 md:pb-9"
                >
                  {children}
                </div>
                <OverlayScrollbar target={scrollRef} className="overlay-rail--inset" />
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
