import { SmsSpaceIcon } from './ui'
import { WandrlyIcon } from './WandrlyIcon'

/** Each app's own icon: SMS Space's owl, Wandrly's emerald "W". */
export function AppIcon({ id, className = 'size-10' }: { id: string; className?: string }) {
  if (id === 'wandrly') return <WandrlyIcon className={className} />
  return <SmsSpaceIcon className={className} />
}
