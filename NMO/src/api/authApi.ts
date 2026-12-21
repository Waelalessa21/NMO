import { env } from '@/app/config/env'
import { requestJson } from '@/api/httpClient'

export type AuthUser = {
  id: string
  email: string
  fullName: string
  isSystemAdmin: boolean
}

type TokenPayload = {
  access_token: string
  token_type: string
  expires_in: number
}

type AuthResponse = {
  token: TokenPayload
  user: {
    id: string
    email: string
    full_name: string
    is_system_admin: boolean
  }
}

function mapUser(raw: AuthResponse['user']): AuthUser {
  return {
    id: raw.id,
    email: raw.email,
    fullName: raw.full_name,
    isSystemAdmin: raw.is_system_admin,
  }
}

export async function login(email: string, password: string): Promise<{ user: AuthUser; token: string }> {
  const data = await requestJson<AuthResponse>(`${env.apiUrl}/auth/login`, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  return { user: mapUser(data.user), token: data.token.access_token }
}

export async function register(
  email: string,
  password: string,
  fullName: string,
): Promise<{ user: AuthUser; token: string }> {
  const data = await requestJson<AuthResponse>(`${env.apiUrl}/auth/register`, {
    method: 'POST',
    body: JSON.stringify({ email, password, full_name: fullName }),
  })
  return { user: mapUser(data.user), token: data.token.access_token }
}

type UserRead = AuthResponse['user']

export async function fetchMe(accessToken: string): Promise<AuthUser> {
  const data = await requestJson<UserRead>(`${env.apiUrl}/auth/me`, { method: 'GET' }, { accessToken })
  return mapUser(data)
}