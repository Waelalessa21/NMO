import { Box, Button, Stack, Typography } from '@mui/material'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link as RouterLink } from 'react-router-dom'
import { enterOrder, pageEnterSx, usePageEnter } from '@/components/marketing/pageEnter'
import { brand } from '@/theme/brand'

const ink = '#1c1630'
const codeBlue = brand.blue
const bracket = '#1b2055'
const letterColors = ['#00B35A', '#FF6A00', '#3DA5FF']

function Pointer() {
  return (
    <Box
      component="svg"
      viewBox="0 0 16 18"
      aria-hidden
      sx={{ width: 14, height: 16, display: 'block', flexShrink: 0 }}
    >
      <path
        d="M1.5 1.2l12 7.2-5.2.7 2.7 5.6-2.3 1.1-2.7-5.6L1.5 13.2V1.2z"
        fill="currentColor"
      />
    </Box>
  )
}

function DesignWord({ word, label }: { word: string; label: string }) {
  const frameRef = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = frameRef.current
    if (!el) return
    let frame = 0
    const measure = () => {
      const rect = el.getBoundingClientRect()
      const next = { w: Math.round(rect.width), h: Math.round(rect.height) }
      setSize((prev) => (prev.w === next.w && prev.h === next.h ? prev : next))
      frame = requestAnimationFrame(measure)
    }
    frame = requestAnimationFrame(measure)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <Box
      component="span"
      sx={{
        position: 'relative',
        display: 'inline-block',
        verticalAlign: 'middle',
        color: '#4d7cff',
        lineHeight: 1.2,
        // Room only on the left, so the box can grow that way without shifting the line.
        mx: { xs: 0.25, md: 0.35 },
        paddingInlineStart: { xs: '6px', md: '8px' },
        paddingInlineEnd: { xs: '14px', md: '16px' },
        py: { xs: '16px', md: '18px' },
      }}
    >
      <Box
        component="span"
        ref={frameRef}
        aria-hidden
        sx={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          insetInlineStart: 0,
          '@keyframes designResize': {
            '0%, 100%': { insetInlineEnd: '12px' },
            '50%': { insetInlineEnd: '0px' },
          },
          animation: 'designResize 2.6s ease-in-out 1.2s infinite',
          '@media (prefers-reduced-motion: reduce)': {
            animation: 'none',
            insetInlineEnd: '4px',
          },
        }}
      >
        {(
          [
            { key: 'top', sx: { top: 0, height: 2, insetInlineStart: 0, insetInlineEnd: 0 }, origin: '100% 50%', axis: 'X', delay: '0s' },
            { key: 'end', sx: { insetInlineEnd: 0, width: 2, top: 0, bottom: 0 }, origin: '50% 0%', axis: 'Y', delay: '0.28s' },
            { key: 'bottom', sx: { bottom: 0, height: 2, insetInlineStart: 0, insetInlineEnd: 0 }, origin: '0% 50%', axis: 'X', delay: '0.56s' },
            { key: 'start', sx: { insetInlineStart: 0, width: 2, top: 0, bottom: 0 }, origin: '50% 100%', axis: 'Y', delay: '0.84s' },
          ] as const
        ).map((edge) => (
          <Box
            key={edge.key}
            sx={{
              position: 'absolute',
              bgcolor: '#4d7cff',
              ...edge.sx,
              transformOrigin: edge.origin,
              transform: edge.axis === 'X' ? 'scaleX(0)' : 'scaleY(0)',
              '@keyframes drawEdgeX': { to: { transform: 'scaleX(1)' } },
              '@keyframes drawEdgeY': { to: { transform: 'scaleY(1)' } },
              animation: `drawEdge${edge.axis} 0.32s ease ${edge.delay} forwards`,
              '@media (prefers-reduced-motion: reduce)': { animation: 'none', transform: 'none' },
            }}
          />
        ))}
        {(['top-start', 'top-end', 'bottom-start', 'bottom-end'] as const).map((corner) => (
          <Box
            key={corner}
            sx={{
              position: 'absolute',
              width: 8,
              height: 8,
              bgcolor: '#4d7cff',
              opacity: 0,
              '@keyframes drawSquareFade': { to: { opacity: 1 } },
              animation: 'drawSquareFade 0.25s ease 1.15s forwards',
              '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
              ...(corner.startsWith('top') ? { top: -3 } : { bottom: -3 }),
              ...(corner.endsWith('start') ? { insetInlineStart: -3 } : { insetInlineEnd: -3 }),
            }}
          />
        ))}
        <Box
          sx={{
            position: 'absolute',
            top: -20,
            insetInlineStart: 0,
            px: 0.7,
            py: 0.15,
            borderRadius: '4px',
            bgcolor: '#4d7cff',
            color: '#fff',
            fontSize: '0.68rem',
            opacity: 0,
            '@keyframes drawSquareFade': { to: { opacity: 1 } },
            animation: 'drawSquareFade 0.25s ease 1.15s forwards',
            '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
            fontWeight: 700,
            lineHeight: 1.4,
            whiteSpace: 'nowrap',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {size.w > 0 ? `${label} ${size.w} × ${size.h}` : label}
        </Box>
        <Box
          sx={{
            position: 'absolute',
            bottom: -6,
            insetInlineEnd: -4,
            color: ink,
            lineHeight: 0,
            opacity: 0,
            '@keyframes drawSquareFade': { to: { opacity: 1 } },
            animation: 'drawSquareFade 0.25s ease 1.15s forwards',
            '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
          }}
        >
          <Pointer />
        </Box>
      </Box>
      {word}
    </Box>
  )
}

function TypedCode({ word }: { word: string }) {
  const { ready } = usePageEnter()
  const [count, setCount] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setCount(word.length)
      return
    }
    if (!ready) return
    setCount(0)
    let step = 0
    const start = window.setTimeout(() => {
      const tick = window.setInterval(() => {
        step += 1
        setCount(step)
        if (step >= word.length) window.clearInterval(tick)
      }, 160)
      cleanup = () => window.clearInterval(tick)
    }, 700)
    let cleanup = () => {}
    return () => {
      window.clearTimeout(start)
      cleanup()
    }
  }, [ready, word])

  return (
    <Box
      component="span"
      dir="ltr"
      style={{ direction: 'ltr', unicodeBidi: 'isolate', display: 'inline-grid' }}
      sx={{
        position: 'relative',
        mx: { xs: 0.25, md: 0.4 },
        fontWeight: 800,
        verticalAlign: 'middle',
      }}
    >
      <Box component="span" sx={{ gridArea: '1 / 1', visibility: 'hidden', whiteSpace: 'nowrap' }}>
        <Box component="span">{'<'}</Box>
        <Box component="span" dir="rtl">
          {word}
        </Box>
        <Box component="span">{'/>'}</Box>
      </Box>
      <Box component="span" sx={{ gridArea: '1 / 1', whiteSpace: 'nowrap' }}>
        <Box component="span" sx={{ color: bracket }}>
          {'<'}
        </Box>
        <Box component="span" dir="rtl" sx={{ color: codeBlue, unicodeBidi: 'isolate' }}>
          {word.slice(0, count)}
          <Box
            component="span"
            aria-hidden
            sx={{
              display: 'inline-block',
              width: '2px',
              height: '0.78em',
              mx: '2px',
              bgcolor: codeBlue,
              verticalAlign: '-0.05em',
              '@keyframes caretBlink': {
                '0%, 45%': { opacity: 1 },
                '50%, 100%': { opacity: 0 },
              },
              animation: count < word.length ? 'caretBlink 0.9s step-end infinite' : 'none',
              opacity: count < word.length ? 1 : 0,
            }}
          />
        </Box>
        <Box component="span" sx={{ color: bracket }}>
          {'/>'}
        </Box>
      </Box>
    </Box>
  )
}

export function MarketingHero() {
  const { t } = useTranslation('common', { keyPrefix: 'hero' })
  const { ready } = usePageEnter()
  const lead = t('lead').trim()
  const brandLetters = Array.from(t('brandWord'))

  return (
    <Box
      component="section"
      id="hero"
      aria-labelledby="hero-title"
      sx={{
        width: '100%',
        maxWidth: 1180,
        mx: 'auto',
        px: { xs: 2, sm: 3, md: 4 },
        pt: { xs: 4, sm: 6, md: 8 },
        pb: { xs: 6, sm: 8, md: 10 },
        textAlign: 'center',
      }}
    >
      <Typography
        id="hero-title"
        component="h1"
        sx={{
          m: 0,
          mx: 'auto',
          fontWeight: 800,
          fontSize: { xs: '2.15rem', sm: '3.15rem', md: '4.15rem', lg: '4.75rem' },
          lineHeight: 1.35,
          letterSpacing: '0',
          color: ink,
          overflow: 'visible',
          ...pageEnterSx(ready, enterOrder.heroTitle, { y: 22 }),
        }}
      >
        {lead ? (
          <Box component="span" sx={{ display: 'inline-block', mx: { xs: 0.4, md: 0.7 } }}>
            {lead}
          </Box>
        ) : null}

        <DesignWord word={t('designWord')} label={t('badgeDesign')} /><TypedCode word={t('codeWord')} />

        <Box component="span" sx={{ display: 'block', mt: { xs: 1.25, md: 1.75 } }}>
          <Box component="span" sx={{ display: 'inline-block', mx: { xs: 0.55, md: 0.85 } }}>
            {t('andWord')}
          </Box>

          <Box
            component="span"
            sx={{
              position: 'relative',
              display: 'inline-block',
              mx: { xs: 0.6, md: 0.9 },
              '&:hover .brand-letter, &:hover .brand-dot': { opacity: 1 },
            }}
          >
            {brandLetters.map((letter, index) => (
              <Box
                key={`${letter}-${index}`}
                className="brand-letter"
                component="span"
                sx={{
                  color: letterColors[index % letterColors.length],
                  opacity: 0.5,
                  transition: 'opacity 0.25s ease',
                  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                }}
              >
                {letter}
              </Box>
            ))}
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: { xs: -10, md: -14 },
                mx: 'auto',
                width: 'fit-content',
                display: 'flex',
                gap: 0.55,
              }}
            >
              {letterColors.map((color, index) => (
                <Box
                  key={`${color}-${index}`}
                  className="brand-dot"
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    bgcolor: color,
                    opacity: 0.5,
                    transition: 'opacity 0.25s ease',
                    '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
                  }}
                />
              ))}
            </Box>
          </Box>

          <Box component="span" sx={{ display: 'inline-block', mx: { xs: 0.55, md: 0.85 } }}>
            {t('rest')}
          </Box>
        </Box>
      </Typography>

      <Typography
        component="p"
        sx={{
          m: 0,
          mx: 'auto',
          mt: { xs: 3.5, md: 5 },
          maxWidth: '34rem',
          fontWeight: 500,
          fontSize: { xs: '0.95rem', sm: '1.05rem' },
          lineHeight: 1.7,
          color: ink,
          ...pageEnterSx(ready, enterOrder.heroDesc, { y: 14 }),
        }}
      >
        {t('tagline')}
      </Typography>

      <Stack
        sx={{
          flexDirection: 'row',
          flexWrap: 'nowrap',
          gap: { xs: 1, sm: 1.5 },
          mt: { xs: 3, md: 4 },
          width: '100%',
          maxWidth: 420,
          mx: 'auto',
          justifyContent: 'center',
          alignItems: 'stretch',
        }}
      >
        <Button
          component={RouterLink}
          to="/register"
          sx={{
            borderRadius: 999,
            bgcolor: brand.blue,
            color: '#fff',
            flex: '1 1 0',
            width: 'auto',
            minWidth: 0,
            px: 1.25,
            py: 0.55,
            minHeight: 52,
            gap: 1.25,
            justifyContent: 'center',
            fontSize: '0.95rem',
            fontWeight: 600,
            textTransform: 'none',
            boxShadow: 'none',
            ...pageEnterSx(ready, enterOrder.heroCtaPrimary, { y: 12 }),
            transition: `${pageEnterSx(ready, enterOrder.heroCtaPrimary, { y: 12 }).transition}, background-color 0.35s ease, color 0.35s ease`,
            '&:hover': {
              bgcolor: brand.navy,
              boxShadow: 'none',
            },
          }}
        >
          {t('ctaPrimary')}
        </Button>
        <Button
          component="a"
          href="/#contact"
          sx={{
            borderRadius: 999,
            bgcolor: '#ffffff',
            color: brand.navy,
            border: '1.5px solid rgba(27, 32, 85, 0.16)',
            flex: '1 1 0',
            width: 'auto',
            minWidth: 0,
            px: 1.25,
            py: 0.55,
            minHeight: 52,
            gap: 1.25,
            justifyContent: 'center',
            fontSize: '0.95rem',
            fontWeight: 600,
            textTransform: 'none',
            boxShadow: 'none',
            ...pageEnterSx(ready, enterOrder.heroCtaSecondary, { y: 12 }),
            transition: `${pageEnterSx(ready, enterOrder.heroCtaSecondary, { y: 12 }).transition}, background-color 0.35s ease, color 0.35s ease, border-color 0.35s ease`,
            '&:hover': {
              bgcolor: '#111111',
              color: '#ffffff',
              borderColor: '#111111',
              boxShadow: 'none',
            },
          }}
        >
          {t('ctaSecondary')}
        </Button>
      </Stack>
    </Box>
  )
}
