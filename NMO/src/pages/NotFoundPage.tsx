import { Box, Button, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h4" gutterBottom>
        {t('notFound')}
      </Typography>
      <Button component={RouterLink} to="/" variant="contained">
        {t('backHome')}
      </Button>
    </Box>
  )
}