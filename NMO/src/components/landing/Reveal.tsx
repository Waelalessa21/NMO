import { Box } from '@mui/material'
import { useEffect, useRef, useState, type ReactNode } from 'react'

/** Fades and lifts its children in once, when they scroll into view. */
export function Reveal({ children, delay = 0, y = 36, rotate = 0 }: { children: ReactNode; delay?: number; y?: number; rotate?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Box
      ref={ref}
      sx={{
        opacity: seen ? 1 : 0,
        transform: seen ? 'none' : `translateY(${y}px) rotate(${rotate}deg)`,
        transition: `opacity 0.8s cubic-bezier(0.34,1.3,0.64,1) ${delay}ms, transform 0.8s cubic-bezier(0.34,1.3,0.64,1) ${delay}ms`,
        '@media (prefers-reduced-motion: reduce)': { opacity: 1, transform: 'none', transition: 'none' },
      }}
    >
      {children}
    </Box>
  )
}
