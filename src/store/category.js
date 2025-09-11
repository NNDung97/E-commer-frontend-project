import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useCategoryStore = defineStore('category', {
    state: () => ({
        categories: [],
        loading: false,
        error: null,
    }),
    actions: {
        async getAllCategories(){
           this.loading = true
            try {
                const res = await apiClient.get('/api/categories')
                this.categories = res.data
                return res.data  
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },
        async createCategory(formData) {
            this.loading = true
            this.error = null
            try {
                const res = await apiClient.post('/api/categories', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
                })
                await this.getAllCategories()
                return res.data
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },

            async updateCategory(id, formData) {
            this.loading = true
            this.error = null
            try {
                const res = await apiClient.put(`/api/categories/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
                })
                await this.getAllCategories()
                return res.data
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },
        
        async deleteCategory(id) {
            this.loading = true
            this.error = null
            try {
                const res = await apiClient.delete(`/api/categories/${id}`)
                await this.getAllCategories()
                return res.data
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        }
    }
})