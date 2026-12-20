import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ThemeProvider } from './lib/theme'
import { ToastProvider } from './lib/toast'
import { installTilt } from './lib/tilt'
import './index.css'

const root = document.getElementById('root')!
// The page ships readable static content inside #root for visitors without JavaScript.
root.replaceChildren()
root.removeAttribute('data-static')
// Lets the CSS hide native scrollbars on mouse and trackpad devices; the app draws its own.
document.documentElement.classList.add('os-on')

// Small 3D lean on cards for a mouse or pen; see lib/tilt.ts.
installTilt()

createRoot(root).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
)
