import { Box, Button, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MarketingBrandMark } from '@/components/marketing/MarketingBrandMark'
import { pageEnterSx } from '@/components/marketing/pageEnter'
import { useSectionReveal } from '@/components/marketing/useSectionReveal'
import { brand } from '@/theme/brand'

const FOOTER_BG = '#ffffff'
const MUTED = 'rgba(27, 32, 85, 0.55)'
const LINK = 'rgba(27, 32, 85, 0.78)'

type FooterLink = {
  label: string
  to: string
}

function FooterAnchor({ to, children }: { to: string; children: string }) {
  const hash = to.includes('#')
  return (
    <Box
      component={hash ? 'a' : RouterLink}
      href={hash ? to : undefined}
      to={hash ? undefined : to}
      sx={{
        display: 'block',
        color: LINK,
        textDecoration: 'none',
        fontSize: '0.9rem',
        fontWeight: 400,
        lineHeight: 1.7,
        py: 0.2,
        '&:hover': { color: brand.navy },
        '&:focus-visible': { outline: `2px solid ${brand.blue}`, outlineOffset: 3, borderRadius: '4px' },
      }}
    >
      {children}
    </Box>
  )
}

export function MarketingFooter() {
  const { t, i18n } = useTranslation('common', { keyPrefix: 'footer' })
  const { t: tRoot } = useTranslation()
  const { sectionRef, inView } = useSectionReveal({ threshold: 0.08 })
  const isAr = i18n.language.startsWith('ar')

  const columns: { title: string; links: FooterLink[] }[] = [
    {
      title: t('solutions'),
      links: [
        { label: tRoot('services.items.bookings.name'), to: '/services/bookings' },
        { label: tRoot('services.items.site.name'), to: '/services/site' },
        { label: tRoot('services.items.team.name'), to: '/services/team' },
        { label: tRoot('services.items.brand.name'), to: '/services/brand' },
      ],
    },
    {
      title: t('platform'),
      links: [
        { label: tRoot('nav.home'), to: '/' },
        { label: tRoot('nav.features'), to: '/#features' },
        { label: tRoot('nav.ourWork'), to: '/#our-work' },
        { label: tRoot('nav.faq'), to: '/#faq' },
        { label: tRoot('nav.about'), to: '/#about' },
      ],
    },
    {
      title: t('support'),
      links: [
        { label: tRoot('hero.ctaSecondary'), to: '/#contact' },
        { label: tRoot('login'), to: '/login' },
        { label: tRoot('register'), to: '/register' },
      ],
    },
    {
      title: t('legal'),
      links: [{ label: tRoot('nav.privacy'), to: '/privacy' }],
    },
  ]

  const highlights = [t('highlightSite'), t('highlightBookings'), t('highlightTeam')]

  return (
    <Box
      ref={sectionRef}
      component="footer"
      id="contact"
      sx={{
        width: '100%',
        mt: 'auto',
        p: '1rem',
      }}
    >
      <Box
        sx={{
          width: '100%',
          bgcolor: FOOTER_BG,
          color: brand.navy,
          borderRadius: { xs: '24px', md: '32px' },
          border: '1px solid rgba(27, 32, 85, 0.08)',
          px: { xs: 2.25, sm: 4, md: 6 },
          pt: { xs: 3.5, md: 5.5 },
          pb: { xs: 3, md: 4 },
          ...pageEnterSx(inView, 0, { y: 18 }),
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.15fr 0.85fr' },
            gap: { xs: 3.5, md: 6 },
            alignItems: 'start',
            pb: { xs: 3.5, md: 5 },
          }}
        >
          <Box>
            <Typography
              component="h2"
              sx={{
                m: 0,
                fontWeight: 800,
                fontSize: { xs: '1.7rem', sm: '2.15rem', md: '2.45rem' },
                lineHeight: 1.3,
                letterSpacing: '-0.03em',
                color: brand.navy,
                maxWidth: '16ch',
              }}
            >
              {t('ctaTitle')}
            </Typography>
            <Button
              component={RouterLink}
              to="/register"
              sx={{
                mt: 2.25,
                borderRadius: 999,
                bgcolor: brand.blue,
                color: '#fff',
                px: 2.4,
                minHeight: 44,
                fontWeight: 700,
                fontSize: '0.92rem',
                textTransform: 'none',
                boxShadow: 'none',
                '&:hover': { bgcolor: brand.navy, boxShadow: 'none' },
              }}
            >
              {tRoot('hero.ctaPrimary')}
            </Button>
          </Box>

          <Box id="about" sx={{ justifySelf: { md: 'end' }, maxWidth: 320 }}>
            <Typography sx={{ m: 0, fontWeight: 600, fontSize: '0.95rem', color: brand.navy }}>
              {t('trustTitle')}
            </Typography>
            <Typography sx={{ m: 0, mt: 0.75, fontSize: '0.9rem', lineHeight: 1.7, color: MUTED }}>
              {t('trustBody')}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1.75 }}>
              {highlights.map((item) => (
                <Box
                  key={item}
                  sx={{
                    px: 1.15,
                    py: 0.45,
                    borderRadius: 999,
                    border: '1px solid rgba(27, 32, 85, 0.12)',
                    color: brand.navy,
                    fontSize: '0.78rem',
                    fontWeight: 500,
                  }}
                >
                  {item}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, minmax(0, 1fr))' },
            gap: { xs: 2.5, md: 3 },
            pb: { xs: 3.5, md: 5 },
          }}
        >
          {columns.map((column) => (
            <Box key={column.title}>
              <Typography sx={{ m: 0, mb: 1, fontWeight: 600, fontSize: '0.82rem', color: MUTED }}>
                {column.title}
              </Typography>
              {column.links.map((link) => (
                <FooterAnchor key={link.to + link.label} to={link.to}>
                  {link.label}
                </FooterAnchor>
              ))}
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.75,
              textDecoration: 'none',
              color: brand.navy,
            }}
          >
            <MarketingBrandMark size={28} alt="" />
            <Box component="span" sx={{ fontWeight: 700, fontSize: '1.05rem' }}>
              {tRoot('appName')}
            </Box>
          </Box>

          <Button
            type="button"
            onClick={() => void i18n.changeLanguage(isAr ? 'en' : 'ar')}
            sx={{
              borderRadius: 999,
              border: '1px solid rgba(27, 32, 85, 0.18)',
              color: brand.navy,
              px: 1.5,
              minHeight: 34,
              fontWeight: 500,
              fontSize: '0.8rem',
              textTransform: 'none',
              '&:hover': { bgcolor: 'rgba(27, 32, 85, 0.04)', borderColor: 'rgba(27, 32, 85, 0.32)' },
            }}
          >
            {isAr ? t('switchToEn') : t('switchToAr')}
          </Button>
        </Box>

        <Typography
          sx={{
            m: 0,
            mt: 2.5,
            textAlign: 'center',
            fontSize: '0.78rem',
            color: MUTED,
          }}
        >
          {t('copyright', { year: new Date().getFullYear() })}
        </Typography>
      </Box>
    </Box>
  )
}
