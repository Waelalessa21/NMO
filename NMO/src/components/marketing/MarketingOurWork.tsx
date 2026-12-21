import { Box, Typography } from '@mui/material'
import { Trans, useTranslation } from 'react-i18next'
import { pageEnterSx } from '@/components/marketing/pageEnter'
import { useSectionReveal } from '@/components/marketing/useSectionReveal'
import { brand } from '@/theme/brand'

const projects = [
  { key: 'jsr', url: 'https://jsrsa.site', host: 'jsrsa.site', image: '/images/work/jsrsa.jpg', bg: '#E7F3FF', accent: '#3D6BFF' },
  { key: 'sayeer', url: 'https://sayeer.sa', host: 'sayeer.sa', image: '/images/work/sayeer.jpg', bg: '#FFF1E6', accent: '#E06A22' },
] as const

export function MarketingOurWork() {
  const { t } = useTranslation('common', { keyPrefix: 'ourWork' })
  const { sectionRef, inView } = useSectionReveal()

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="our-work"
      aria-labelledby="our-work-title"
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
          id="our-work-title"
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
            i18nKey="ourWork.title"
            ns="common"
            components={{ accent: <Box component="span" sx={{ color: brand.blue }} /> }}
          />
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gap: { xs: 1.25, md: '14px' },
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          ...pageEnterSx(inView, 1, { y: 20 }),
        }}
      >
        {projects.map((p) => (
          <Box
            key={p.key}
            component="a"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t(`${p.key}.name`)} — ${p.host}`}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              minWidth: 0,
              overflow: 'hidden',
              borderRadius: '22px',
              bgcolor: p.bg,
              p: { xs: 2, md: 2.25 },
              pb: 0,
              textDecoration: 'none',
              color: 'inherit',
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              '&:hover': { transform: 'translateY(-4px)' },
              '&:hover .work-shot': { transform: 'translateY(-6px)' },
              '&:focus-visible': { outline: `3px solid ${brand.blue}`, outlineOffset: 2 },
              '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5 }}>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  component="h3"
                  sx={{ m: 0, fontWeight: 800, fontSize: { xs: '1.55rem', md: '1.7rem' }, lineHeight: 1.25, letterSpacing: '-0.03em', color: p.accent }}
                >
                  {t(`${p.key}.name`)}
                </Typography>
                <Typography sx={{ m: 0, mt: 0.75, fontSize: '0.95rem', lineHeight: 1.6, color: 'rgba(27, 32, 85, 0.7)' }}>
                  {t(`${p.key}.desc`)}
                </Typography>
              </Box>
              <Box
                component="span"
                sx={{
                  flexShrink: 0,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.6,
                  borderRadius: 999,
                  bgcolor: brand.navy,
                  color: '#fff',
                  px: 1.6,
                  minHeight: 36,
                  fontWeight: 700,
                  fontSize: '0.82rem',
                }}
              >
                <span dir="ltr">{p.host}</span>
                <Box component="svg" viewBox="0 0 16 16" aria-hidden sx={{ width: 12, height: 12, '[dir="rtl"] &': { transform: 'scaleX(-1)' } }}>
                  <path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </Box>
              </Box>
            </Box>

            <Box sx={{ flex: 1, display: 'flex', alignItems: 'flex-end', mt: 2, overflow: 'hidden' }}>
              <Box
                className="work-shot"
                component="img"
                src={p.image}
                alt=""
                loading="lazy"
                sx={{
                  width: '100%',
                  display: 'block',
                  aspectRatio: '16 / 10',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  borderRadius: '14px 14px 0 0',
                  boxShadow: '0 18px 34px rgba(27, 32, 85, 0.16)',
                  transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
