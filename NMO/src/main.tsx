import { createRoot } from 'react-dom/client'
import { i18nReady } from '@/i18n'
import '@/styles/fonts.css'
import { App } from '@/app/App'

void i18nReady.then(() => {
  createRoot(document.getElementById('root')!).render(<App />)
})