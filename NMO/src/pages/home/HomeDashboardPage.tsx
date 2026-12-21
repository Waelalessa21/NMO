import { Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store/authStore'

export function HomeDashboardPage() {
  const { t } = useTranslation()
  const user = useAuthStore((s) => s.user)

  return (
    <>
      <Typography variant="h4" gutterBottom>
        {t('homeTitle')}
      </Typography>
      <Typography color="text.secondary">
        {user?.fullName ?? user?.email}
      </Typography>
    </>
  )
}