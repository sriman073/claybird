import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ThemeProvider } from './lib/theme'
import { ToastProvider } from './lib/toast'
import './index.css'

const root = document.getElementById('root')!
// The page ships readable static content inside #root for visitors without JavaScript.
root.replaceChildren()
root.removeAttribute('data-static')
// Lets the CSS hide native scrollbars on mouse and trackpad devices; the app draws its own.
document.documentElement.classList.add('os-on')

// Light leak: one listener for the whole page writes the pointer position onto the card under it.
// It touches CSS variables only, so React never re-renders for it.
let lumenFrame = 0
document.addEventListener(
  'pointermove',
  (event) => {
    if (event.pointerType === 'touch') return
    cancelAnimationFrame(lumenFrame)
    lumenFrame = requestAnimationFrame(() => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>('.lumen')
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--px', `${event.clientX - rect.left}px`)
      card.style.setProperty('--py', `${event.clientY - rect.top}px`)
    })
  },
  { passive: true },
)

createRoot(root).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
)
