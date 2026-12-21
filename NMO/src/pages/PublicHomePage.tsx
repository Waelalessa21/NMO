import { Alert, CircularProgress, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { fetchPublicOrganization, type PublicOrganization } from '@/api/publicApi'
import { isReservedSlug } from '@/app/router/guards'
import { ApiError } from '@/api/apiError'

export function PublicHomePage() {
  const { slug = '' } = useParams()
  const { t } = useTranslation()
  const [org, setOrg] = useState<PublicOrganization | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!slug || isReservedSlug(slug)) {
      setLoading(false)
      setError(t('notFound'))
      return
    }
    void fetchPublicOrganization(slug)
      .then(setOrg)
      .catch((err) => setError(err instanceof ApiError ? err.message : t('notFound')))
      .finally(() => setLoading(false))
  }, [slug, t])

  if (loading) return <CircularProgress />
  if (error) return <Alert severity="error">{error}</Alert>

  return (
    <>
      <Typography variant="h4" gutterBottom>
        {org?.name ?? t('publicTitle')}
      </Typography>
      <Typography color="text.secondary">/{org?.slug}</Typography>
    </>
  )
}