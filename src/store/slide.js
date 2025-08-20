import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useSlide = defineStore('slide', {
    state: () => ({
        slide: [],
        loading: false,
        error: null,
    }),
    actions: {
        async getAllSlide(){
           this.loading = true
            try {
                const res = await apiClient.get('/api/slides')
                this.slide = res.data
                return res.data  
            } catch (error) {
                this.error = error.message || 'Lỗi không xác định'
                return error.message
            } finally {
                this.loading = false
            }
        },

        async uploadSlide(slide) {
            this.loading = true
            this.error = null
            try {
            const formData = new FormData()
            for (const key in slide) {
                formData.append(key, slide[key])
            }
            const res = await apiClient.post('/api/slides/upload/slide', formData, {
                headers: {
                'Content-Type': 'multipart/form-data'
                }
            })
            } catch (error) {
            this.error = error.message || 'Lỗi không xác định'
            return error.message
            } finally {
            this.loading = false
            }
        },

        async updateSlide(slide) {
            this.loading = true
            this.error = null
            try {
            const formData = new FormData()
            for (const key in slide) {
                formData.append(key, slide[key])
            }
            const res = await apiClient.put(`/api/slides/update/${slide.id}`, formData, {
                headers: {
                'Content-Type': 'multipart/form-data'
                }
            })
            // Cập nhật lại slide trong state nếu cần
            await this.getAllSlide()
            return res.data
            } catch (error) {
            this.error = error.message || 'Lỗi không xác định'
            return error.message
            } finally {
            this.loading = false
            }
        },

        async deleteSlide(id) {
            this.loading = true
            this.error = null
            try {
            await apiClient.delete(`/api/slides/${id}`)
            return true
            } catch (error) {
            this.error = error.message || 'Lỗi không xác định'
            return error.message
            } finally {
            this.loading = false
            }
        }
    }
})