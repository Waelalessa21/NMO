import { Box, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Heading } from './Heading'
import { blue, ink, paperShadow } from './tokens'

const SPEED = 75 // px per second, like the reference
const SCROLL_PULL = 0.2 // extra px of travel per px scrolled

const projects = [
  { key: 'jsr', image: '/images/work/jsrsa.jpg', href: 'https://jsrsa.site' },
  { key: 'sayeer', image: '/images/work/sayeer.jpg', href: 'https://sayeer.sa' },
  { key: 'hudhud', image: '/images/work/hudhud.jpg', video: '/images/work/hudhud.mp4' },
  { key: 'nadhr', image: '/images/work/image.png' },
  { key: 'k9', image: '/images/work/k9.jpg', video: '/images/work/k9.mp4' },
]
const set = [...projects, ...projects, ...projects]

function Card({ name, open, image, video, href }: { name: string; open: string; image: string; video?: string; href?: string }) {
  return (
    <Box
      component={href ? 'a' : 'div'}
      href={href}
      target={href ? '_blank' : undefined}
      rel={href ? 'noopener noreferrer' : undefined}
      sx={{
        flexShrink: 0, width: 'min(80vw, 512px)', p: 0.75, borderRadius: '8px', bgcolor: 'rgba(246,246,246,0.75)', backdropFilter: 'blur(8px)', boxShadow: paperShadow,
        color: 'inherit', textDecoration: 'none', transition: 'transform .35s cubic-bezier(0.34,1.4,0.64,1), box-shadow .35s',
        '&:hover': { transform: 'translateY(-6px)' },
        '&:hover .open': { bgcolor: blue, color: '#fff', borderColor: blue },
        '&:hover .name': { color: ink },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1.25, height: 46 }}>
        <Typography className="name" sx={{ fontSize: '1.05rem', fontWeight: 500, color: '#8A8A8A', transition: 'color .2s' }}>{name}</Typography>
        {href && <Box className="open" sx={{ px: 1.25, py: 0.4, borderRadius: '6px', border: '1px solid #DADADA', color: '#9A9A9A', fontSize: '0.82rem', transition: 'all .2s' }}>{open}</Box>}
      </Box>
      <Box sx={{ borderRadius: '5px', overflow: 'hidden', aspectRatio: '16 / 11', bgcolor: '#fff', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.06)' }}>
        {video ? (
          <Box component="video" src={video} poster={image} autoPlay muted loop playsInline preload="metadata" aria-label={name} sx={{ display: 'block', width: 1, height: 1, objectFit: 'cover', objectPosition: 'top' }} />
        ) : (
          <Box component="img" src={image} alt={name} draggable={false} sx={{ display: 'block', width: 1, height: 1, objectFit: 'cover', objectPosition: 'top' }} />
        )}
      </Box>
    </Box>
  )
}

/** Endless row of project cards that keeps drifting, and drifts a little faster as you scroll. */
export function Projects() {
  const { t } = useTranslation('common', { keyPrefix: 'landing.projects' })
  const { t: tw } = useTranslation('common', { keyPrefix: 'ourWork' })
  const rtl = useTheme().direction === 'rtl'
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let last = performance.now()
    let travelled = 0
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (!reduce) travelled += ((now - last) / 1000) * SPEED
      last = now
      const loop = (el.children[set.length] as HTMLElement | undefined)?.offsetLeft ?? 0
      if (!loop) return
      const offset = (travelled + window.scrollY * SCROLL_PULL) % loop
      el.style.transform = `translate3d(${rtl ? offset - loop : -offset}px, 0, 0)`
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [rtl])

  return (
    <Box id="projects" component="section" aria-labelledby="projects-title" sx={{ position: 'relative', zIndex: 1, pt: { xs: 7, md: 10 }, pb: { xs: 8, md: 12 }, scrollMarginTop: 20 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 5 }, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', mb: { xs: 4, md: 6 } }}>
        <Heading id="projects-title" rotate={-6}>{t('title')}</Heading>
      </Box>
      <Box dir="ltr" sx={{ overflow: 'hidden', py: 4 }}>
        <Box ref={track} sx={{ display: 'flex', gap: '12px', width: 'max-content', willChange: 'transform' }}>
          {[0, 1].flatMap((copy) => set.map((p, i) => <Card key={`${copy}-${i}`} name={tw(`${p.key}.name`)} open={t('open')} image={p.image} video={'video' in p ? p.video : undefined} href={'href' in p ? p.href : undefined} />))}
        </Box>
      </Box>
    </Box>
  )
}
