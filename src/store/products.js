import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useProductsStore = defineStore('products', {
    state: () => ({
        products: [],
        loading: false,
        error: null,
    }),
    actions: {
        async getAllProducts() {
            this.loading = true
            try {
                const response = await apiClient.get('/api/products')
                this.products = response.data
                return response.data
            } catch (error) {
                this.error = error
                return error.message
            } finally {
                this.loading = false
            }
        },
    },
})