import { CacheProvider } from '@emotion/react'
import { alpha, CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import type { Theme } from '@mui/material/styles'
import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { cacheLtr, cacheRtl } from '@/app/emotionCache'
import { brand } from '@/theme/brand'
import { appFontStack } from '@/styles/fontFamily'

type AppThemeProviderProps = {
  children: React.ReactNode
}

export function AppThemeProvider({ children }: AppThemeProviderProps) {
  const { i18n } = useTranslation()
  const isRtl = i18n.language.startsWith('ar')

  useEffect(() => {
    document.documentElement.lang = isRtl ? 'ar' : 'en'
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  }, [isRtl])

  const theme = useMemo(
    () =>
      createTheme({
        direction: isRtl ? 'rtl' : 'ltr',
        palette: {
          primary: {
            main: brand.blue,
            dark: brand.navy,
            contrastText: '#ffffff',
          },
          background: {
            default: brand.background,
            paper: '#ffffff',
          },
          text: {
            primary: brand.navy,
            secondary: alpha(brand.navy, 0.72),
          },
        },
        typography: {
          fontFamily: appFontStack,
          body1: { lineHeight: isRtl ? 1.7 : 1.5 },
          body2: { lineHeight: isRtl ? 1.65 : 1.43 },
          h1: {
            fontWeight: 700,
            fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            lineHeight: isRtl ? 1.35 : 1.2,
            color: brand.navy,
          },
          h2: { fontWeight: 700, lineHeight: isRtl ? 1.4 : 1.2, color: brand.navy },
          h3: { fontWeight: 700, lineHeight: isRtl ? 1.4 : 1.2, color: brand.navy },
          h4: { fontWeight: 600, lineHeight: isRtl ? 1.45 : 1.25, color: brand.navy },
          h5: { fontWeight: 600, lineHeight: isRtl ? 1.45 : 1.3, color: brand.navy },
          h6: { fontWeight: 600, lineHeight: isRtl ? 1.5 : 1.35, color: brand.navy },
          button: {
            textTransform: 'none' as const,
            fontWeight: 500,
          },
        },
        shape: {
          borderRadius: 12,
        },
        components: {
          MuiCssBaseline: {
            styleOverrides: {
              body: ({ theme: t }: { theme: Theme }) => ({
                minHeight: '100dvh',
                backgroundColor: t.palette.background.default,
                ...(t.direction === 'rtl'
                  ? { lineHeight: 1.7, textRendering: 'geometricPrecision' as const }
                  : {}),
              }),
              '#root': {
                minHeight: '100dvh',
                display: 'flex',
                flexDirection: 'column',
              },
            },
          },
          MuiButton: {
            styleOverrides: {
              root: { fontWeight: 500 },
            },
          },
        },
      }),
    [isRtl],
  )

  return (
    <CacheProvider value={isRtl ? cacheRtl : cacheLtr}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </CacheProvider>
  )
}