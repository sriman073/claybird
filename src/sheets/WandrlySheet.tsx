import { Map, Receipt, Users } from 'lucide-react'
import { ClaybirdMark, SheetOverview } from '../components/ui'
import { apps, statusLabel, studio } from '../data/studio'

export function WandrlySheet() {
  const wandrly = apps.wandrly
  return (
    <div className="space-y-8">
      <SheetOverview
        eyebrow={`Also from Claybird · ${statusLabel(wandrly)}`}
        title="Wandrly: road trips planned together, costs split fairly."
        body={
          <p>
            Wandrly is our next app, for friends and families who travel by road together. Plan the route and stops as a
            group, see everyone on one map while you drive, and settle shared costs without a spreadsheet.
          </p>
        }
        highlights={[
          'One shared plan for the whole group.',
          "Live convoy map while you're on the road.",
          'Shared expenses and fair splits, worked out for you.',
          'Made for Indian roads first.',
        ]}
      />
      <div className="grid gap-3 md:grid-cols-3">
        {[
          { icon: Users, title: 'Plan as a group', body: 'Everyone adds ideas to one trip instead of a long chat.' },
          { icon: Map, title: 'Drive as a convoy', body: 'See where each car is on one map during the drive.' },
          { icon: Receipt, title: 'Split without fuss', body: 'Add a bill once and see who owes whom.' },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-2xl border border-hairline bg-canvas-2 p-5">
            <Icon className="size-5 text-indigo-text" aria-hidden />
            <p className="mt-3 font-display text-base font-semibold text-ink">{title}</p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </div>
      <div className="relative overflow-hidden rounded-3xl border border-hairline bg-indigo-soft p-6 md:p-8">
        <ClaybirdMark mono className="pointer-events-none absolute -right-6 -bottom-8 size-40 opacity-[0.12]" />
        <p className="font-mono text-[11px] tracking-[0.14em] text-indigo-text uppercase">A note from the studio</p>
        <div className="relative mt-3 max-w-2xl space-y-2 text-[16px] leading-relaxed text-ink-2">
          <p>Claybird is a small, independent app studio in {studio.city}.</p>
          <p>We make calm software: no ads, no trackers and no tricks to keep you scrolling.</p>
          <p>Each app starts with one question: does this really need the internet? For SMS Space, the answer was no.</p>
        </div>
      </div>
    </div>
  )
}
