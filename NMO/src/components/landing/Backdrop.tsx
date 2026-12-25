import { Box } from '@mui/material'

const stroke = { fill: 'none', stroke: 'rgba(0,0,0,0.09)', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Doodle({ style, size, children, viewBox }: { style: React.CSSProperties; size: number; viewBox: string; children: React.ReactNode }) {
  return (
    <Box aria-hidden component="svg" viewBox={viewBox} sx={{ position: 'absolute', width: size, height: size, ...stroke }} style={style}>
      {children}
    </Box>
  )
}

/** Fixed graph-paper grid with faint hand-drawn doodles that stay put while the page scrolls. */
export function Backdrop() {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden', bgcolor: '#fff',
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.045) 1px, transparent 1px)',
        backgroundSize: '41px 41px',
      }}
    >
      <Doodle size={120} viewBox="0 0 100 90" style={{ left: '4%', top: '7%' }}>
        <path d="M20 62C4 62 4 38 24 38C24 18 54 16 60 34C76 26 92 40 82 54C96 58 90 76 74 74L28 74C16 74 12 66 20 62Z" />
        <path d="M18 84c0 4-6 4-6 0s6-4 6 0M8 92c0 2-3 2-3 0s3-2 3 0" />
      </Doodle>
      <Doodle size={130} viewBox="0 0 90 110" style={{ left: '71%', top: '22%' }}>
        <path d="M44 4L12 56L40 50L24 106L78 40L48 46L68 4Z" />
      </Doodle>
      <Doodle size={100} viewBox="0 0 60 60" style={{ left: '3%', top: '82%' }}>
        <path d="M30 0C32 20 40 28 60 30C40 32 32 40 30 60C28 40 20 32 0 30C20 28 28 20 30 0Z" />
      </Doodle>
      <Doodle size={60} viewBox="0 0 60 60" style={{ left: '10%', top: '78%' }}>
        <path d="M30 0C32 20 40 28 60 30C40 32 32 40 30 60C28 40 20 32 0 30C20 28 28 20 30 0Z" />
      </Doodle>
      {/* soft fade under the menu and notifications */}
      <Box sx={{ position: 'absolute', insetInline: 0, top: 0, height: 90, background: 'linear-gradient(#fff, rgba(255,255,255,0))' }} />
    </Box>
  )
}
