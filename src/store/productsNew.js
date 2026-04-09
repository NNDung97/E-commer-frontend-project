import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useProductStore = defineStore('products', {
  state: () => ({
    // Product Management
    products: [],
    selectedProduct: null,
    
    // Filtering & Sorting
    filters: {
      search: '',
      category: '',
      priceRange: [0, 1000000],
      sortBy: 'newest', // newest, price-low, price-high, popular
      page: 1,
      pageSize: 12,
    },
    
    // Pagination
    pagination: {
      total: 0,
      page: 1,
      pageSize: 12,
      totalPages: 0,
    },
    
    // Categories
    categories: [],
    
    // Loading States
    loading: false,
    productDetailsLoading: false,
    error: null,
  }),
  
  getters: {
    // Calculated properties
    hasMore: (state) => state.pagination.page < state.pagination.totalPages,
    
    filteredProducts: (state) => state.products,
    
    availableCategories: (state) => state.categories,
    
    searchQuery: (state) => state.filters.search,
  },
  
  actions: {
    // ═══════════════════════════════════════════════════
    // Fetch Products
    // ═══════════════════════════════════════════════════
    async fetchProducts() {
      this.loading = true
      this.error = null
      
      try {
        const params = {
          page: this.filters.page,
          limit: this.filters.pageSize,
          search: this.filters.search,
          category: this.filters.category,
          minPrice: this.filters.priceRange[0],
          maxPrice: this.filters.priceRange[1],
          sort: this.filters.sortBy,
        }
        
        // Remove empty params
        Object.keys(params).forEach(
          (key) => params[key] === '' && delete params[key]
        )
        
        const response = await apiClient.get('/api/products', { params })
        
        this.products = response.data.data || response.data.products || []
        this.pagination = {
          total: response.data.total || this.products.length,
          page: response.data.page || this.filters.page,
          pageSize: response.data.pageSize || this.filters.pageSize,
          totalPages: Math.ceil(
            (response.data.total || this.products.length) / this.filters.pageSize
          ),
        }
      } catch (err) {
        console.error('❌ Error fetching products:', err)
        this.error = err.message || 'Failed to fetch products'
        this.products = []
      } finally {
        this.loading = false
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Search Products
    // ═══════════════════════════════════════════════════
    setSearchQuery(query) {
      this.filters.search = query
      this.filters.page = 1 // Reset to page 1
      this.fetchProducts()
    },
    
    // ═══════════════════════════════════════════════════
    // Filter & Sort
    // ═══════════════════════════════════════════════════
    setCategory(category) {
      this.filters.category = category
      this.filters.page = 1
      this.fetchProducts()
    },
    
    setPriceRange(min, max) {
      this.filters.priceRange = [min, max]
      this.filters.page = 1
      this.fetchProducts()
    },
    
    setSortBy(sortBy) {
      this.filters.sortBy = sortBy
      this.filters.page = 1
      this.fetchProducts()
    },
    
    setPage(page) {
      this.filters.page = page
      this.fetchProducts()
    },
    
    // ═══════════════════════════════════════════════════
    // Product Details
    // ═══════════════════════════════════════════════════
    async fetchProductDetails(productId) {
      this.productDetailsLoading = true
      this.error = null
      
      try {
        const response = await apiClient.get(`/api/products/${productId}`)
        this.selectedProduct = response.data.data || response.data
        return this.selectedProduct
      } catch (err) {
        console.error('❌ Error fetching product details:', err)
        this.error = err.message || 'Failed to fetch product details'
        this.selectedProduct = null
      } finally {
        this.productDetailsLoading = false
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Fetch Categories
    // ═══════════════════════════════════════════════════
    async fetchCategories() {
      try {
        const response = await apiClient.get('/api/categories')
        this.categories = response.data.data || response.data.categories || []
      } catch (err) {
        console.error('❌ Error fetching categories:', err)
      }
    },
    
    // ═══════════════════════════════════════════════════
    // Reset Filters
    // ═══════════════════════════════════════════════════
    resetFilters() {
      this.filters = {
        search: '',
        category: '',
        priceRange: [0, 1000000],
        sortBy: 'newest',
        page: 1,
        pageSize: 12,
      }
      this.fetchProducts()
    },
  },
})
