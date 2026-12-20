import { useCallback, useEffect, useState } from 'react'
import { APP_IDS, type AppId } from '../data/studio'

/**
 * Which app the #apps switcher shows. The address carries it as `#app=sms-space` or `#app=wandrly`,
 * so a link can open either tab. Anything on the page can switch it with selectApp(); every
 * switcher listens for the same event, so the hero buttons and the footer stay in step.
 */
const EVENT = 'claybird:app'

function isAppId(value: string | undefined): value is AppId {
  return !!value && (APP_IDS as string[]).includes(value)
}

export function appFromHash(hash: string = window.location.hash): AppId | null {
  const match = /^#app=([a-z-]+)$/.exec(hash)
  return match && isAppId(match[1]) ? match[1] : null
}

export const appHash = (id: AppId) => `#app=${id}`

function scrollToApps() {
  const section = document.getElementById('apps')
  if (!section) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  section.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

/** Switches the #apps tab, updates the address without a history entry and, if asked, scrolls to it. */
export function selectApp(id: AppId, { scroll = false }: { scroll?: boolean } = {}) {
  const { pathname, search } = window.location
  window.history.replaceState(window.history.state, '', `${pathname}${search}${appHash(id)}`)
  window.dispatchEvent(new CustomEvent<AppId>(EVENT, { detail: id }))
  if (scroll) scrollToApps()
}

export function useAppTab(): [AppId, (id: AppId) => void] {
  const [app, setApp] = useState<AppId>(() => appFromHash() ?? 'sms-space')

  useEffect(() => {
    const onPick = (event: Event) => setApp((event as CustomEvent<AppId>).detail)
    // A link such as the footer's changes the hash itself: follow it and bring the section into view.
    const onHash = () => {
      const id = appFromHash()
      if (id) {
        setApp(id)
        scrollToApps()
      }
    }
    window.addEventListener(EVENT, onPick)
    window.addEventListener('hashchange', onHash)
    // Arriving on a deep link: the browser cannot scroll to "#app=…" by itself.
    if (appFromHash()) requestAnimationFrame(() => requestAnimationFrame(scrollToApps))
    return () => {
      window.removeEventListener(EVENT, onPick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  const choose = useCallback((id: AppId) => selectApp(id), [])
  return [app, choose]
}
