import { Box, Typography, keyframes } from '@mui/material'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { blue, marker } from './tokens'

const drop = keyframes`
  0% { opacity: 0; transform: translateY(-48px); }
  60% { opacity: 1; transform: translateY(4px); }
  100% { opacity: 1; transform: none; }
`
const pop = keyframes`
  0% { opacity: 0; transform: scale(0.4); }
  70% { opacity: 1; transform: scale(1.1); }
  100% { opacity: 1; transform: scale(1); }
`

const stickers = [
  { x: 33, y: 29, rot: -10, color: '#3043E3' },
  { x: 78, y: 21, rot: 12, color: '#52B3D5' },
  { x: 26, y: 68, rot: 8, color: '#EB7238' },
  { x: 78, y: 76, rot: -9, color: '#1C7293' },
]
const phoneSpots = [
  { x: 34, y: 68 }, { x: 64, y: 70 }, { x: 28, y: 78 }, { x: 68, y: 81 },
]

/** A tag you can grab and throw; it keeps drifting for a moment after you let go. */
function Sticker({ label, x, y, rot, color, order }: { label: string; x: number; y: number; rot: number; color: string; order: number }) {
  const el = useRef<HTMLDivElement>(null)
  const pos = useRef({ dx: 0, dy: 0, vx: 0, vy: 0, dragging: false, last: 0, id: 0 })

  const paint = () => {
    if (el.current) el.current.style.transform = `translate(${pos.current.dx}px, ${pos.current.dy}px) rotate(${rot}deg)`
  }
  const coast = () => {
    const p = pos.current
    if (p.dragging) return
    p.dx += p.vx
    p.dy += p.vy
    p.vx *= 0.94
    p.vy *= 0.94
    const node = el.current
    const box = node?.closest('section')?.getBoundingClientRect()
    const r = node?.getBoundingClientRect()
    if (box && r) {
      if (r.left < box.left) { p.dx += box.left - r.left; p.vx = Math.abs(p.vx) * 0.5 }
      if (r.right > box.right) { p.dx -= r.right - box.right; p.vx = -Math.abs(p.vx) * 0.5 }
      if (r.top < box.top) { p.dy += box.top - r.top; p.vy = Math.abs(p.vy) * 0.5 }
      if (r.bottom > box.bottom) { p.dy -= r.bottom - box.bottom; p.vy = -Math.abs(p.vy) * 0.5 }
    }
    paint()
    if (Math.abs(p.vx) + Math.abs(p.vy) > 0.15) p.id = requestAnimationFrame(coast)
  }
  useEffect(() => () => cancelAnimationFrame(pos.current.id), [])

  return (
    <Box sx={{ position: 'absolute', zIndex: 2, animation: `${pop} .6s cubic-bezier(0.34,1.56,0.64,1) ${700 + order * 120}ms both`, '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }} style={{ left: `${x}%`, top: `${y}%` }}>
      <Box
        ref={el}
        onPointerDown={(e: React.PointerEvent<HTMLDivElement>) => {
          const p = pos.current
          cancelAnimationFrame(p.id)
          p.dragging = true
          p.last = e.clientX
          p.vx = p.vy = 0
          e.currentTarget.setPointerCapture(e.pointerId)
          e.currentTarget.style.zIndex = '5'
        }}
        onPointerMove={(e: React.PointerEvent<HTMLDivElement>) => {
          const p = pos.current
          if (!p.dragging) return
          p.dx += e.movementX
          p.dy += e.movementY
          p.vx = e.movementX
          p.vy = e.movementY
          paint()
        }}
        onPointerUp={() => { pos.current.dragging = false; pos.current.id = requestAnimationFrame(coast) }}
        onPointerCancel={() => { pos.current.dragging = false }}
        sx={{
          transform: `rotate(${rot}deg)`, px: 2, py: 1.1, borderRadius: '6px', bgcolor: color, color: '#fff', fontSize: { xs: '1rem', md: '1.3rem' }, fontWeight: 500, whiteSpace: 'nowrap',
          cursor: 'grab', userSelect: 'none', touchAction: 'none', boxShadow: '0 2px 6px rgba(0,0,0,0.2), 0 0 0 0.5px rgba(0,0,0,0.12)', translate: '-50% -50%',
          '&:active': { cursor: 'grabbing' },
        }}
      >
        {label}
      </Box>
    </Box>
  )
}

export function Hero() {
  const { t } = useTranslation('common', { keyPrefix: 'landing.hero' })
  const tags = t('stickers', { returnObjects: true }) as string[]
  const phone = typeof window !== 'undefined' && window.matchMedia('(max-width: 899px)').matches
  return (
    <Box id="top" component="section" aria-labelledby="hero-title" sx={{ position: 'relative', zIndex: 1, minHeight: { xs: 'calc(100svh - 120px)', md: 'calc(100svh - 160px)' }, display: 'grid', placeItems: 'center', px: 2, textAlign: 'center' }}>
      <Box sx={{ position: 'relative', maxWidth: '100%' }}>
        <Box sx={{ animation: `${drop} 1s cubic-bezier(0.22,1,0.36,1) both`, '@media (prefers-reduced-motion: reduce)': { animation: 'none' } }}>
          <Box sx={{ position: 'relative', display: 'inline-block', px: { xs: 4, md: 8 }, py: { xs: 1, md: 2 }, bgcolor: 'rgba(72,87,252,0.1)' }}>
            {[{ insetInlineStart: -2, top: 0, bottom: 0 }, { insetInlineEnd: -2, top: 0, bottom: 0 }].map((side, i) => (
              <Box key={i} aria-hidden sx={{ position: 'absolute', width: 4, bgcolor: blue, ...side }}>
                <Box sx={{ position: 'absolute', width: 12, height: 12, borderRadius: '50%', bgcolor: blue, insetInlineStart: -4, ...(i === 0 ? { top: -6 } : { bottom: -6 }) }} />
              </Box>
            ))}
            <Typography id="hero-title" component="h1" sx={{ m: 0, fontFamily: marker, fontWeight: 900, fontSize: { xs: '6.5rem', sm: '10rem', md: '15rem' }, lineHeight: 1.15, color: '#0B0B0B' }}>
              {t('title')}
            </Typography>
          </Box>
        </Box>
      </Box>

      {stickers.map((s, i) => (
        <Sticker key={i} label={tags[i]} order={i} rot={s.rot} color={s.color} x={phone ? phoneSpots[i].x : s.x} y={phone ? phoneSpots[i].y : s.y} />
      ))}

    </Box>
  )
}
