import { Box, Collapse, Typography } from '@mui/material'
import { useId, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { pageEnterSx } from '@/components/marketing/pageEnter'
import { useSectionReveal } from '@/components/marketing/useSectionReveal'
import { brand } from '@/theme/brand'

const GROUPS = ['about', 'pricing', 'setup'] as const

function Toggle({ open, onClick, id, panelId, children, nested }: { open: boolean; onClick: () => void; id: string; panelId: string; children: string; nested?: boolean }) {
  return (
    <Box
      component="button"
      type="button"
      id={id}
      aria-expanded={open}
      aria-controls={panelId}
      onClick={onClick}
      sx={{
        all: 'unset',
        boxSizing: 'border-box',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 1.5,
        cursor: 'pointer',
        px: nested ? 1.75 : 2.25,
        py: nested ? 1.25 : 1.75,
        borderRadius: nested ? '14px' : '18px',
        fontFamily: 'inherit',
        fontWeight: nested ? 600 : 800,
        fontSize: nested ? '0.95rem' : '1.05rem',
        color: brand.navy,
        '&:focus-visible': { boxShadow: `inset 0 0 0 2px ${brand.blue}` },
      }}
    >
      <span>{children}</span>
      <Box
        component="svg"
        viewBox="0 0 16 16"
        aria-hidden
        sx={{ width: 16, height: 16, flexShrink: 0, color: brand.blue, transition: 'transform 220ms ease', transform: open ? 'rotate(45deg)' : 'none', '@media (prefers-reduced-motion: reduce)': { transition: 'none' } }}
      >
        <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </Box>
    </Box>
  )
}

export function MarketingFaq() {
  const { t } = useTranslation('common', { keyPrefix: 'faq' })
  const { sectionRef, inView } = useSectionReveal()
  const uid = useId()
  const [group, setGroup] = useState<string | null>('about')
  const [question, setQuestion] = useState<string | null>(null)

  return (
    <Box
      ref={sectionRef}
      component="section"
      id="faq"
      aria-labelledby="faq-title"
      sx={{ width: '100%', maxWidth: 1080, mx: 'auto', px: { xs: 1.25, sm: 2.5 }, pt: { xs: 2, sm: 3 }, pb: { xs: 6, sm: 8, md: 9 } }}
    >
      <Box sx={{ borderRadius: '28px', px: { xs: 1.5, sm: 4, md: 8 }, py: { xs: 3.5, md: 6 } }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 2.5, sm: 3.5 }, ...pageEnterSx(inView, 0, { y: 18 }) }}>
          <Typography id="faq-title" component="h2" sx={{ m: 0, fontWeight: 800, fontSize: { xs: '1.65rem', sm: '2rem', md: '2.35rem' }, lineHeight: 1.3, letterSpacing: '-0.02em', color: brand.navy }}>
            <Trans i18nKey="faq.title" ns="common" components={{ accent: <Box component="span" sx={{ color: brand.blue }} /> }} />
          </Typography>
          <Typography component="p" sx={{ m: 0, mt: 1.25, mx: 'auto', maxWidth: '28rem', fontSize: { xs: '0.9375rem', sm: '1.0625rem' }, lineHeight: 1.7, color: 'rgba(27, 32, 85, 0.64)' }}>
            {t('subtitle')}
          </Typography>
        </Box>

        <Box sx={{ display: 'grid', gap: 1.25, maxWidth: 720, mx: 'auto', ...pageEnterSx(inView, 1, { y: 20 }) }}>
          {GROUPS.map((g) => {
            const open = group === g
            const gid = `${uid}-g-${g}`
            const items = t(`groups.${g}.q`, { returnObjects: true }) as string[][]
            return (
              <Box key={g} sx={{ borderRadius: '18px', bgcolor: '#fff', border: '1px solid rgba(27, 32, 85, 0.06)', transition: 'background-color 220ms ease', boxShadow: open ? '0 10px 24px rgba(27, 32, 85, 0.07)' : 'none' }}>
                <Toggle id={gid} panelId={`${gid}-p`} open={open} onClick={() => { setGroup(open ? null : g); setQuestion(null) }}>
                  {t(`groups.${g}.name`)}
                </Toggle>
                <Collapse in={open} unmountOnExit>
                  <Box id={`${gid}-p`} role="region" aria-labelledby={gid} sx={{ px: 1, pb: 1, display: 'grid', gap: 0.5 }}>
                    {items.map(([q, a], i) => {
                      const qk = `${g}-${i}`
                      const qopen = question === qk
                      return (
                        <Box key={qk} sx={{ borderRadius: '14px', bgcolor: qopen ? 'rgba(27, 32, 85, 0.04)' : 'transparent', '&:hover': { bgcolor: 'rgba(27, 32, 85, 0.04)' } }}>
                          <Toggle nested id={`${uid}-${qk}`} panelId={`${uid}-${qk}-p`} open={qopen} onClick={() => setQuestion(qopen ? null : qk)}>
                            {q}
                          </Toggle>
                          <Collapse in={qopen} unmountOnExit>
                            <Typography id={`${uid}-${qk}-p`} role="region" aria-labelledby={`${uid}-${qk}`} sx={{ m: 0, px: 1.75, pb: 1.5, fontSize: '0.92rem', lineHeight: 1.75, color: 'rgba(27, 32, 85, 0.7)' }}>
                              {a}
                            </Typography>
                          </Collapse>
                        </Box>
                      )
                    })}
                  </Box>
                </Collapse>
              </Box>
            )
          })}
        </Box>
      </Box>
    </Box>
  )
}
