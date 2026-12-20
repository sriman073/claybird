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

createRoot(root).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
)
