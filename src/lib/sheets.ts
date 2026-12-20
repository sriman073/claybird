export const SHEET_IDS = ['inbox', 'finance', 'scam-guard', 'privacy-proof', 'wandrly'] as const
export type SheetId = (typeof SHEET_IDS)[number]

export function isSheetId(value: string | null | undefined): value is SheetId {
  return !!value && (SHEET_IDS as readonly string[]).includes(value)
}

/** Reads `#sheet=<id>` from the current address. */
export function sheetFromHash(hash: string = window.location.hash): SheetId | null {
  const match = /^#sheet=([a-z-]+)$/.exec(hash)
  return match && isSheetId(match[1]) ? match[1] : null
}

/** Writes or clears the sheet hash without adding history entries or moving the scroll position. */
export function writeSheetHash(id: SheetId | null) {
  const { pathname, search } = window.location
  const next = id ? `${pathname}${search}#sheet=${id}` : `${pathname}${search}`
  window.history.replaceState(window.history.state, '', next)
}
