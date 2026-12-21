import { AppBar, Box, Button, Container, Toolbar, Typography } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageToggle } from '@/components/LanguageToggle'
import { useAuthStore } from '@/store/authStore'

export function AdminLayout() {
  const { t } = useTranslation()
  const logout = useAuthStore((s) => s.logout)

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" color="primary">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6">{t('adminTitle')}</Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <LanguageToggle />
            <Button color="inherit" onClick={logout}>
              {t('logout')}
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 4 }}>
        <Outlet />
      </Container>
    </Box>
  )
}