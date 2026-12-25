import { Box } from '@mui/material'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Heading } from './Heading'
import { Reveal } from './Reveal'
import { blue, blueSoft } from './tokens'

function Circle({ open }: { open: boolean }) {
  return (
    <Box aria-hidden component="svg" viewBox="0 0 24 24" sx={{ width: 22, height: 22, flexShrink: 0, fill: 'none', stroke: open ? blue : '#8A8A8A', strokeWidth: 1.8, strokeLinecap: 'round', transition: 'transform .35s cubic-bezier(0.34,1.4,0.64,1), stroke .2s', transform: open ? 'rotate(180deg)' : 'none' }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
      <path d="M12 8v8" style={{ transformOrigin: '12px 12px', transform: open ? 'scaleY(0)' : 'scaleY(1)', transition: 'transform .3s ease' }} />
    </Box>
  )
}

const scribble = (color: string) => ({ fill: 'none', stroke: color, strokeWidth: 9, strokeLinecap: 'round', strokeLinejoin: 'round' }) as const

/** Questions as a chat: tap a grey bubble and the blue reply pops out under it. */
export function Faq() {
  const { t } = useTranslation('common', { keyPrefix: 'landing.faq' })
  const items = t('items', { returnObjects: true }) as { q: string; a: string }[]
  const [open, setOpen] = useState<Set<number>>(new Set([0]))
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n })

  return (
    <Box id="faq" component="section" aria-labelledby="faq-title" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.5, md: 5 }, py: { xs: 7, md: 12 }, scrollMarginTop: 20 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', position: 'relative' }}>
        <Heading id="faq-title">{t('title')}</Heading>
        <Box aria-hidden component="svg" viewBox="0 0 40 60" sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', top: 70, insetInlineEnd: '18%', width: 40, ...scribble(blue) }}>
          <path d="M8 18C8 4 32 4 32 18C32 30 20 30 20 42M20 54v1" />
        </Box>
        <Box aria-hidden component="svg" viewBox="0 0 40 60" sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', top: 130, insetInlineEnd: '42%', width: 28, ...scribble('#9A9A9A') }}>
          <path d="M8 18C8 4 32 4 32 18C32 30 20 30 20 42M20 54v1" />
        </Box>

        <Box sx={{ mt: { xs: 4, md: 7 }, display: 'grid', gap: 1.25, justifyItems: 'start', maxWidth: 620 }}>
          {items.map((it, i) => {
            const on = open.has(i)
            return (
              <Reveal key={it.q} delay={i * 70} y={20}>
                <Box>
                  <Box
                    component="button"
                    type="button"
                    aria-expanded={on}
                    onClick={() => toggle(i)}
                    sx={{ all: 'unset', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 1.25, '&:focus-visible .pill': { outline: `2px solid ${blue}`, outlineOffset: 2 } }}
                  >
                    <Box className="pill" sx={{ px: 3, py: 1.4, borderRadius: '24px', bgcolor: on ? blueSoft : '#EBEBEB', color: on ? blue : '#8A8A8A', fontSize: '1.05rem', transition: 'background-color .25s, color .25s' }}>{it.q}</Box>
                    <Circle open={on} />
                  </Box>
                  <Box sx={{ display: 'grid', gridTemplateRows: on ? '1fr' : '0fr', transition: 'grid-template-rows .45s cubic-bezier(0.34,1.2,0.64,1)' }}>
                    <Box sx={{ overflow: 'hidden', minHeight: 0 }}>
                      <Box sx={{ mt: 1.25, mb: 0.5, marginInlineStart: { xs: 5, md: 12 }, display: 'inline-block', maxWidth: 360, px: 3, py: 1.5, borderRadius: '22px', bgcolor: blue, color: '#fff', fontSize: '1.05rem', lineHeight: 1.6, transformOrigin: '0 0', transform: on ? 'none' : 'scale(0.6)', opacity: on ? 1 : 0, transition: 'transform .45s cubic-bezier(0.34,1.56,0.64,1), opacity .3s' }}>
                        {it.a}
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Reveal>
            )
          })}
        </Box>
      </Box>
    </Box>
  )
}
