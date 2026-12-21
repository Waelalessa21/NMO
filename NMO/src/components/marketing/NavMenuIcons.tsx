import { Box } from '@mui/material'
import { brand } from '@/theme/brand'

export function MenuIcon() {
  return (
    <Box component="span" sx={{ display: 'inline-flex', flexDirection: 'column', gap: '4px', width: 20 }}>
      <Box component="span" sx={{ height: 2, width: 20, borderRadius: 1, bgcolor: brand.navy }} />
      <Box component="span" sx={{ height: 2, width: 13, borderRadius: 1, bgcolor: brand.navy }} />
      <Box component="span" sx={{ height: 2, width: 20, borderRadius: 1, bgcolor: brand.navy }} />
    </Box>
  )
}

export function CloseIcon() {
  return (
    <Box component="span" sx={{ fontSize: '1rem', lineHeight: 1, fontWeight: 400 }}>
      ×
    </Box>
  )
}