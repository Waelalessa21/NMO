import { ApiError } from '@/api/apiError'

type ApiErrorEnvelope = {
  error?: {
    code?: string
    message?: string
  }
}

type RequestJsonOptions = {
  accessToken?: string | null
}

export async function requestJson<TResponse>(
  url: string,
  init: RequestInit,
  options?: RequestJsonOptions,
): Promise<TResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init.headers as Record<string, string> | undefined),
  }

  if (options?.accessToken) {
    headers.Authorization = `Bearer ${options.accessToken}`
  }

  const response = await fetch(url, { ...init, headers })

  if (!response.ok) {
    let code = 'REQUEST_FAILED'
    let message = 'Request failed'
    try {
      const payload = (await response.json()) as ApiErrorEnvelope
      code = payload.error?.code ?? code
      message = payload.error?.message ?? message
    } catch {
      /* ignore */
    }
    throw new ApiError(code, message)
  }

  if (response.status === 204) {
    return undefined as TResponse
  }

  const text = await response.text()
  if (!text) {
    return undefined as TResponse
  }

  return JSON.parse(text) as TResponse
}