import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import './styles/index.css'

// Popover (the phone menu, "việc cần làm", the toast) is Baseline since 2025. Only browsers
// too old for it load the polyfill, as a separate chunk.
if (!Object.hasOwn(HTMLElement.prototype, 'popover')) void import('@oddbird/popover-polyfill')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
