import type { ReactNode } from 'react'
import { ArrowUpRight, Bell, Camera, Coins, KeyRound, ListChecks, Map, MapPinned, Mic, Receipt, Scale, Smartphone, Sparkles, Users, type LucideIcon } from 'lucide-react'
import { SheetOverview, StatCard } from '../../components/ui'
import { AndroidFrame, WandrlyTrip } from '../../components/Device'
import { FramedIcon } from '../../components/FramedIcon'
import { WandrlyIcon } from '../../components/WandrlyIcon'
import { apps, statusLabel } from '../../data/studio'
import { NEARBY, SPENT, inr } from '../../data/wandrly'
import { AiPlanner, ConvoyBoard, PackingList, PasteToAdd, SettleUp, TripDays, TripPoll } from './demos'

const wandrly = apps.wandrly
const EYEBROW = `Wandrly · ${statusLabel(wandrly)}`

function Tiles({ items }: { items: { icon: LucideIcon; title: string; body: string }[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {items.map(({ icon, title, body }) => (
        <div key={title} className="glass lumen rounded-2xl border border-hairline p-5" data-tone="emerald">
          <FramedIcon icon={icon} tone="emerald" />
          <p className="mt-3 font-display text-base font-semibold text-ink">{title}</p>
          <p className="mt-1 text-[14px] leading-relaxed text-muted">{body}</p>
        </div>
      ))}
    </div>
  )
}

/** The closing strip on every Wandrly sheet: open the real app, and a plain note on what the screens show. */
function OpenWandrly({ children }: { children?: ReactNode }) {
  return (
    <div className="stage-emerald lumen flex flex-col gap-4 rounded-3xl border border-hairline p-6 md:flex-row md:items-center md:justify-between md:p-7" data-tone="emerald">
      <div className="flex items-start gap-4">
        <WandrlyIcon className="size-12" />
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-ink">Wandrly is a live web app.</p>
          <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-muted">
            {children ?? 'Sign in with Google and start a trip. The Android app is in progress. The screens here use the demo trip’s sample data.'}
          </p>
        </div>
      </div>
      {wandrly.webUrl && (
        <a
          href={wandrly.webUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-emerald px-5 py-3 text-[15px] font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-emerald-strong active:scale-[0.97] md:self-auto"
        >
          Open Wandrly
          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  )
}

export function WandrlyPlanSheet() {
  return (
    <div className="space-y-8">
      <SheetOverview
        accent="emerald"
        eyebrow={EYEBROW}
        title="One plan for the whole group, not a long chat."
        body={
          <p>
            Start a trip, share an invite link or code, and everyone plans in the same place: the route, the stops for
            each day, the budget and the packing. Built mainly for road trips in India, in rupees by default, in English
            and Hindi.
          </p>
        }
        highlights={[
          'Invite people with a link or a code; admins manage roles, and a trip always keeps one admin.',
          'A day-by-day itinerary anyone can add stops to.',
          'A cost planner for fuel, tolls, food and stay.',
          'Polls, a shared packing list, trip chat and a journal.',
        ]}
      />
      <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-stretch">
        <div className="stage-emerald lumen grid place-items-center rounded-3xl border border-hairline p-5 md:p-8" data-tone="emerald">
          <AndroidFrame width={280}>
            <WandrlyTrip />
          </AndroidFrame>
        </div>
        <TripDays start={2} />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <TripPoll />
        <PackingList />
      </div>
      <Tiles
        items={[
          { icon: KeyRound, title: 'Join with a code', body: 'Send the link or the short code; people join the trip as members.' },
          { icon: Coins, title: 'Plan the budget', body: 'Fuel, tolls, food and stay, worked out before you leave.' },
          { icon: ListChecks, title: 'Afterwards', body: 'A trip memory and replay, and a PDF summary of the whole trip.' },
        ]}
      />
      <OpenWandrly />
    </div>
  )
}

export function WandrlyConvoySheet() {
  return (
    <div className="space-y-8">
      <SheetOverview
        accent="emerald"
        eyebrow={EYEBROW}
        title="Drive as a convoy, on one live map."
        body={
          <p>
            On the road, the live map shows today's route as a line with everyone who is sharing on it. One tap tells
            the rest of the group you've stopped for petrol or food, need a break, or are back on the road.
          </p>
        }
        highlights={[
          'Sharing is off until you switch it on, and you can switch it off at any time.',
          'Each person shows as sharing, waiting for a position, or not sharing.',
          'A status lasts until you tap Back on the road, or for 2 hours.',
          'Sharing works while Wandrly is open; alerts can reach you when it is closed.',
        ]}
      />
      <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-stretch">
        <ConvoyBoard />
        <div className="grid gap-3">
          <StatCard value="148 km" label="Today’s route in the demo, Goa to Gokarna" tint="emerald" />
          <StatCard value="2 of 4" label="People sharing their position" tint="cobalt" />
          <StatCard value="7" label="One-tap statuses for the convoy" tint="amber" />
        </div>
      </div>
      <Tiles
        items={[
          { icon: Map, title: 'Today’s route', body: 'The line joins the day’s stops, with road length where the phone knows it.' },
          { icon: Users, title: 'Ask to share', body: 'See who isn’t sharing and ask them with one tap.' },
          { icon: Bell, title: 'Alerts', body: 'Turn on alerts once sharing is on, so the group hears about a stop.' },
        ]}
      />
      <OpenWandrly />
    </div>
  )
}

export function WandrlySplitSheet() {
  return (
    <div className="space-y-8">
      <SheetOverview
        accent="emerald"
        eyebrow={EYEBROW}
        title="One shared expense list, settled in a few payments."
        body={
          <p>
            Everyone adds what they paid to one list. Wandrly works out the balances and the fewest payments that settle
            them, and anyone can mark a payment settled when it's done.
          </p>
        }
        highlights={[
          'Uneven splits: share a bill between only the people it was for.',
          '14 currencies; a bill paid in dollars is converted to the trip’s rupees.',
          'Paste a bank or UPI message, scan a receipt, or say it out loud.',
          'Entries made without a connection are queued and sent later.',
        ]}
      />
      <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-stretch">
        <SettleUp />
        <PasteToAdd />
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard value={inr(SPENT)} label="Spent on the demo trip" tint="emerald" />
        <StatCard value="9" label="Expenses, one paid in dollars" />
        <StatCard value="3" label="Payments settle everyone" tint="success" />
        <StatCard value="14" label="Currencies to pay in" tint="cobalt" />
      </div>
      <Tiles
        items={[
          { icon: Receipt, title: 'Scan receipts', body: 'The receipt is read on the phone; the reader needs a connection once, then works offline.' },
          { icon: Mic, title: 'Say it', body: 'Add an expense by voice when your hands are full.' },
          { icon: Scale, title: 'Who pays whom', body: 'Balances first, then the payments that settle them.' },
        ]}
      />
      <OpenWandrly />
    </div>
  )
}

export function WandrlyIdeasSheet() {
  return (
    <div className="space-y-8">
      <SheetOverview
        accent="emerald"
        eyebrow={EYEBROW}
        title="Plan with AI, and find real places on the way."
        body={
          <p>
            The AI trip planner knows your route, dates, vehicle and group, and drafts days, drives and stays when you
            ask. Route ideas come from OpenStreetMap: real places near your stops, with no invented ratings.
          </p>
        }
        highlights={[
          'Nothing goes to the AI until you press Send.',
          'A daily allowance of AI uses, shown before you send.',
          'Places near each stop from OpenStreetMap: food, stays and sights.',
          'Weather along the route, and hotel and food suggestions.',
        ]}
      />
      <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr] md:items-stretch">
        <AiPlanner />
        <div className="glass flex flex-col rounded-2xl border border-hairline p-5 md:p-6">
          <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-muted-2 uppercase">
            <MapPinned className="size-3.5 text-emerald-text" aria-hidden />
            Near Panjim · OpenStreetMap
          </p>
          <ul className="mt-3 divide-y divide-hairline">
            {NEARBY.map((n) => (
              <li key={n.name} className="py-3">
                <p className="flex items-baseline justify-between gap-2 text-[14px]">
                  <span className="font-semibold text-ink">{n.name}</span>
                  <span className="text-[11.5px] text-muted-2">{n.where}</span>
                </p>
                <p className="mt-0.5 text-[12.5px] text-muted">
                  {n.kind} · {n.note}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-auto pt-3 text-[12px] text-muted">OpenStreetMap has no star ratings, so Wandrly doesn’t show any.</p>
        </div>
      </div>
      <Tiles
        items={[
          { icon: Sparkles, title: 'Suggestions', body: 'Start from a suggested ask, change it, or write your own.' },
          { icon: Camera, title: 'Real photos', body: 'Places with a Wikipedia page show a photo with its credit.' },
          { icon: Smartphone, title: 'Ideas on the go', body: 'Find fuel and places near where the group is right now.' },
        ]}
      />
      <OpenWandrly />
    </div>
  )
}
