import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { useMediaQuery } from '../lib/useMediaQuery'

interface Props {
  /** The element that scrolls. Leave out for the page itself. */
  target?: RefObject<HTMLElement | null>
  /** Extra classes for the rail, e.g. to keep it clear of a header. */
  className?: string
}

const HIDE_AFTER_MS = 800
const MIN_THUMB = 36

/**
 * A thin, auto-hiding scrollbar drawn over the content. Scrolling itself stays fully native (wheel,
 * trackpad, touch, keyboard); this only draws the thumb and lets a mouse drag it or click the rail.
 * Shown on fine pointers only. Touch devices keep their own overlay indicator.
 */
export function OverlayScrollbar({ target, className = '' }: Props) {
  const fine = useMediaQuery('(pointer: fine)')
  const railRef = useRef<HTMLDivElement>(null)
  const [geo, setGeo] = useState({ top: 0, height: 0, scrollable: false })
  const [active, setActive] = useState(false)
  const [hover, setHover] = useState(false)
  const [dragging, setDragging] = useState(false)
  const hideTimer = useRef<number | undefined>(undefined)
  const frame = useRef(0)
  const drag = useRef<{ startY: number; startScroll: number } | null>(null)

  const metrics = useCallback(() => {
    const el = target?.current
    if (el) return { scrollTop: el.scrollTop, scrollHeight: el.scrollHeight, clientHeight: el.clientHeight }
    const doc = document.documentElement
    return { scrollTop: window.scrollY, scrollHeight: doc.scrollHeight, clientHeight: window.innerHeight }
  }, [target])

  const scrollTo = useCallback(
    (top: number) => {
      const el = target?.current
      if (el) el.scrollTop = top
      else window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
    },
    [target],
  )

  const measure = useCallback(() => {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const rail = railRef.current
      if (!rail) return
      const { scrollTop, scrollHeight, clientHeight } = metrics()
      const track = rail.clientHeight
      const range = scrollHeight - clientHeight
      if (range <= 1 || track <= 0) {
        setGeo((g) => (g.scrollable ? { top: 0, height: 0, scrollable: false } : g))
        return
      }
      const height = Math.max(MIN_THUMB, (clientHeight / scrollHeight) * track)
      const top = (scrollTop / range) * (track - height)
      setGeo({ top, height, scrollable: true })
    })
  }, [metrics])

  const wake = useCallback(() => {
    setActive(true)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setActive(false), HIDE_AFTER_MS)
  }, [])

  useEffect(() => {
    if (!fine) return
    const el = target?.current
    const source: HTMLElement | Window = el ?? window
    const onScroll = () => {
      measure()
      wake()
    }
    source.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    const observer = new ResizeObserver(measure)
    observer.observe(el ?? document.documentElement)
    if (el?.firstElementChild) observer.observe(el.firstElementChild)
    else observer.observe(document.body)
    measure()
    return () => {
      source.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
      observer.disconnect()
      cancelAnimationFrame(frame.current)
      window.clearTimeout(hideTimer.current)
    }
  }, [fine, target, measure, wake])

  const scrollPerPixel = () => {
    const rail = railRef.current
    const { scrollHeight, clientHeight } = metrics()
    const free = (rail?.clientHeight ?? 1) - geo.height
    return free > 0 ? (scrollHeight - clientHeight) / free : 0
  }

  const onThumbDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { startY: event.clientY, startScroll: metrics().scrollTop }
    setDragging(true)
    document.documentElement.style.userSelect = 'none'
  }

  const onThumbMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    scrollTo(drag.current.startScroll + (event.clientY - drag.current.startY) * scrollPerPixel())
    wake()
  }

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    drag.current = null
    setDragging(false)
    document.documentElement.style.userSelect = ''
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId)
  }

  const onRailDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !railRef.current) return
    event.preventDefault()
    const rect = railRef.current.getBoundingClientRect()
    const wanted = event.clientY - rect.top - geo.height / 2
    scrollTo(Math.max(0, wanted) * scrollPerPixel())
    wake()
  }

  if (!fine) return null
  const expanded = hover || dragging
  const shown = geo.scrollable && (active || expanded)

  return (
    <div
      ref={railRef}
      aria-hidden
      className={`overlay-rail ${geo.scrollable ? '' : 'pointer-events-none'} ${className}`}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onPointerDown={onRailDown}
    >
      <div
        className="overlay-thumb"
        data-expanded={expanded || undefined}
        data-shown={shown || undefined}
        style={{ height: geo.height, transform: `translate3d(0, ${geo.top}px, 0)` }}
        onPointerDown={onThumbDown}
        onPointerMove={onThumbMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      />
    </div>
  )
}
