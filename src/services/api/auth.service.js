/**
 * Authentication API Service
 * Handles all auth-related API calls
 */

import apiClient from '../../lib/axios'

export const authService = {
  /**
   * User Login
   */
  async login(email, password) {
    const response = await apiClient.post('/api/auth/login', {
      email,
      password,
    })
    return response.data
  },

  /**
   * User Registration
   */
  async register(userData) {
    const response = await apiClient.post('/api/auth/register', userData)
    return response.data
  },

  /**
   * Google OAuth Login
   */
  async googleLogin(idToken) {
    const response = await apiClient.post('/api/auth/google-login', {
      idToken,
    })
    return response.data
  },

  /**
   * Facebook OAuth Login
   */
  async facebookLogin(fbAccessToken) {
    const response = await apiClient.post('/api/auth/facebook-login', {
      FBaccessToken: fbAccessToken,
    })
    return response.data
  },

  /**
   * Refresh Access Token
   */
  async refreshToken() {
    const refreshToken = localStorage.getItem('refreshtoken')
    const response = await apiClient.post('/api/auth/refresh-token', {
      refreshToken,
    })
    return response.data
  },

  /**
   * Get Current User Profile
   */
  async getCurrentUser() {
    const response = await apiClient.get('/api/auth/me')
    return response.data
  },

  /**
   * Logout
   */
  async logout() {
    try {
      await apiClient.post('/api/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    }
  },

  /**
   * Forgot Password
   */
  async forgotPassword(email) {
    const response = await apiClient.post('/api/auth/forgot-password', {
      email,
    })
    return response.data
  },

  /**
   * Reset Password
   */
  async resetPassword(token, newPassword) {
    const response = await apiClient.post('/api/auth/reset-password', {
      token,
      newPassword,
    })
    return response.data
  },

  /**
   * Verify Email
   */
  async verifyEmail(token) {
    const response = await apiClient.post('/api/auth/verify-email', {
      token,
    })
    return response.data
  },
}
