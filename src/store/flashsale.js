import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useFlashSaleStore = defineStore('flashsale', {
    state: () => ({
        categories: [],
        loading: false,
        error: null,
    }),
    actions: {
        async getAllFlashSales(){
            this.loading = true
            try {
                const res = await apiClient.get('/api/flashsales')
                this.flashsales = res.data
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