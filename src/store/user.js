import { defineStore } from 'pinia'
import apiClient from '../lib/axios'

export const useUserStore = defineStore('user', {
    state: () => ({
        user: null,
    }),
    actions: {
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
    },
});