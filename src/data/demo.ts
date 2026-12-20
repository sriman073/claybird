/** Made-up sample data for the interactive previews. Nothing here is a real person or account. */

export type InboxTab = 'inbox' | 'otps' | 'bills'

export interface DemoMessage {
  id: string
  sender: string
  header: string
  preview: string
  time: string
  category: 'Personal' | 'OTP' | 'Finance' | 'Services' | 'Offers'
  /** The filter chip inside Services, as the app names them. */
  chip?: 'Bills' | 'Govt' | 'Bookings' | 'Account' | 'Travel'
  otp?: string
  unread?: boolean
  due?: string
}

export const inboxMessages: Record<InboxTab, DemoMessage[]> = {
  inbox: [
    { id: 'm1', sender: 'Amma', header: '+91 ••••• •••21', preview: 'Reached home safely. Call when free.', time: '9:38', category: 'Personal', unread: true },
    { id: 'm2', sender: 'HDFC Bank', header: 'VM-HDFCBK-S', preview: '482913 is your OTP for NetBanking login.', time: '9:36', category: 'OTP', otp: '482913', unread: true },
    { id: 'm3', sender: 'ICICI Bank', header: 'AD-ICICIT-T', preview: 'Rs 349.00 debited via UPI to Swiggy.', time: '8:12', category: 'Finance' },
    { id: 'm4', sender: 'IRCTC', header: 'AD-IRCTCI-S', preview: 'PNR 4521986730 · 12760 HYB to MAS · B2 34', time: 'Yesterday', category: 'Services', chip: 'Travel' },
    { id: 'm5', sender: 'Zomato', header: 'AD-ZOMATO-P', preview: 'Flat 40% off on your next order tonight', time: 'Yesterday', category: 'Offers' },
  ],
  otps: [
    { id: 'o1', sender: 'HDFC Bank', header: 'VM-HDFCBK-S', preview: 'NetBanking login · valid 10 min', time: '9:36', category: 'OTP', otp: '482913', unread: true },
    { id: 'o2', sender: 'Amazon', header: 'JM-AMAZON-S', preview: 'Delivery code for order ending 7731', time: '8:02', category: 'OTP', otp: '7305' },
    { id: 'o3', sender: 'DigiLocker', header: 'BP-DGLOCK-G', preview: 'Sign-in code · do not share', time: 'Mon', category: 'OTP', otp: '660154' },
  ],
  bills: [
    { id: 'b1', sender: 'Airtel', header: 'VK-AIRTEL-S', preview: 'Postpaid bill Rs 599 due on 24 Dec', time: '7:15', category: 'Services', chip: 'Bills', due: 'Due in 4 days' },
    { id: 'b2', sender: 'Apollo Clinic', header: 'VM-APOLLO-S', preview: 'Appointment confirmed for 23 Dec, 10:30 AM', time: 'Mon', category: 'Services', chip: 'Bookings' },
    { id: 'b3', sender: 'EPFO', header: 'AD-EPFOHO-G', preview: 'Contribution of Rs 1,800 credited', time: 'Sun', category: 'Services', chip: 'Govt' },
    { id: 'b4', sender: 'TGSPDCL', header: 'JA-TSSPDC-S', preview: 'Electricity bill Rs 1,284 for Nov', time: 'Sun', category: 'Services', chip: 'Bills', due: 'Due 28 Dec' },
    { id: 'b5', sender: 'Swiggy', header: 'AD-SWIGGY-S', preview: 'The email on your account was changed', time: 'Sat', category: 'Services', chip: 'Account' },
  ],
}

export interface SpendCategory {
  id: string
  name: string
  amount: number
  color: string
}

export const spendCategories: SpendCategory[] = [
  { id: 'food', name: 'Food and dining', amount: 6420, color: '#6E5FF2' },
  { id: 'bills', name: 'Bills and recharges', amount: 3890, color: '#2C8DF0' },
  { id: 'travel', name: 'Travel', amount: 2760, color: '#34B3C9' },
  { id: 'shopping', name: 'Shopping', amount: 2150, color: '#F08A5D' },
  { id: 'other', name: 'Other', amount: 980, color: '#9AA3B8' },
]

export const transactions = [
  { date: '19 Dec', merchant: 'Swiggy', category: 'Food and dining', amount: 349, via: 'UPI' },
  { date: '18 Dec', merchant: 'Airtel', category: 'Bills and recharges', amount: 599, via: 'Card' },
  { date: '17 Dec', merchant: 'Rapido', category: 'Travel', amount: 142, via: 'UPI · alert' },
  { date: '16 Dec', merchant: 'DMart', category: 'Shopping', amount: 1180, via: 'UPI' },
  { date: '15 Dec', merchant: 'Chai Point', category: 'Food and dining', amount: 60, via: 'UPI · alert' },
]

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
}

export type HeaderKind = 'trai' | 'scam'
export interface SampleSender {
  id: string
  raw: string
  kind: HeaderKind
}

export const sampleSenders: SampleSender[] = [
  { id: 'govind', raw: 'AD-GOVIND-G', kind: 'trai' },
  { id: 'hdfc', raw: 'VM-HDFCBK-T', kind: 'trai' },
  { id: 'jio', raw: 'JA-JIOINF-S', kind: 'trai' },
  { id: 'zomato', raw: 'AD-ZOMATO-P', kind: 'trai' },
  { id: 'scam', raw: '+91 98•• ••7 412', kind: 'scam' },
]

export const brandNames: Record<string, string> = {
  GOVIND: 'Govt of India',
  HDFCBK: 'HDFC Bank',
  JIOINF: 'Jio',
  ZOMATO: 'Zomato',
}

export const operatorCodes: Record<string, string> = { A: 'Airtel', V: 'Vi', J: 'Jio', B: 'BSNL' }
export const circleCodes: Record<string, string> = { D: 'Delhi', M: 'Mumbai', A: 'Andhra Pradesh and Telangana' }

export const suffixMeaning: Record<string, { label: string; detail: string; tint: 'success' | 'cobalt' | 'indigo' | 'amber'; filesTo: string }> = {
  G: { label: 'Government', detail: 'Sent by a government body', tint: 'success', filesTo: 'Services · Govt' },
  T: { label: 'Transactional', detail: 'Bank debit, credit or account alert', tint: 'cobalt', filesTo: 'Finance' },
  S: { label: 'Service', detail: 'Updates, bills and codes you signed up for', tint: 'indigo', filesTo: 'Services' },
  P: { label: 'Promotional', detail: 'Marketing and offers', tint: 'amber', filesTo: 'Offers, silent' },
}
