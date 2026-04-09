/**
 * Products API Service
 * Handles all product-related API calls
 */

import apiClient from '../../lib/axios'

export const productsService = {
  /**
   * Get All Products with Filters
   */
  async getProducts(params = {}) {
    const response = await apiClient.get('/api/products', { params })
    return response.data
  },

  /**
   * Get Product By ID
   */
  async getProductById(productId) {
    const response = await apiClient.get(`/api/products/${productId}`)
    return response.data
  },

  /**
   * Search Products
   */
  async searchProducts(query, params = {}) {
    const response = await apiClient.get('/api/products/search', {
      params: {
        q: query,
        ...params,
      },
    })
    return response.data
  },

  /**
   * Filter Products
   */
  async filterProducts(filters) {
    const response = await apiClient.get('/api/products/filter', {
      params: filters,
    })
    return response.data
  },

  /**
   * Get Featured Products
   */
  async getFeaturedProducts(limit = 10) {
    const response = await apiClient.get('/api/products/featured', {
      params: { limit },
    })
    return response.data
  },

  /**
   * Get Product Reviews
   */
  async getProductReviews(productId, page = 1, limit = 10) {
    const response = await apiClient.get(
      `/api/products/${productId}/reviews`,
      {
        params: { page, limit },
      }
    )
    return response.data
  },

  /**
   * Add Product Review
   */
  async addReview(productId, reviewData) {
    const response = await apiClient.post(
      `/api/products/${productId}/reviews`,
      reviewData
    )
    return response.data
  },

  /**
   * Get Related Products
   */
  async getRelatedProducts(productId, limit = 6) {
    const response = await apiClient.get(
      `/api/products/${productId}/related`,
      {
        params: { limit },
      }
    )
    return response.data
  },

  /**
   * Get Categories
   */
  async getCategories() {
    const response = await apiClient.get('/api/categories')
    return response.data
  },

  /**
   * Get Products By Category
   */
  async getByCategory(categoryId, params = {}) {
    const response = await apiClient.get(
      `/api/categories/${categoryId}/products`,
      { params }
    )
    return response.data
  },
}
