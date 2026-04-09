import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('cart') || '[]'),
    loading: false,
    error: null,
  }),
  
  getters: {
    // ═══════════════════════════════════════════════════
    // Cart Calculations
    // ═══════════════════════════════════════════════════
    cartItemsCount: (state) => state.items.length,
    
    totalQuantity: (state) => 
      state.items.reduce((sum, item) => sum + item.quantity, 0),
    
    subtotal: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    
    // Assume 10% tax
    tax: (state) => state.subtotal * 0.1,
    
    // Assume flat shipping $10 if cart not empty
    shipping: (state) => (state.items.length > 0 ? 10 : 0),
    
    total: (state) => state.subtotal + state.tax + state.shipping,
  },
  
  actions: {
    // ═══════════════════════════════════════════════════
    // Add to Cart
    // ═══════════════════════════════════════════════════
    addToCart(product, quantity = 1) {
      const existingItem = this.items.find((item) => item.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.items.push({
          id: product.id,
          name: product.name || product.productName,
          price: product.price || product.productPrice,
          image: product.image || product.productImage,
          quantity,
          maxStock: product.stock || 100,
        })
      }
      
      this.saveCart()
    },
    
    // ═══════════════════════════════════════════════════
    // Remove from Cart
    // ═══════════════════════════════════════════════════
    removeFromCart(productId) {
      const index = this.items.findIndex((item) => item.id === productId)
      if (index > -1) {
        this.items.splice(index, 1)
        this.saveCart()
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Update Quantity
    // ═══════════════════════════════════════════════════
    updateQuantity(productId, quantity) {
      const item = this.items.find((item) => item.id === productId)
      if (item) {
        if (quantity <= 0) {
          this.removeFromCart(productId)
        } else if (quantity <= item.maxStock) {
          item.quantity = quantity
          this.saveCart()
        }
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Clear Cart
    // ═══════════════════════════════════════════════════
    clearCart() {
      this.items = []
      this.saveCart()
    },
    
    // ═══════════════════════════════════════════════════
    // Validate Stock (when placing order)
    // ═══════════════════════════════════════════════════
    async validateStock() {
      try {
        this.loading = true
        const response = await apiClient.post('/api/cart/validate-stock', {
          items: this.items,
        })
        return response.data.valid
      } catch (err) {
        console.error('❌ Stock validation failed:', err)
        this.error = err.message || 'Stock validation failed'
        return false
      } finally {
        this.loading = false
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Save to Local Storage
    // ═══════════════════════════════════════════════════
    saveCart() {
      localStorage.setItem('cart', JSON.stringify(this.items))
    },
    
    // ═══════════════════════════════════════════════════
    // Load from Local Storage
    // ═══════════════════════════════════════════════════
    loadCart() {
      const saved = localStorage.getItem('cart')
      if (saved) {
        this.items = JSON.parse(saved)
      }
    },
  },
})
