import { Button, ButtonGroup } from '@mui/material'
import { useTranslation } from 'react-i18next'

export function LanguageToggle() {
  const { i18n, t } = useTranslation()

  return (
    <ButtonGroup size="small" variant="outlined">
      <Button
        onClick={() => void i18n.changeLanguage('ar')}
        variant={i18n.language.startsWith('ar') ? 'contained' : 'outlined'}
      >
        {t('languageAr')}
      </Button>
      <Button
        onClick={() => void i18n.changeLanguage('en')}
        variant={i18n.language.startsWith('en') ? 'contained' : 'outlined'}
      >
        {t('languageEn')}
      </Button>
    </ButtonGroup>
  )
}