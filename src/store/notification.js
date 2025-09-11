import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useNotificationStore = defineStore('category', {
    state: () => ({
        notification: [],
        loading: false,
        error: null,
    }),
    actions: {
        async fetchCategories() {
            this.loading = true
            this.error = null
            try {
                const response = await apiClient.get('/categories')
                this.categories = response.data
            } catch (err) {
                this.error = err.message || 'Failed to fetch categories'
            } finally {
                this.loading = false
            }
        },
        async addCategory(category) {
            this.loading = true
            this.error = null
            try {
                const response = await apiClient.post('/categories', category)
                this.categories.push(response.data)
            } catch (err) {
                this.error = err.message || 'Failed to add category'
            } finally {
                this.loading = false
            }
        },
        async deleteCategory(id) {
            this.loading = true
            this.error = null
            try {
                await apiClient.delete(`/categories/${id}`)
                this.categories = this.categories.filter(cat => cat.id !== id)
            } catch (err) {
                this.error = err.message || 'Failed to delete category'
            } finally {
                this.loading = false
            }
        }
    }
})