import { Box, Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Heading } from './Heading'
import { Reveal } from './Reveal'
import { blue, ink, marker, muted, paperShadow, whatsapp } from './tokens'

export function Closing() {
  const { t } = useTranslation('common', { keyPrefix: 'landing.closing' })
  const links = t('links', { returnObjects: true }) as { label: string; href: string }[]
  return (
    <Box id="contact" component="section" aria-labelledby="closing-title" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', px: 2.5, pt: { xs: 8, md: 14 }, pb: 4, scrollMarginTop: 20 }}>
      <Box sx={{ position: 'relative', maxWidth: 760, mx: 'auto' }}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Heading id="closing-title" rotate={-2}>{t('title')}</Heading>
        </Box>
        <Reveal delay={150}>
          <Box
            component="a"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ display: 'inline-block', mt: 4, px: 2.5, py: 1.1, borderRadius: '8px', bgcolor: '#F8F8F8', boxShadow: paperShadow, color: ink, fontSize: { xs: '1.5rem', md: '1.9rem' }, fontWeight: 500, textDecoration: 'none', transition: 'transform .3s cubic-bezier(0.34,1.56,0.64,1)', '&:hover': { transform: 'translateY(-3px) rotate(-1.5deg)' }, '&:active': { transform: 'scale(.97)' } }}
          >
            {t('cta')}
          </Box>
        </Reveal>
        <Box aria-hidden component="svg" viewBox="0 0 90 130" sx={{ position: 'absolute', top: { xs: -40, md: -30 }, insetInlineEnd: { xs: -10, md: -90 }, width: { xs: 70, md: 100 }, fill: 'none', stroke: blue, strokeWidth: 4, strokeLinecap: 'round', strokeLinejoin: 'round', transform: 'scaleX(-1)' }}>
          <path d="M40 2C20 30 40 50 62 38C80 26 60 6 46 30C32 54 48 90 60 100M60 100l-30-4M60 100l-6-26" />
        </Box>
      </Box>

      <Reveal delay={100}>
        <Box aria-hidden component="svg" viewBox="0 0 900 40" preserveAspectRatio="none" sx={{ display: 'block', mx: 'auto', mt: { xs: 12, md: 20 }, width: 'min(900px, 90%)', height: 36, fill: 'none', stroke: ink, strokeWidth: 3.5, strokeLinecap: 'round' }}>
          <path d="M4 14C260 22 560 30 780 24C860 22 898 16 880 8C860 2 820 8 760 10" />
        </Box>
      </Reveal>
      <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: { xs: 1, md: 5 }, columnGap: { md: 5 } }}>
        {links.map((l) => (
          <Box key={l.href} component="a" href={l.href} sx={{ fontFamily: marker, fontWeight: 800, fontSize: { xs: '2.6rem', md: '3.2rem' }, lineHeight: 1.3, color: ink, textDecoration: 'none', flexBasis: { xs: '100%', md: 'auto' }, transition: 'color .15s, transform .3s cubic-bezier(0.34,1.56,0.64,1)', '&:hover': { color: blue, transform: 'rotate(-3deg) scale(1.05)' } }}>
            {l.label}
          </Box>
        ))}
      </Box>
      <Typography sx={{ mt: 4, fontSize: '0.9rem', color: muted, lineHeight: 1.8 }}>
        {t('tag')}
        <br />
        {t('copy')}
      </Typography>
    </Box>
  )
}
