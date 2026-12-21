import { Box, Button, Typography } from '@mui/material'
import { Trans, useTranslation } from 'react-i18next'
import { Link as RouterLink } from 'react-router-dom'
import { pageEnterSx } from '@/components/marketing/pageEnter'
import { useSectionReveal } from '@/components/marketing/useSectionReveal'
import { brand } from '@/theme/brand'

const CARD_RADIUS = '22px'

const cardBase = {
  borderRadius: CARD_RADIUS,
  overflow: 'hidden',
  minWidth: 0,
  position: 'relative',
} as const

export function MarketingWhyChoose() {
  const { t } = useTranslation('common', { keyPrefix: 'whyChoose' })
  const { sectionRef, inView } = useSectionReveal()

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="features"
      aria-labelledby="why-choose-title"
      sx={{
        width: '100%',
        maxWidth: 1080,
        mx: 'auto',
        px: { xs: 1.25, sm: 2.5 },
        pt: { xs: 2, sm: 3 },
        pb: { xs: 5, sm: 6, md: 7 },
      }}
    >
      <Box sx={{ textAlign: 'center', mb: { xs: 2.5, sm: 3.5 }, ...pageEnterSx(inView, 0, { y: 18 }) }}>
        <Typography
          id="why-choose-title"
          component="h2"
          sx={{
            m: 0,
            fontWeight: 800,
            fontSize: { xs: '1.65rem', sm: '2rem', md: '2.35rem' },
            lineHeight: 1.3,
            letterSpacing: '-0.02em',
            color: brand.navy,
          }}
        >
          <Trans
            i18nKey="whyChoose.title"
            ns="common"
            components={{
              accent: <Box component="span" sx={{ color: brand.blue }} />,
            }}
          />
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: { xs: 1.25, md: '14px' },
          gridTemplateColumns: { xs: '1fr', md: '1.02fr 1.28fr 1.02fr' },
          gridTemplateRows: { xs: 'auto', md: '132px minmax(150px, 1fr) 128px' },
          gridTemplateAreas: {
            xs: '"bookings" "site" "reach" "team" "launch" "identity"',
            md: '"identity site launch" "reach site bookings" "reach team bookings"',
          },
          ...pageEnterSx(inView, 1, { y: 20 }),
        }}
      >
        <Box
          sx={{
            ...cardBase,
            gridArea: 'launch',
            bgcolor: '#FFF1E6',
            p: 2,
            minHeight: { xs: 132, md: 0 },
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Typography
            component="h3"
            sx={{
              m: 0,
              fontWeight: 800,
              fontSize: { xs: '1.05rem', md: '1.12rem' },
              lineHeight: 1.35,
              color: '#E06A22',
              whiteSpace: 'pre-line',
            }}
          >
            {t('launch')}
          </Typography>
        </Box>

        <Box
          sx={{
            ...cardBase,
            gridArea: 'site',
            bgcolor: '#F4F7FB',
            p: { xs: 2, md: 2.25 },
            display: 'flex',
            alignItems: 'center',
            minHeight: { xs: 140, md: 0 },
          }}
        >
          <Typography
            component="h3"
            sx={{
              m: 0,
              fontWeight: 800,
              fontSize: { xs: '1.55rem', md: '1.7rem' },
              lineHeight: 1.25,
              letterSpacing: '-0.03em',
              color: brand.blue,
              whiteSpace: 'pre-line',
            }}
          >
            {t('site')}
          </Typography>
        </Box>

        <Box
          sx={{
            ...cardBase,
            gridArea: 'identity',
            bgcolor: '#E7F3FF',
            px: 2,
            py: 1.75,
            minHeight: { xs: 120, md: 0 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          <Typography
            component="h3"
            sx={{
              m: 0,
              fontWeight: 800,
              fontSize: { xs: '1.05rem', md: '1.12rem' },
              lineHeight: 1.35,
              color: '#4C9BE0',
              whiteSpace: 'pre-line',
            }}
          >
            {t('identity')}
          </Typography>
          <Typography sx={{ m: 0, fontWeight: 800, fontSize: '0.8rem', lineHeight: 1, color: brand.navy, flexShrink: 0 }}>
            نمو
          </Typography>
        </Box>

        <Box
          sx={{
            ...cardBase,
            gridArea: 'bookings',
            background: 'linear-gradient(165deg, #E6F5EC 0%, #F4FBF6 58%, #DDF3E6 100%)',
            p: { xs: 2.25, md: 2.5 },
            minHeight: { xs: 220, md: 0 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 2,
          }}
        >
          <Typography
            component="h3"
            sx={{
              m: 0,
              fontWeight: 800,
              fontSize: { xs: '1.9rem', md: '2.05rem' },
              lineHeight: 1.18,
              letterSpacing: '-0.03em',
              color: '#1F8A4C',
              whiteSpace: 'pre-line',
            }}
          >
            {t('bookings')}
          </Typography>
          <Button
            component={RouterLink}
            to="/register"
            sx={{
              borderRadius: 999,
              bgcolor: brand.navy,
              color: '#fff',
              px: 2.1,
              minHeight: 42,
              fontWeight: 700,
              fontSize: '0.92rem',
              textTransform: 'none',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#111111', boxShadow: 'none' },
            }}
          >
            {t('bookingsCta')}
          </Button>
        </Box>

        <Box
          sx={{
            ...cardBase,
            gridArea: 'team',
            bgcolor: '#F3F7FF',
            px: 2,
            py: 1.5,
            minHeight: { xs: 112, md: 0 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Typography
            component="h3"
            sx={{
              m: 0,
              textAlign: 'center',
              fontWeight: 800,
              fontSize: { xs: '1.05rem', md: '1.08rem' },
              lineHeight: 1.3,
              color: brand.navy,
              whiteSpace: 'pre-line',
            }}
          >
            {t('team')}
          </Typography>
        </Box>

        <Box
          sx={{
            ...cardBase,
            gridArea: 'reach',
            bgcolor: '#FDE7D4',
            p: { xs: 2.25, md: 2.5 },
            minHeight: { xs: 140, md: 0 },
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Typography
            component="h3"
            sx={{
              m: 0,
              maxWidth: '10.5rem',
              fontWeight: 800,
              fontSize: { xs: '1.55rem', md: '1.7rem' },
              lineHeight: 1.22,
              letterSpacing: '-0.03em',
              color: '#E36B1E',
              whiteSpace: 'pre-line',
            }}
          >
            {t('reach')}
          </Typography>
        </Box>
      </Box>
    </Box>
  )
}
