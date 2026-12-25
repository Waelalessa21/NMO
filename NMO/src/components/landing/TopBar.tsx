import { Box, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { blue, ink, marker, muted, paperShadow, whatsapp } from './tokens'

const openWhatsApp = () => { window.open(whatsapp, '_blank', 'noopener,noreferrer') }

const go = (href: string) => {
  const el = href === '#top' ? document.documentElement : document.querySelector(href)
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
const isContact = (href: string) => href === '#contact'

/** Fixed "menu" word that opens a full-screen list of links. */
export function MenuButton() {
  const { t } = useTranslation('common', { keyPrefix: 'landing' })
  const [open, setOpen] = useState(false)
  const links = t('nav', { returnObjects: true }) as { label: string; href: string }[]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <Box
        role="dialog"
        aria-modal="true"
        aria-hidden={!open}
        sx={{
          position: 'fixed', inset: 0, zIndex: 60, bgcolor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(6px)',
          display: 'flex', flexDirection: 'column', justifyContent: 'center', px: { xs: 3, md: 6 },
          opacity: open ? 1 : 0, visibility: open ? 'visible' : 'hidden', transition: 'opacity .3s ease, visibility .3s',
        }}
      >
        <Box component="nav" sx={{ display: 'grid', gap: { xs: 0.5, md: 1 }, justifyItems: 'start' }}>
          {links.map((l, i) => (
            <Box
              key={l.href}
              component="a"
              href={isContact(l.href) ? whatsapp : l.href}
              target={isContact(l.href) ? '_blank' : undefined}
              rel={isContact(l.href) ? 'noopener noreferrer' : undefined}
              tabIndex={open ? 0 : -1}
              onClick={(e: React.MouseEvent) => {
                if (isContact(l.href)) { setOpen(false); return }
                e.preventDefault(); setOpen(false); setTimeout(() => go(l.href), 250)
              }}
              sx={{
                fontFamily: marker, fontWeight: 800, fontSize: { xs: '2.8rem', md: '4.4rem' }, lineHeight: 1.25, color: ink, textDecoration: 'none',
                transform: open ? 'none' : 'translateY(24px)', opacity: open ? 1 : 0,
                transition: `transform .5s cubic-bezier(0.34,1.4,0.64,1) ${open ? 80 + i * 60 : 0}ms, opacity .4s ease ${open ? 80 + i * 60 : 0}ms, color .15s`,
                '&:hover, &:focus-visible': { color: blue, outline: 'none' },
              }}
            >
              {l.label}
            </Box>
          ))}
        </Box>
        <Typography sx={{ position: 'absolute', bottom: 28, insetInlineStart: { xs: 24, md: 48 }, fontFamily: marker, fontWeight: 800, color: muted, fontSize: '1rem' }}>{t('tag')}</Typography>
      </Box>

      <Box
        component="button"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        sx={{
          all: 'unset', cursor: 'pointer', position: 'fixed', zIndex: 70, top: 20, insetInlineStart: { xs: 20, md: 24 }, px: 1.5, py: 0.5,
          fontFamily: marker, fontWeight: 800, fontSize: '1.2rem', color: ink, '&:focus-visible': { outline: `2px solid ${ink}`, outlineOffset: 4, borderRadius: 2 },
        }}
      >
        {open ? t('close') : t('menu')}
        {/* hand-drawn ring while the menu is open */}
        <Box aria-hidden component="svg" viewBox="0 0 100 40" sx={{ position: 'absolute', inset: -4, width: 'calc(100% + 8px)', height: 'calc(100% + 8px)', fill: 'none', stroke: ink, strokeWidth: 2, strokeLinecap: 'round', strokeDasharray: 300, strokeDashoffset: open ? 0 : 300, transition: 'stroke-dashoffset .6s ease', preserveAspectRatio: 'none' }}>
          <path d="M8 22C6 8 40 2 62 4C92 6 98 18 90 28C80 40 30 40 12 32C2 28 4 18 20 12" />
        </Box>
      </Box>
    </>
  )
}

type Note = { title: string; text: string; image?: string }

/** Fixed notification stack, top corner. Hover to fan it out; project notes jump to projects, the idea note opens WhatsApp. */
export function Notifications() {
  const { t } = useTranslation('common', { keyPrefix: 'landing.notes' })
  const items = t('items', { returnObjects: true }) as Note[]
  const images = ['/images/work/jsrsa.jpg', '/images/work/sayeer.jpg', '/images/nmo.png']
  const [hover, setHover] = useState(false)
  const GAP = 92
  return (
    <Box
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      sx={{ display: { xs: 'none', md: 'block' }, position: 'fixed', zIndex: 50, top: 18, insetInlineEnd: 20, width: 330, height: hover ? 86 + GAP * 2 : 86 + 24, transition: 'height .4s cubic-bezier(0.34,1.4,0.64,1)' }}
    >
      <Box aria-label={String(items.length)} sx={{ position: 'absolute', zIndex: 5, top: -7, insetInlineEnd: -7, minWidth: 22, height: 22, px: 0.5, borderRadius: 999, bgcolor: '#FF1F1F', color: '#fff', fontSize: 13, fontWeight: 700, display: 'grid', placeItems: 'center', boxShadow: '0 2px 6px rgba(255,0,0,0.4)' }}>
        {items.length}
      </Box>
      {items.map((n, i) => {
        const y = hover ? i * GAP : i * 9
        const s = hover ? 1 : 1 - i * 0.05
        const idea = i === items.length - 1
        const activate = () => { if (idea) openWhatsApp(); else go('#projects') }
        return (
          <Box
            key={n.title}
            role="button"
            tabIndex={0}
            onClick={activate}
            onKeyDown={(e) => { if (e.key === 'Enter') activate() }}
            sx={{
              position: 'absolute', top: 0, insetInline: 0, height: 86, p: 1.5, display: 'flex', gap: 1.5, borderRadius: '18px', cursor: 'pointer',
              bgcolor: 'rgba(244,244,244,0.94)', backdropFilter: 'blur(10px)', boxShadow: paperShadow, border: '1px solid rgba(255,255,255,0.8)',
              transformOrigin: '50% 0', outline: 'none', '&:focus-visible': { boxShadow: `0 0 0 2px ${blue}` },
              transition: 'transform .45s cubic-bezier(0.34,1.4,0.64,1), opacity .3s ease',
            }}
            style={{ transform: `translateY(${y}px) scale(${s})`, zIndex: items.length - i, opacity: hover || i < 2 ? 1 : 0.0 }}
          >
            <Box sx={{ width: 40, height: 40, flexShrink: 0, borderRadius: '8px', overflow: 'hidden', bgcolor: '#fff', border: '1px solid rgba(0,0,0,0.08)' }}>
              <Box component="img" src={images[i]} alt="" sx={{ width: 1, height: 1, objectFit: 'cover', objectPosition: 'top' }} />
            </Box>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1 }}>
                <Typography noWrap sx={{ fontSize: '0.95rem', fontWeight: 600, color: ink }}>{n.title}</Typography>
                <Typography sx={{ fontSize: '0.78rem', color: '#B0B0B0', flexShrink: 0 }}>{t('now')}</Typography>
              </Box>
              <Typography sx={{ fontSize: '0.82rem', lineHeight: 1.45, color: muted, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{n.text}</Typography>
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}
