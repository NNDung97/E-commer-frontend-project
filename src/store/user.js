import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useUserStore = defineStore('user', {
    state: () => ({
        user: null,
    }),
    actions: {
        async getAllUsers() {
            try {
                const response = await apiClient.get('/api/users');
                this.user = response.data;
                return response.data;
            } catch (error) {
                console.error('Error fetching users:', error);
            }
        },
        async getUsers(params = {}) {
            try {
                const res = await apiClient.get("/api/users/getuser", { params });
                return res.data;
            } catch (err) {
                console.error("Lỗi API getUsers:", err);
                throw err;
            }
        },
        async updateUser(id,userData) {
            try {
                const response = await apiClient.put(`/api/users/${id}`, userData, {
                        headers: { "Content-Type": "multipart/form-data" },
                    });
                return response.data;
            } catch (error) {
                console.error('Error updating user:', error);
            }
        },
        async deleteUser(id) {
            try {
                const response = await apiClient.delete(`/api/users/${id}`);
                return response.data;
            } catch (error) {
                console.error('Error deleting user:', error);
            }
        }
    },
});