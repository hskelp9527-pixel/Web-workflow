import { defineStore } from 'pinia'
import { login as loginApi } from '@/api/auth'

interface LoginForm {
  username: string
  password: string
}

interface LoginResponse {
  token: string
  user: {
    id: string
    username: string
    name: string
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    user: null as any
  }),

  getters: {
    isAuthenticated: (state) => !!state.token
  },

  actions: {
    async login(username: string, password: string): Promise<LoginResponse> {
      try {
        const response = await loginApi({ username, password })
        this.token = response.token
        this.user = response.user
        localStorage.setItem('token', response.token)
        return response
      } catch (error: any) {
        // Return error information
        throw error
      }
    },

    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem('token')
    }
  }
})
