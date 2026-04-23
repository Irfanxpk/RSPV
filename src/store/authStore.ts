import { create } from "zustand"

interface User {
  id: string
  name: string
  email: string
}

interface AuthState {
  user: User | null
  token: string | null
  login: (user: User, token: string) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: (user, token) => {
    localStorage.setItem("auth_token", token)
    set({ user, token })
  },
  logout: () => {
    localStorage.removeItem("auth_token")
    set({ user: null, token: null })
  },
}))
