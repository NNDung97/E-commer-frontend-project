/**
 * User API Service
 * Handles user profile and account-related API calls
 */

import apiClient from '../../lib/axios'

export const userService = {
  /**
   * Get User Profile
   */
  async getProfile() {
    const response = await apiClient.get('/api/users/profile')
    return response.data
  },

  /**
   * Update User Profile
   */
  async updateProfile(profileData) {
    const response = await apiClient.patch('/api/users/profile', profileData)
    return response.data
  },

  /**
   * Change Password
   */
  async changePassword(currentPassword, newPassword) {
    const response = await apiClient.post('/api/users/change-password', {
      currentPassword,
      newPassword,
    })
    return response.data
  },

  /**
   * Get User Addresses
   */
  async getAddresses() {
    const response = await apiClient.get('/api/users/addresses')
    return response.data
  },

  /**
   * Add Address
   */
  async addAddress(addressData) {
    const response = await apiClient.post('/api/users/addresses', addressData)
    return response.data
  },

  /**
   * Update Address
   */
  async updateAddress(addressId, addressData) {
    const response = await apiClient.patch(
      `/api/users/addresses/${addressId}`,
      addressData
    )
    return response.data
  },

  /**
   * Delete Address
   */
  async deleteAddress(addressId) {
    const response = await apiClient.delete(`/api/users/addresses/${addressId}`)
    return response.data
  },

  /**
   * Set Default Address
   */
  async setDefaultAddress(addressId) {
    const response = await apiClient.patch(
      `/api/users/addresses/${addressId}/set-default`
    )
    return response.data
  },

  /**
   * Get User Wishlist
   */
  async getWishlist() {
    const response = await apiClient.get('/api/users/wishlist')
    return response.data
  },

  /**
   * Add to Wishlist
   */
  async addToWishlist(productId) {
    const response = await apiClient.post('/api/users/wishlist', {
      productId,
    })
    return response.data
  },

  /**
   * Remove from Wishlist
   */
  async removeFromWishlist(productId) {
    const response = await apiClient.delete(
      `/api/users/wishlist/${productId}`
    )
    return response.data
  },

  /**
   * Upload Profile Photo
   */
  async uploadProfilePhoto(file) {
    const formData = new FormData()
    formData.append('file', file)

    const response = await apiClient.post('/api/users/photo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  /**
   * Get User Settings
   */
  async getSettings() {
    const response = await apiClient.get('/api/users/settings')
    return response.data
  },

  /**
   * Update User Settings
   */
  async updateSettings(settings) {
    const response = await apiClient.patch('/api/users/settings', settings)
    return response.data
  },
}
