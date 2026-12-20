/**
 * Wandrly's sample trip, copied from the app's own demo (roadtrip-nest src/demo/seed.ts and
 * src/demo/external.ts, as shown on wandrly-demo.vercel.app): "Goa Coastal Run", Mumbai to Goa to
 * Gokarna, four friends in an SUV. Nothing here is real data about anyone.
 */
export const TRIP = {
  name: 'Goa Coastal Run',
  route: ['Mumbai', 'Goa', 'Gokarna'],
  dates: '18 Dec, 7:00 am to 23 Dec, 5:00 pm',
  vehicle: 'SUV',
  people: 4,
  day: 3,
  days: 6,
} as const

export interface Person {
  id: 'you' | 'meera' | 'aria' | 'kabir'
  name: string
  short: string
  initial: string
  color: string
}

export const CREW: Person[] = [
  { id: 'you', name: 'You', short: 'You', initial: 'Y', color: '#06603F' },
  { id: 'meera', name: 'Meera Iyer', short: 'Meera', initial: 'M', color: '#2F6690' },
  { id: 'aria', name: 'Aria Sharma', short: 'Aria', initial: 'A', color: '#0A8A5C' },
  { id: 'kabir', name: 'Kabir Mehta', short: 'Kabir', initial: 'K', color: '#8A6A3B' },
]
export const person = (id: Person['id']) => CREW.find((p) => p.id === id)!

export interface Stop {
  time: string
  name: string
  kind: 'viewpoint' | 'food' | 'rest' | 'fuel' | 'attraction' | 'stay' | 'drive'
  km: number
  note?: string
  by?: Person['id']
}

/** The day-by-day plan; stops were added by different people, as in the demo. */
export const DAYS: { day: number; title: string; stops: Stop[] }[] = [
  {
    day: 1,
    title: 'Mumbai to Satara',
    stops: [
      { time: '8:30 am', name: 'Lonavala viewpoint', kind: 'viewpoint', km: 85, note: 'Quick photo break above the fog' },
      { time: '1:00 pm', name: 'Pune lunch at Vaishali', kind: 'food', km: 70, note: 'Misal pav and filter coffee' },
      { time: '4:00 pm', name: 'Satara chai stop', kind: 'rest', km: 110, by: 'aria' },
    ],
  },
  {
    day: 2,
    title: 'Kolhapur to Sawantwadi',
    stops: [
      { time: '9:00 am', name: 'Kolhapur breakfast', kind: 'food', km: 60, note: 'Try the tambda rassa' },
      { time: '11:30 am', name: 'Fuel up at Nipani', kind: 'fuel', km: 75 },
      { time: '3:00 pm', name: 'Amboli Ghat falls', kind: 'attraction', km: 95, note: 'Rain-fed waterfall, wear sandals', by: 'kabir' },
      { time: '8:00 pm', name: 'Stay at Sawantwadi', kind: 'stay', km: 40 },
    ],
  },
  {
    day: 3,
    title: 'Goa',
    stops: [
      { time: '4:30 pm', name: 'Baga Beach sunset', kind: 'attraction', km: 90, note: 'Shacks open from 4' },
      { time: '8:00 pm', name: 'Beachside dinner', kind: 'food', km: 6, note: 'Table for four, booked', by: 'meera' },
    ],
  },
  { day: 4, title: 'Goa', stops: [{ time: '10:00 am', name: 'Fort Aguada', kind: 'attraction', km: 12, by: 'aria' }] },
  {
    day: 5,
    title: 'Gokarna',
    stops: [{ time: '11:00 am', name: 'Om Beach, Gokarna', kind: 'attraction', km: 150, note: 'Walk over the hill to Kudle Beach' }],
  },
  { day: 6, title: 'Home', stops: [{ time: '7:00 am', name: 'Drive back via Konkan coast', kind: 'drive', km: 0 }] },
]

/** The trip's nine shared expenses (₹19,000 in all). One was paid in US dollars and converted. */
export const EXPENSES = [
  { note: 'Tank fill-up in Mumbai', category: 'Fuel', amount: 2400, by: 'you' },
  { note: 'Mumbai-Pune expressway', category: 'Toll', amount: 320, by: 'you' },
  { note: 'Lunch at Vaishali', category: 'Food', amount: 1850, by: 'aria' },
  { note: 'Chai and snacks', category: 'Food', amount: 640, by: 'kabir' },
  { note: 'Sawantwadi homestay', category: 'Stay', amount: 7200, by: 'meera' },
  { note: 'Nipani petrol pump', category: 'Fuel', amount: 2100, by: 'kabir' },
  { note: 'Amboli parking, split by two', category: 'Parking', amount: 150, by: 'aria' },
  { note: 'Sunset cruise deposit, paid as $40', category: 'Activity', amount: 3360, by: 'meera' },
  { note: 'Breakfast at the beach shack, split by three', category: 'Food', amount: 980, by: 'you' },
] as const satisfies readonly { note: string; category: string; amount: number; by: Person['id'] }[]

export const SPENT = EXPENSES.reduce((sum, e) => sum + e.amount, 0)

/** Balances and the three payments that settle them, as the demo's Settle up screen shows. */
export const BALANCES: { id: Person['id']; amount: number; gets: boolean }[] = [
  { id: 'you', amount: 1169, gets: false },
  { id: 'aria', amount: 2543, gets: false },
  { id: 'kabir', amount: 2054, gets: false },
  { id: 'meera', amount: 5766, gets: true },
]
export const PAYMENTS: { from: Person['id']; to: Person['id']; amount: number }[] = [
  { from: 'aria', to: 'meera', amount: 2543 },
  { from: 'kabir', to: 'meera', amount: 2054 },
  { from: 'you', to: 'meera', amount: 1169 },
]

/** "Tell the convoy": the one-tap statuses on Wandrly's live map. */
export const CONVOY_STATUSES = ['Stopped for petrol', 'Stopped for food', 'Break', 'Problem', 'Slow down', 'Going ahead', 'Back on the road'] as const
export type ConvoyStatus = (typeof CONVOY_STATUSES)[number]

/** Today's route on the live map: Goa to Gokarna, 148 km, and where each person is. */
export const ROUTE = { from: 'Goa', to: 'Gokarna', km: 148 }
export const RIDERS: { id: Person['id']; state: 'sharing' | 'waiting' | 'off'; km?: number; status?: ConvoyStatus }[] = [
  { id: 'aria', state: 'sharing', km: 52, status: 'Stopped for petrol' },
  { id: 'meera', state: 'waiting', status: 'Break' },
  { id: 'kabir', state: 'off' },
]

/** Places near Panjim from OpenStreetMap, as the demo's route ideas show them. OSM has no ratings, so none are claimed. */
export const NEARBY = [
  { name: 'Fort Aguada', kind: 'Fort', where: 'Candolim', note: 'Heritage site with a Wikipedia page' },
  { name: 'Viva Panjim', kind: 'Goan restaurant', where: 'Fontainhas', note: 'Open 12 to 3 and 7 to 11' },
  { name: 'Panjim Inn', kind: 'Guest house', where: 'Fontainhas', note: 'Heritage stay in the old quarter' },
] as const

export const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`
