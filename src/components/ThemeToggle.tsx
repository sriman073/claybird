import { Laptop, Moon, Sun } from 'lucide-react'
import { useTheme, type ThemeChoice } from '../lib/theme'

const OPTIONS: { id: ThemeChoice; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Laptop },
]

export function ThemeToggle() {
  const { choice, setChoice } = useTheme()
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
            className={`grid size-8 place-items-center rounded-full transition-colors ${
              active ? 'bg-indigo-soft text-indigo-text' : 'text-muted-2 hover:text-ink'
            }`}
          >
            <Icon className="size-4" aria-hidden />
          </button>
        )
      })}
    </div>
  )
}
