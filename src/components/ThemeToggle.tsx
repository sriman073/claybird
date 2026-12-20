import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Laptop, Moon, Sun } from 'lucide-react'
import { EASE } from '../lib/motion'
import { useTheme, type ThemeChoice } from '../lib/theme'

const OPTIONS: { id: ThemeChoice; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Laptop },
]

export function ThemeToggle() {
  const { choice, setChoice } = useTheme()
  const reduced = useReducedMotion()
  const pillId = useId()
  return (
    <div className="inline-flex items-center rounded-full border border-hairline bg-card p-0.5" role="radiogroup" aria-label="Colour theme">
      {OPTIONS.map(({ id, label, icon: Icon }) => {
        const active = choice === id
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={label}
            title={label}
            onClick={() => setChoice(id)}
            className={`group relative grid size-8 place-items-center rounded-full transition-[color,background-color,transform] duration-200 active:scale-[0.96] ${
              active ? 'text-indigo-text' : 'text-muted-2 hover:bg-ink/[0.05] hover:text-ink dark:hover:bg-white/[0.08]'
            }`}
          >
            {active && (
              <motion.span
                layoutId={`theme-pill-${pillId}`}
                className="absolute inset-0 rounded-full bg-indigo-soft"
                transition={reduced ? { duration: 0 } : { duration: 0.32, ease: EASE }}
                aria-hidden
              />
            )}
            <Icon className="relative size-4 transition-transform duration-300 group-hover:rotate-[-14deg] group-active:scale-90" aria-hidden />
          </button>
        )
      })}
    </div>
  )
}
