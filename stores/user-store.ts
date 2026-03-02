import { create } from 'zustand'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface UserStore {
  user: User | null
  setUser: (user: User | null) => void
  clearUser: () => void
}

/**
 * 사용자 전역 상태 관리
 * @example
 * ```tsx
 * const { user, setUser } = useUserStore()
 * ```
 */
export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
}))
