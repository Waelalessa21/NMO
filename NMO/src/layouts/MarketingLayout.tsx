import { Box } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { MarketingFooter } from '@/components/marketing/MarketingFooter'

/** Public marketing shell — landing and future legal pages */
export function MarketingLayout() {
  return (
    <Box
      id="top"
      sx={{
        flex: 1,
        width: '100%',
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      <Box component="main" sx={{ flex: 1, width: '100%' }}>
        <Outlet />
      </Box>
      <MarketingFooter />
    </Box>
  )
}