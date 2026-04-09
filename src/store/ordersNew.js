import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useOrderStore = defineStore('orders', {
  state: () => ({
    orders: [],
    currentOrder: null,
    loading: false,
    error: null,
    
    // Checkout form
    checkoutForm: {
      customerName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      district: '',
      ward: '',
      notes: '',
      paymentMethod: 'credit_card', // credit_card, paypal, bank_transfer, cod
    },
  }),
  
  getters: {
    ordersCount: (state) => state.orders.length,
    
    pendingOrders: (state) => state.orders.filter((o) => o.status === 'pending'),
    
    completedOrders: (state) => 
      state.orders.filter((o) => o.status === 'completed' || o.status === 'delivered'),
  },
  
  actions: {
    // ═══════════════════════════════════════════════════
    // Create Order (Checkout)
    // ═══════════════════════════════════════════════════
    async createOrder(cartItems) {
      try {
        this.loading = true
        this.error = null
        
        const payload = {
          ...this.checkoutForm,
          items: cartItems,
        }
        
        const response = await apiClient.post('/api/orders', payload)
        this.currentOrder = response.data.data || response.data
        
        return this.currentOrder
      } catch (err) {
        console.error('❌ Error creating order:', err)
        this.error = err.message || 'Failed to create order'
        throw err
      } finally {
        this.loading = false
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Fetch User Orders
    // ═══════════════════════════════════════════════════
    async fetchUserOrders() {
      try {
        this.loading = true
        const response = await apiClient.get('/api/orders/my-orders')
        this.orders = response.data.data || response.data.orders || []
      } catch (err) {
        console.error('❌ Error fetching orders:', err)
        this.error = err.message || 'Failed to fetch orders'
      } finally {
        this.loading = false
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Get Order Details
    // ═══════════════════════════════════════════════════
    async getOrderDetails(orderId) {
      try {
        this.loading = true
        const response = await apiClient.get(`/api/orders/${orderId}`)
        this.currentOrder = response.data.data || response.data
        return this.currentOrder
      } catch (err) {
        console.error('❌ Error fetching order details:', err)
        this.error = err.message || 'Failed to fetch order details'
      } finally {
        this.loading = false
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Cancel Order
    // ═══════════════════════════════════════════════════
    async cancelOrder(orderId, reason = '') {
      try {
        this.loading = true
        await apiClient.post(`/api/orders/${orderId}/cancel`, { reason })
        
        // Update local state
        const order = this.orders.find((o) => o.id === orderId)
        if (order) {
          order.status = 'cancelled'
        }
      } catch (err) {
        console.error('❌ Error cancelling order:', err)
        this.error = err.message || 'Failed to cancel order'
        throw err
      } finally {
        this.loading = false
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Update Checkout Form
    // ═══════════════════════════════════════════════════
    updateCheckoutForm(formData) {
      this.checkoutForm = {
        ...this.checkoutForm,
        ...formData,
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Reset Checkout Form
    // ═══════════════════════════════════════════════════
    resetCheckoutForm() {
      this.checkoutForm = {
        customerName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        district: '',
        ward: '',
        notes: '',
        paymentMethod: 'credit_card',
      }
    },
  },
})
