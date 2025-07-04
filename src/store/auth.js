// stores/auth.js
import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || '',
  }),
  actions: {
    async login(credentials) {
      const res = await apiClient.post('/api/login', credentials, {
        withCredentials: true // để gửi cookie refresh token
      })

      if (res.data?.access_token) {
        this.token = res.data.access_token
        this.user = res.data.user
        localStorage.setItem('token', this.token)
      }
    },

    async refreshToken() {
      try {
        const res = await apiClient.post('/api/refresh', {}, {
          withCredentials: true
        })

        if (res.data?.access_token) {
          this.token = res.data.access_token
          localStorage.setItem('token', this.token)
        }
      } catch (err) {
        this.logout()
        throw err
      }
    },

    async logout() {
      try {
        await apiClient.post('/api/logout', {}, { withCredentials: true })
      } catch (e) {}

      this.token = ''
      this.user = null
      localStorage.removeItem('token')
    }
  }
})
