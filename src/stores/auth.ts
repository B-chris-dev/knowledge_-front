import { getMe, login, register } from '@/services/authService'
import { defineStore } from 'pinia'

interface User {
  id: number
  email: string
  roles: string[]
}

interface AuthState {
  user: User | null
  token: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    token: localStorage.getItem('token'),
  }),

  actions: {
    async login(email: string, password: string) {
      const data = await login(email, password)

      this.token = data.token

      localStorage.setItem('token', data.token)

      await this.fetchUser()
    },

    async register(email: string, password: string) {
      await register(email, password)
    },

    async fetchUser() {
      const user = await getMe()

      this.user = user
    },

    logout() {
      this.user = null
      this.token = null

      localStorage.removeItem('token')
    },
  },
})
