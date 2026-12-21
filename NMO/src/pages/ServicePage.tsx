import { Box, Button, Typography } from '@mui/material'
import { Link as RouterLink, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MarketingNavbar } from '@/components/marketing/MarketingNavbar'
import { brand } from '@/theme/brand'

const SERVICE_KEYS = ['bookings', 'site', 'team', 'brand'] as const

type ServiceKey = (typeof SERVICE_KEYS)[number]

function isServiceKey(value: string | undefined): value is ServiceKey {
  return SERVICE_KEYS.includes(value as ServiceKey)
}

export function ServicePage() {
  const { service } = useParams()
  const { t } = useTranslation('common', { keyPrefix: 'services' })
  const { t: tRoot } = useTranslation()

  if (!isServiceKey(service)) return <Navigate to="/" replace />

  return (
    <Box sx={{ width: '100%', flex: 1, minHeight: '100%', bgcolor: brand.background }}>
      <MarketingNavbar />
      <Box
        component="section"
        sx={{
          width: '100%',
          maxWidth: 760,
          mx: 'auto',
          px: { xs: 2, sm: 3 },
          pt: { xs: 5, md: 8 },
          pb: { xs: 6, md: 9 },
          textAlign: 'center',
        }}
      >
        <Typography
          component="h1"
          sx={{
            m: 0,
            fontWeight: 800,
            fontSize: { xs: '2rem', md: '2.75rem' },
            lineHeight: 1.25,
            letterSpacing: '-0.03em',
            color: brand.navy,
          }}
        >
          {t(`items.${service}.name`)}
        </Typography>
        <Typography
          component="p"
          sx={{
            m: 0,
            mt: 1.75,
            mx: 'auto',
            maxWidth: '34rem',
            fontSize: { xs: '1rem', md: '1.125rem' },
            lineHeight: 1.8,
            color: 'rgba(27, 32, 85, 0.68)',
          }}
        >
          {t(`items.${service}.desc`)}
        </Typography>
        <Box sx={{ mt: 3.5, display: 'flex', justifyContent: 'center', gap: 1.25, flexWrap: 'wrap' }}>
          <Button
            component={RouterLink}
            to="/register"
            sx={{
              borderRadius: 999,
              bgcolor: brand.blue,
              color: '#fff',
              px: 2.5,
              minHeight: 46,
              fontWeight: 700,
              textTransform: 'none',
              boxShadow: 'none',
              '&:hover': { bgcolor: brand.navy, boxShadow: 'none' },
            }}
          >
            {tRoot('hero.ctaPrimary')}
          </Button>
          <Button
            component={RouterLink}
            to="/"
            sx={{
              borderRadius: 999,
              bgcolor: '#fff',
              color: brand.navy,
              border: '1.5px solid rgba(27, 32, 85, 0.16)',
              px: 2.5,
              minHeight: 46,
              fontWeight: 700,
              textTransform: 'none',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#111111', color: '#fff', borderColor: '#111111', boxShadow: 'none' },
            }}
          >
            {tRoot('backHome')}
          </Button>
        </Box>
      </Box>
    </Box>
  )
}
