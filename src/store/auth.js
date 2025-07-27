// src/store/auth.js
import { defineStore } from 'pinia'
import apiClient from '../lib/axios'
import { register } from 'swiper/element'
import VerifyOTP from '../pages/verifyOTP.vue'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    // Khởi tạo từ localStorage nếu có
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || '',
  }),
  getters: {
    // Tự động tính logged-in dựa vào token
    isLoggedIn: (state) => !!state.token,
    // Lấy tên hiển thị
    displayName: (state) =>
      state.user?.displayname || state.user?.username || '',
  },
  actions: {
    // Gọi API login, sau đó lưu cả token và user vào store + localStorage
    async login(credentials) {
      const res = await apiClient.post(
        '/api/auth/login',
        credentials,
        { withCredentials: true }
      )

      if (res.data?.accessToken) {
        this.token = res.data.accessToken
        this.user = res.data.user

        localStorage.setItem('token', this.token)
        localStorage.setItem('user', JSON.stringify(this.user))
      }
    },

    //login with google
    async loginwithgoogle(credentials) {
      const res = await apiClient.post('/api/auth/google-login', { idToken: credentials }, {withCredentials:true})
      if (res.data?.accessToken) {
        this.token = res.data.accessToken
        this.user = res.data.user
        console.log('checkcheck',this.token)

        // localStorage.setItem('token', this.token)
        // localStorage.setItem('user', JSON.stringify(this.user))
      }
    },

    // Gọi API refresh token, chỉ cập nhật token
    async refreshToken() {
      try {
        const res = await apiClient.post(
          '/api/auth/refresh',
          {},
          { withCredentials: true }
        )

        if (res.data?.access_token) {
          this.token = res.data.access_token
          localStorage.setItem('token', this.token)
        }
      } catch (err) {
        // Nếu refresh fail thì logout luôn
        await this.logout()
        throw err
      }
    },

    // Khi app reload, gọi API lấy profile, cập nhật user và localStorage
    async loadUser() {
      const token = localStorage.getItem('access_token')
      if (!this.token) return

      try {
        const res = await apiClient.get('/api/auth/profile')
        this.user = res.data
        localStorage.setItem('user', JSON.stringify(this.user))
      } catch (err){
        // Nếu lỗi (token hết hạn, etc) thì logout sạch sẽ
        console.warn('Token hết hạn hoặc lỗi xác thực:', err.response?.data)
        await this.logout()
      }
    },

    // Logout: xóa cả store và localStorage
    async logout() {
      try {
        await apiClient.post('/api/auth/logout', {}, { withCredentials: true })
      } catch (e) {
        // ignore
      }
      this.token = ''
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },

    //Register: đăng ký mới
    async register(user) {
      try {
        const payload = {
          username: user.name,
          useremail: user.email,
          userpassword: user.password
        };

        const response = await apiClient.post('/api/auth/register', payload);

        // Xử lý khi đăng ký thành công
        console.log("Đăng ký thành công", response.data);
        // Ví dụ: chuyển trang, hiển thị thông báo, lưu token...
      } catch (error) {
        // Xử lý lỗi
        if (error.response) {
          // Lỗi từ server, ví dụ: email đã tồn tại
          return Promise.reject(error.response.data.message);
        } else {
          // Lỗi khác, ví dụ: không kết nối được
          console.error("Lỗi mạng:", error.message);
          alert("Không thể kết nối tới máy chủ.");
        }
      }
    },
    //verify OTP
    async verifyOTP(otp){
      try {
        const response = await apiClient.get('')
      } catch (error) {
        
      }
    }
  },
})
