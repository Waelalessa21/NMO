import { Box, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Heading } from './Heading'
import { Reveal } from './Reveal'
import { blue, ink, muted, paperShadow } from './tokens'

const ROW = 40
const toDigits = (n: number, rtl: boolean) => String(n).padStart(2, '0').replace(/\d/g, (d) => (rtl ? '٠١٢٣٤٥٦٧٨٩'[Number(d)] : d))
/** Services as a macOS-style menu: hover or tap an entry to read what it covers. */
export function Services() {
  const { t } = useTranslation('common', { keyPrefix: 'landing.services' })
  const rtl = useTheme().direction === 'rtl'
  const items = t('items', { returnObjects: true }) as { title: string; text: string }[]
  const [active, setActive] = useState<number | null>(null)

  return (
    <Box id="services" component="section" aria-labelledby="services-title" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.5, md: 5 }, py: { xs: 7, md: 12 }, scrollMarginTop: 20 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Heading id="services-title">{t('title')}</Heading>
        <Box sx={{ mt: { xs: 5, md: 8 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 8, md: 4 }, alignItems: 'start' }}>
          <Reveal delay={100}>
            <Box sx={{ position: 'relative', width: { xs: '100%', md: 340 } }}>
              <Box aria-hidden component="svg" viewBox="0 0 70 70" sx={{ position: 'absolute', top: -34, insetInlineStart: -34, width: 70, height: 70, fill: 'none', stroke: '#FDB022', strokeWidth: 3.5, strokeLinecap: 'round' }}>
                <path d="M10 38l12 5M18 14l10 10M42 6l-2 14" />
              </Box>
              <Box role="menu" onMouseLeave={() => setActive(null)} sx={{ position: 'relative', p: 0.75, borderRadius: '10px', bgcolor: '#F8F8F8', boxShadow: '0 12px 32px rgba(0,0,0,0.22), 0 0 0 0.5px rgba(0,0,0,0.18)' }}>
                {items.map((item, i) => {
                  const on = active === i
                  return (
                    <Box key={item.title}>
                      <Box
                        role="menuitem"
                        tabIndex={0}
                        aria-expanded={on}
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        onClick={() => setActive(on ? null : i)}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActive(on ? null : i) } }}
                        sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 1.25, height: ROW, borderRadius: '6px', cursor: 'default', outline: 'none', bgcolor: on ? blue : 'transparent', color: on ? '#fff' : ink, transition: 'background-color .1s' }}
                      >
                        <Typography component="span" sx={{ minWidth: '1.8em', color: on ? 'rgba(255,255,255,0.7)' : '#B5B5B5', fontSize: '1rem' }}>{toDigits(i + 1, rtl)}</Typography>
                        <Typography component="span" sx={{ flex: 1, fontSize: '1.1rem', fontWeight: 500 }}>{item.title}</Typography>
                        <Box aria-hidden component="svg" viewBox="0 0 24 24" sx={{ width: 15, height: 15, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', opacity: 0.7, transform: rtl ? 'none' : 'scaleX(-1)' }}>
                          <path d="M15 5l-7 7 7 7" />
                        </Box>
                      </Box>
                      <Box sx={{ display: { xs: 'block', md: 'none' }, overflow: 'hidden', maxHeight: on ? 140 : 0, transition: 'max-height .3s ease' }}>
                        <Typography sx={{ m: 0, px: 1.25, py: 1, fontSize: '0.95rem', lineHeight: 1.8, color: muted }}>{item.text}</Typography>
                      </Box>
                    </Box>
                  )
                })}

                {/* Desktop tooltip beside the menu, level with the hovered row. */}
                <Box
                  aria-hidden
                  sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', top: 6, insetInlineStart: 'calc(100% + 14px)', width: 250, p: 2, borderRadius: '10px', bgcolor: '#FBFBFB', boxShadow: '0 12px 32px rgba(0,0,0,0.2), 0 0 0 0.5px rgba(0,0,0,0.15)', fontSize: '1rem', lineHeight: 1.8, color: ink, pointerEvents: 'none', transition: 'opacity .2s, transform .25s cubic-bezier(0.34,1.4,0.64,1)', opacity: active === null ? 0 : 1, zIndex: 2 }}
                  style={{ transform: `translateY(${(active ?? 0) * ROW}px)` }}
                >
                  {active !== null && items[active].text}
                </Box>
              </Box>
            </Box>
          </Reveal>

          <Reveal delay={220} y={50} rotate={6}>
            <Box sx={{ display: 'flex', justifyContent: { md: 'flex-end' }, pt: { md: 6 }, paddingInlineEnd: { md: 6 }, opacity: { md: active === null ? 1 : 0 }, transition: 'opacity .2s ease', pointerEvents: { md: active === null ? 'auto' : 'none' } }}>
              <Box sx={{ width: { xs: '100%', sm: 300 }, transform: 'rotate(-4deg)' }}>
                <Box sx={{ borderRadius: '4px', overflow: 'hidden', bgcolor: '#fff', boxShadow: paperShadow }}>
                  <Box sx={{ height: 30, bgcolor: '#FFC800' }} />
                  <Typography sx={{ m: 0, p: 2.5, fontSize: '1.1rem', lineHeight: 1.8, color: '#6F6F6F' }}>{t('note')}</Typography>
                </Box>
                <Box aria-hidden component="svg" viewBox="0 0 200 30" sx={{ display: 'block', mt: 1.5, width: '85%', mx: 'auto', fill: 'none', stroke: '#555', strokeWidth: 3, strokeLinecap: 'round' }}>
                  <path d="M4 8C60 4 120 6 190 8M30 22C90 14 150 20 176 16" />
                </Box>
              </Box>
            </Box>
          </Reveal>
        </Box>
      </Box>
    </Box>
  )
}
