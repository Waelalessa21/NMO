import { Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'

const RESERVED_SLUGS = new Set([
  'home',
  'admin',
  'login',
  'register',
  'signup',
  'privacy',
  'terms',
])

export function RootLayout() {
  return <Outlet />
}

export function PublicOnlyRoute() {
  const token = useAuthStore((s) => s.token)
  if (token) return <Navigate to="/home" replace />
  return <Outlet />
}

export function RequireAuth() {
  const token = useAuthStore((s) => s.token)
  if (!token) return <Navigate to="/login" replace />
  return <Outlet />
}

export function RequireSystemAdmin() {
  const user = useAuthStore((s) => s.user)
  if (!user?.isSystemAdmin) return <Navigate to="/home" replace />
  return <Outlet />
}

export function PublicShell() {
  return <Outlet />
}

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug.toLowerCase())
}