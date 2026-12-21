import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthUser } from '@/api/authApi'
import { fetchMe, login as loginApi, register as registerApi } from '@/api/authApi'

type AuthState = {
  user: AuthUser | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, fullName: string) => Promise<void>
  refreshSession: () => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      login: async (email, password) => {
        const { user, token } = await loginApi(email, password)
        set({ user, token })
      },
      register: async (email, password, fullName) => {
        const { user, token } = await registerApi(email, password, fullName)
        set({ user, token })
      },
      refreshSession: async () => {
        const token = get().token
        if (!token) return
        const user = await fetchMe(token)
        set({ user })
      },
      logout: () => set({ user: null, token: null }),
    }),
    { name: 'nmo-auth' },
  ),
)