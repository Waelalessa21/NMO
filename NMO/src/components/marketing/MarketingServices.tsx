import { Box, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { pageEnterSx } from '@/components/marketing/pageEnter'
import { useSectionReveal } from '@/components/marketing/useSectionReveal'
import { brand } from '@/theme/brand'

const icon = (children: ReactNode) => (
  <Box component="svg" viewBox="0 0 24 24" aria-hidden sx={{ width: 26, height: 26, fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }}>
    {children}
  </Box>
)

const serviceColor = '#4d7cff'

const services = [
  { key: 'bookings', icon: icon(<><rect x="4" y="6" width="16" height="14" rx="2" /><path d="M4 10h16M8 4v4M16 4v4" /></>) },
  { key: 'site', icon: icon(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18" /></>) },
  { key: 'team', icon: icon(<><circle cx="9" cy="9" r="3" /><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5M16 6.5a3 3 0 010 5.5M18 14.8c1.6.6 2.6 2 3 4.2" /></>) },
  { key: 'brand', icon: icon(<><path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6L12 16.7 6.7 19.6l1.1-6L3.4 9.4l6-.8z" /></>) },
] as const

export function MarketingServices() {
  const { t } = useTranslation('common', { keyPrefix: 'services' })
  const { sectionRef, inView } = useSectionReveal()

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="services"
      aria-labelledby="services-title"
      sx={{ width: '100%', maxWidth: 1080, mx: 'auto', px: { xs: 1.25, sm: 2.5 }, pt: { xs: 2, sm: 3 }, pb: { xs: 5, sm: 6, md: 7 } }}
    >
      <Box sx={{ textAlign: 'center', mb: { xs: 2.5, sm: 3.5 }, ...pageEnterSx(inView, 0, { y: 18 }) }}>
        <Typography
          id="services-title"
          component="h2"
          sx={{ m: 0, fontWeight: 800, fontSize: { xs: '1.65rem', sm: '2rem', md: '2.35rem' }, lineHeight: 1.3, letterSpacing: '-0.02em', color: brand.navy }}
        >
          <Trans i18nKey="services.title" ns="common" components={{ accent: <Box component="span" sx={{ color: brand.blue }} />, br: <br /> }} />
        </Typography>
      </Box>

      <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: { xs: 1.25, md: '14px' }, ...pageEnterSx(inView, 1, { y: 20 }) }}>
        {services.map((s) => (
          <Box
            key={s.key}
            component="li"
            tabIndex={0}
            sx={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 1.5, md: 2.5 },
              borderRadius: '22px',
              bgcolor: '#fff',
              color: serviceColor,
              border: '1px solid rgba(27, 32, 85, 0.06)',
              px: { xs: 2, md: 3 },
              py: { xs: 2, md: 2.5 },
              cursor: 'default',
              outline: 'none',
              transition: 'background-color 240ms ease, color 240ms ease, border-color 240ms ease, transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
              '&:hover, &:focus-visible': { bgcolor: serviceColor, color: '#fff', borderColor: serviceColor, transform: 'translateY(-2px)' },
              '&:focus-visible': { boxShadow: `0 0 0 3px #fff, 0 0 0 5px ${serviceColor}` },
              '&:hover .svc-icon, &:focus-visible .svc-icon': { bgcolor: 'rgba(255,255,255,0.2)' },
              '&:hover .svc-desc, &:focus-visible .svc-desc': { color: 'rgba(255,255,255,0.88)' },
              '&:hover .svc-cta, &:focus-visible .svc-cta': { opacity: 1, transform: 'none' },
              '@media (hover: none)': { '.svc-cta': { opacity: 1, transform: 'none' } },
              '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
            }}
          >
            <Box className="svc-icon" sx={{ width: 52, height: 52, flexShrink: 0, borderRadius: '16px', bgcolor: '#fff', display: 'grid', placeItems: 'center', transition: 'background-color 240ms ease' }}>
              {s.icon}
            </Box>
            <Typography component="h3" sx={{ m: 0, flexShrink: 0, minWidth: { md: 150 }, fontWeight: 800, fontSize: { xs: '1.4rem', md: '1.9rem' }, letterSpacing: '-0.03em', lineHeight: 1.2 }}>
              {t(`items.${s.key}.name`)}
            </Typography>
            <Typography className="svc-desc" sx={{ m: 0, flex: 1, minWidth: 0, display: { xs: 'none', sm: 'block' }, fontSize: '0.95rem', lineHeight: 1.7, color: 'rgba(27, 32, 85, 0.68)', transition: 'color 240ms ease' }}>
              {t(`items.${s.key}.desc`)}
            </Typography>
            <Box
              className="svc-cta"
              component="span"
              sx={{ flexShrink: 0, borderRadius: 999, bgcolor: '#fff', color: brand.navy, px: 1.75, minHeight: 36, display: { xs: 'none', md: 'inline-flex' }, alignItems: 'center', fontWeight: 700, fontSize: '0.85rem', opacity: 0, transform: 'translateY(4px)', transition: 'opacity 240ms ease, transform 240ms ease' }}
            >
              {t('cta')}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
