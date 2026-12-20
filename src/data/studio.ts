/**
 * Everything about the studio and its apps that is likely to change lives here.
 *
 * To add an app, append it to STUDIO_APPS. The hero switcher, the rotating headline, the app roster
 * in #apps and the footer all read this list, so nothing else needs editing. To take an app live,
 * set `status` to 'live' and fill in `playUrl`.
 */
import type { SheetId } from '../lib/sheets'

export type AppStatus = 'live' | 'web' | 'coming-soon' | 'in-progress' | 'planned'

export interface StudioApp {
  id: string
  name: string
  /** One line for the roster badge, e.g. "Offline SMS & Expense Tracker". */
  category: string
  tagline: string
  status: AppStatus
  /** Which bottom sheet tells this app's story, if any. */
  sheet: SheetId | null
  /** Accent for framed icons, badges and the app switcher: each app keeps its own brand colour. */
  tone: 'indigo' | 'cobalt' | 'emerald'
  /** Where the platform note reads, e.g. "Android". Shown after the status badge. */
  platform: string
  /** A web app people can open today, if any. */
  webUrl: string | null
  playUrl: string | null
  releasesUrl: string | null
  privacyUrl: string | null
}

const BASE = import.meta.env.BASE_URL

export const studio = {
  name: 'Claybird',
  city: 'Hyderabad',
  email: 'claybird.apps@gmail.com',
  repoUrl: 'https://github.com/sriman073/claybird',
  releasesUrl: 'https://github.com/sriman073/claybird/releases',
  year: 2026,
  /**
   * The person behind the studio. The site speaks as a solo studio and never shows this while
   * `showPublicly` is false; flip it to true (and add a portfolio link) to credit the founder.
   */
  founder: { name: 'Sriman NK', portfolioUrl: null as string | null, showPublicly: false },
} as const

export const privacy = {
  smsSpaceUrl: `${BASE}sms-space/privacy.html`,
  noticeVersion: '1.0',
  effectiveDate: '20 December 2026',
} as const

export const STUDIO_APPS: StudioApp[] = [
  {
    id: 'sms-space',
    name: 'SMS Space',
    category: 'Offline SMS & Expense Tracker',
    tagline: 'A calm, offline SMS organizer and expense tracker for Android, made for India.',
    status: 'coming-soon',
    sheet: 'inbox',
    tone: 'cobalt',
    platform: 'Android',
    webUrl: null,
    playUrl: null,
    releasesUrl: studio.releasesUrl,
    privacyUrl: privacy.smsSpaceUrl,
  },
  {
    id: 'wandrly',
    name: 'Wandrly',
    category: 'Group Road Trip Planner & Expense Splitter',
    // Its own line, from the app's README and sign-in screen: "Plan together. Wander easy."
    tagline: 'Plan the days, split the costs and drive together. Plan together, wander easy.',
    status: 'web',
    sheet: 'wandrly-plan',
    tone: 'emerald',
    platform: 'Android app in progress',
    webUrl: 'https://wandrly.vercel.app/',
    playUrl: null,
    releasesUrl: null,
    privacyUrl: null,
  },
]

/** The open slot after the last app, shown in the hero switcher and the roster. */
export const ROADMAP_SLOT = {
  id: 'upcoming',
  name: 'Upcoming',
  title: 'More in the works',
  /** How the rotating headline ends on this slot. */
  heroWord: 'more on Google Play',
  body: 'Each new Claybird app starts with one question: what does it really need from you?',
} as const

/** Kept for code that refers to an app by id. */
export const apps = Object.fromEntries(STUDIO_APPS.map((a) => [a.id, a])) as Record<'sms-space' | 'wandrly', StudioApp> &
  Record<string, StudioApp | undefined>

export function statusLabel(app: Pick<StudioApp, 'status'>): string {
  switch (app.status) {
    case 'live':
      return 'Live on Google Play'
    case 'web':
      return 'Live web app'
    case 'coming-soon':
      return 'Coming soon'
    case 'in-progress':
      return 'In progress'
    default:
      return 'Planned'
  }
}

/** The app ids the #apps switcher shows, in order. */
export type AppId = 'sms-space' | 'wandrly'
export const APP_IDS: AppId[] = ['sms-space', 'wandrly']
