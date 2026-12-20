export const SHEET_IDS = [
  'inbox',
  'finance',
  'scam-guard',
  'privacy-proof',
  'wandrly-plan',
  'wandrly-convoy',
  'wandrly-split',
  'wandrly-ideas',
] as const
export type SheetId = (typeof SHEET_IDS)[number]

/** Older addresses that still open the right sheet. */
const ALIASES: Record<string, SheetId> = { wandrly: 'wandrly-plan' }

export function isSheetId(value: string | null | undefined): value is SheetId {
  return !!value && (SHEET_IDS as readonly string[]).includes(value)
}

/** Reads `#sheet=<id>` from the current address. */
export function sheetFromHash(hash: string = window.location.hash): SheetId | null {
  const match = /^#sheet=([a-z-]+)$/.exec(hash)
  if (!match) return null
  const id = ALIASES[match[1]] ?? match[1]
  return isSheetId(id) ? id : null
}

/** Writes or clears the sheet hash without adding history entries or moving the scroll position. */
export function writeSheetHash(id: SheetId | null, fallback = '') {
  const { pathname, search } = window.location
  const next = id ? `${pathname}${search}#sheet=${id}` : `${pathname}${search}${fallback}`
  window.history.replaceState(window.history.state, '', next)
}
