import { env } from '@/app/config/env'
import { requestJson } from '@/api/httpClient'

export type PublicOrganization = {
  id: string
  name: string
  slug: string
}

export async function fetchPublicOrganization(slug: string): Promise<PublicOrganization> {
  return requestJson<PublicOrganization>(`${env.apiUrl}/public/${encodeURIComponent(slug)}`, {
    method: 'GET',
  })
}