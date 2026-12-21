import { AppThemeProvider } from '@/app/AppThemeProvider'
import { AppRouter } from '@/app/router'

export function App() {
  return (
    <AppThemeProvider>
      <AppRouter />
    </AppThemeProvider>
  )
}