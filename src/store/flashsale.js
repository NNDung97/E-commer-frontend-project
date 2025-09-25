import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useFlashSaleStore = defineStore('flashsale', {
    state: () => ({
        categories: [],
        loading: false,
        error: null,
    }),
    actions: {
        async getAllFlashSales(params = {}){
            this.loading = true
            try {
                const res = await apiClient.get('/api/flashsales', { params })
                this.flashsales = res.data
                return res.data
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        }, 
        async createFlashSale(data){
            this.loading = true
            try {
                const res = await apiClient.post('/api/flashsales', data)
                this.flashsales.push(res.data)
                return res.data
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },
        async updateFlashSale(id, data){
            this.loading = true
            try {
                const res = await apiClient.put(`/api/flashsales/${id}`, data)
                const index = this.flashsales.findIndex(flashsale => flashsale.id === id)
                if(index !== -1){
                    this.flashsales[index] = res.data
                }
                return res.data
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },
        async deleteFlashSale(id){
            this.loading = true
            try {
                await apiClient.delete(`/api/flashsales/${id}`)
                this.flashsales = this.flashsales.filter(flashsale => flashsale.id !== id)
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },
        async addFlashSaleProduct(flashsaleId, product){
            this.loading = true
            try {
                const res = await apiClient.post(`/api/flashsale-items/${flashsaleId}/items`, product )
                // const flashsale = this.flashsales.find(flashsale => flashsale.id === flashsaleId)
                // if (flashsale) {
                //     flashsale.products.push(res.data)
                // }
                return res.data
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },
        async deleteFlashSaleProduct(flashsaleItemId){
            this.loading = true
            try {
                await apiClient.delete(`/api/flashsale-items/${flashsaleItemId}`)
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },
        async updateFlashSaleProduct(flashsaleItemId, data){
            this.loading = true
            try {
                const res = await apiClient.put(`/api/flashsale-items/${flashsaleItemId}`, data)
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