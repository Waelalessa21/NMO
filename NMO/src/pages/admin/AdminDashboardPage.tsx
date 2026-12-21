import { Typography } from '@mui/material'
import { useTranslation } from 'react-i18next'

export function AdminDashboardPage() {
  const { t } = useTranslation()

  return (
    <Typography variant="h4">{t('adminTitle')}</Typography>
  )
}