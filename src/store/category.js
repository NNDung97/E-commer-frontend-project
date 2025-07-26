import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useCategory = defineStore('category', {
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
                console.log("check res",res)
                this.categories = res.data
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