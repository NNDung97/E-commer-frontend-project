// src/store/auth.js
import { defineStore } from 'pinia'
import apiClient from '../lib/axios'
import { register } from 'swiper/element'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    // Khởi tạo từ localStorage nếu có
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token') || '',
    refreshtoken: localStorage.getItem('refreshtoken') || '',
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
        this.refreshtoken = res.data.refreshToken
        this.user = res.data.user

        localStorage.setItem('token', this.token)
        localStorage.setItem('refreshtoken', this.refreshtoken)
        localStorage.setItem('user', JSON.stringify(this.user))
      }
    },

    //login with google
    async loginwithgoogle(credentials) {
      const res = await apiClient.post('/api/auth/google-login', { idToken: credentials }, {withCredentials:true})
      if (res.data?.accessToken) {
        this.token = res.data.accessToken
        this.refreshtoken = res.data.refreshToken
        this.user = res.data.user
        console.log('user',this.user)

        localStorage.setItem('token', this.token)
        localStorage.setItem('refreshtoken', this.refreshtoken)
        localStorage.setItem('user', JSON.stringify(this.user))
      }
    },

     //login with facebook
    async loginwithfacebook(credentials) {
      console.log('Facebook login initiated',credentials);

      const res = await apiClient.post('/api/auth/facebook-login', { FBaccessToken: credentials }, {withCredentials:true})
      console.log("check res",res);
      if (res.data?.accessToken) {
        this.token = res.data.accessToken
        this.refreshtoken = res.data.refreshToken
        this.user = res.data.user
        console.log('user',this.user)

        localStorage.setItem('token', this.token)
        localStorage.setItem('refreshtoken', this.refreshtoken)
        localStorage.setItem('user', JSON.stringify(this.user))
      }
    },

    // Gọi API refresh token, chỉ cập nhật token
    async refreshToken(credentials) {
      console.log("check refresh",credentials);
      
      const refreshtoken = localStorage.getItem('refreshtoken')
      try {
        const res = await apiClient.post(
          '/api/auth/refresh-token',
          credentials,
          { withCredentials: true }
        )
        
        const newToken = res.data.accessToken || res.data.access_token;
        console.log('refresh token',newToken)
        if (newToken) {
          this.token = newToken;
          localStorage.setItem('token', newToken);
        } else {
          throw new Error('Không nhận được token mới');
        }
      } catch (err) {
        await this.logout(refreshtoken);
        throw err;
      }
    },

    // Khi app reload, gọi API lấy profile, cập nhật user và localStorage
    async loadUser() {
      const token = localStorage.getItem('token')
      const refreshtoken = localStorage.getItem('refreshtoken')
      if (!this.token) return
      if (!token) return

      try {
        const res = await apiClient.get('/api/auth/profile')
        this.user = res.data
        localStorage.setItem('user', JSON.stringify(this.user))
      } catch (err){
        console.warn('Token hết hạn hoặc lỗi xác thực:', err.response?.data)
        await this.refreshToken(refreshtoken)
      }
    },

    // Logout: xóa cả store và localStorage
    async logout(refreshtoken) {
      try {
        await apiClient.post('/api/auth/logout', refreshtoken, { withCredentials: true })
      } catch (e) {
        // ignore
      }
      this.token = ''
      this.user = null
      localStorage.removeItem('refreshtoken')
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
    

    async forgotPassword(useremail) {
      try {
        const res = await apiClient.post('/api/auth/forgot-password', { useremail })
        return res.data
      } catch (error) {
        console.error('Lỗi quên mật khẩu:', error)
        throw error
      }
    },

    //verify Token
    async verifyOTP(useremail, token) {
      try {
        const res = await apiClient.post('/api/auth/verify-OTP', { useremail, token })
        return res
      } catch (err) {
        console.error('Lỗi xác minh token:', err)
        return false
      }
    },

    //reset password
    async resetPassword(resetToken, newPassword) {
      try {
        const res = await apiClient.post('/api/auth/reset-password', { resetToken, newPassword })
        return res.data
      } catch (error) {
        console.error('Lỗi đặt lại mật khẩu:', error)
        throw error
      }
    },

    // Đăng ký tài khoản admin
    async registerAdmin(admin) {
      try {
        const payload = {
          username: admin.username,
          displayname: admin.displayname || admin.username,
          userpassword: admin.userpassword,
          useremail: admin.useremail,
          phonenumber: admin.phonenumber,
          birthday: admin.birthday,
          address: admin.address,
          userrole: admin.userrole,
          isactive: admin.isactive
        };
        console.log(payload);

        const response = await apiClient.post('/api/auth/admin/register', payload);
        // Xử lý khi đăng ký thành công
        console.log("Đăng ký admin thành công", response.data);
        // Có thể chuyển trang, hiển thị thông báo, lưu token...
      } catch (error) {
        if (error.response) {
          return Promise.reject(error.response.data.message);
        } else {
          console.error("Lỗi mạng:", error.message);
          alert("Không thể kết nối tới máy chủ.");
        }
      }
    },
  },
})
