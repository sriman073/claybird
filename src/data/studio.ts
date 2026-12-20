/**
 * Everything about the studio and its apps that is likely to change lives here.
 * To take an app live, change its `status` to 'live' and fill in `playUrl`.
 */

export type AppStatus = 'coming-soon' | 'live'

export interface StudioApp {
  id: 'sms-space' | 'wandrly'
  name: string
  tagline: string
  status: AppStatus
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
} as const

export const privacy = {
  smsSpaceUrl: `${BASE}sms-space/privacy.html`,
  noticeVersion: '1.0',
  effectiveDate: '20 December 2026',
} as const

export const apps: Record<StudioApp['id'], StudioApp> = {
  'sms-space': {
    id: 'sms-space',
    name: 'SMS Space',
    tagline: 'A calm, offline SMS organizer and expense tracker for Android, made for India.',
    status: 'coming-soon',
    playUrl: null,
    releasesUrl: studio.releasesUrl,
    privacyUrl: privacy.smsSpaceUrl,
  },
  wandrly: {
    id: 'wandrly',
    name: 'Wandrly',
    tagline: 'Plan group road trips together and split the costs fairly.',
    status: 'coming-soon',
    playUrl: null,
    releasesUrl: null,
    privacyUrl: null,
  },
}

export function statusLabel(app: StudioApp): string {
  return app.status === 'live' ? 'Live on Google Play' : 'Coming soon'
}
