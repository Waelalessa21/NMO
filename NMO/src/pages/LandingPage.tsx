import { Box } from '@mui/material'
import { useEffect } from 'react'
import { Backdrop } from '@/components/landing/Backdrop'
import { Closing } from '@/components/landing/Closing'
import { Faq } from '@/components/landing/Faq'
import { Hero } from '@/components/landing/Hero'
import { Projects } from '@/components/landing/Projects'
import { Services } from '@/components/landing/Services'
import { MenuButton, Notifications } from '@/components/landing/TopBar'

/** Light, hand-drawn landing page: graph paper, marker headings, sticky notes. */
export function LandingPage() {
  useEffect(() => {
    const previous = document.body.style.backgroundColor
    document.body.style.backgroundColor = '#ffffff'
    return () => {
      document.body.style.backgroundColor = previous
    }
  }, [])
  return (
    <Box sx={{ position: 'relative', width: '100%', minHeight: '100dvh', bgcolor: '#fff', color: '#1F1F1F', overflowX: 'clip' }}>
      <Backdrop />
      <MenuButton />
      <Notifications />
      <Box component="main">
        <Hero />
        <Projects />
        <Services />
        <Faq />
        <Closing />
      </Box>
    </Box>
  )
}
