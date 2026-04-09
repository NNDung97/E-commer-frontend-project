/**
 * Orders API Service
 * Handles all order and checkout-related API calls
 */

import apiClient from '../../lib/axios'

export const ordersService = {
  /**
   * Create Order (Checkout)
   */
  async createOrder(orderData) {
    const response = await apiClient.post('/api/orders', orderData)
    return response.data
  },

  /**
   * Get User's Orders
   */
  async getUserOrders(page = 1, limit = 10) {
    const response = await apiClient.get('/api/orders/my-orders', {
      params: { page, limit },
    })
    return response.data
  },

  /**
   * Get Order By ID
   */
  async getOrderById(orderId) {
    const response = await apiClient.get(`/api/orders/${orderId}`)
    return response.data
  },

  /**
   * Cancel Order
   */
  async cancelOrder(orderId, reason = '') {
    const response = await apiClient.post(`/api/orders/${orderId}/cancel`, {
      reason,
    })
    return response.data
  },

  /**
   * Update Order Status (Admin only)
   */
  async updateOrderStatus(orderId, status) {
    const response = await apiClient.patch(`/api/orders/${orderId}/status`, {
      status,
    })
    return response.data
  },

  /**
   * Validate Stock Before Checkout
   */
  async validateStock(items) {
    const response = await apiClient.post('/api/cart/validate-stock', {
      items,
    })
    return response.data
  },

  /**
   * Apply Coupon/Promo Code
   */
  async applyCoupon(code, cartTotal) {
    const response = await apiClient.post('/api/coupons/apply', {
      code,
      cartTotal,
    })
    return response.data
  },

  /**
   * Get Shipping Options
   */
  async getShippingOptions(address) {
    const response = await apiClient.post('/api/shipping/options', {
      address,
    })
    return response.data
  },

  /**
   * Calculate Shipping Cost
   */
  async calculateShipping(address, weight) {
    const response = await apiClient.post('/api/shipping/calculate', {
      address,
      weight,
    })
    return response.data
  },

  /**
   * Process Payment (for payment gateway)
   */
  async processPayment(orderId, paymentData) {
    const response = await apiClient.post(
      `/api/payments/process`,
      {
        orderId,
        ...paymentData,
      }
    )
    return response.data
  },

  /**
   * Verify Payment
   */
  async verifyPayment(orderId, transactionId) {
    const response = await apiClient.post(`/api/payments/verify`, {
      orderId,
      transactionId,
    })
    return response.data
  },
}
