<template>
  <div class="admin-login">
    <div class="login-card">
      <div class="logo">ADMIN PORTAL</div>
      <h2>Đăng nhập Quản trị viên</h2>

      <form @submit.prevent="handleLogin">
        <!-- Email -->
        <div class="form-group">
          <input
            type="text"
            v-model="email"
            placeholder="Email hoặc tên đăng nhập"
            required
          />
        </div>

        <!-- Password -->
        <div class="form-group password">
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="password"
            placeholder="Mật khẩu"
            required
          />
          <span class="toggle" @click="showPassword = !showPassword">
              <i
                :class="showPassword
                  ? 'fa-solid fa-eye'
                  : 'fa-solid fa-eye-slash'"
              ></i>
          </span>
        </div>
        <p v-if="loginError" class="error-message">{{ loginError }}</p>

        <!-- Options -->
        <div class="form-options">
          <label>
            <input type="checkbox" v-model="remember" />
          </label>
          <span>Ghi nhớ đăng nhập</span>
        </div>

        <!-- Submit -->
        <button type="submit" class="btn-login">Đăng nhập</button>
      </form>

      <!-- Links -->
      <div class="links">
        <a href="#">Quên mật khẩu?</a>
        <a href="#">Liên hệ support?</a>
      </div>

      <!-- Footer -->
      <p class="footer-text">
        Chỉ dành cho quản trị viên. Mọi truy cập đều được ghi lại.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter();

const email = ref("");
const password = ref("");
const remember = ref(false);
const showPassword = ref(false);
const loginError = ref('')

const handleLogin = async () => {
  loginError.value = ''
  try {
    const rs = await authStore.login({
      usernameoremail: email.value,   
      userpassword:   password.value,
    })
    router.push({ path: '/admin' })
  } catch (error) {
     if (!error.response) {
      loginError.value = 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra mạng hoặc thử lại sau.'
    } else if (error.response.status === 401) {
      loginError.value = 'Email hoặc mật khẩu không chính xác.'
    } else {
      loginError.value = 'Đã xảy ra lỗi. Vui lòng thử lại sau.'
    }
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');

.admin-login {
  background: #fadada;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Poppins', sans-serif;
  position: relative;
  overflow: hidden;
}

/* Wave background */
.admin-login::before {
  content: "";
  position: absolute;
  inset: 0;
  background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg"><path fill="%23f89cb0" fill-opacity="0.2" d="M0,160L80,149.3C160,139,320,117,480,122.7C640,128,800,160,960,165.3C1120,171,1280,149,1360,138.7L1440,128V320H1360C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320H0Z"></path></svg>')
    no-repeat bottom/cover;
  z-index: 1;
}

/* Login card */
.login-card {
  background: #fff;
  padding: 2rem;
  border-radius: 14px;
  width: 450px;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  text-align: center;
  position: relative;
  z-index: 2;
}

.logo {
  color: #e84870;
  font-weight: 600;
  font-size: 20px;
  margin-bottom: 1rem;
}

h2 {
  color: #333;
  font-size: 18px;
  margin-bottom: 1.5rem;
}

/* Form group */
.form-group {
    width: 100%;
  position: relative;
  margin-bottom: 1rem;
}

input[type="text"],
input[type="password"] {
  width: 100%;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 14px;
  outline: none;
}

input:focus {
  border-color: #e84870;
}

/* Icon toggle password */
.password .toggle {
  position: absolute;
  right: 10px;
  cursor: pointer;
  font-size: 14px;
  align-self: anchor-center;
}

/* Options */
.form-options {
  display: flex;
  justify-content: flex-start;
    align-items: center;
    gap: 10px;
  font-size: 13px;
  margin-bottom: 1rem;
  color: #555;
}

/* Button login */
.btn-login {
  background: #e84870;
  color: #fff;
  border: none;
  width: 100%;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  font-size: 15px;
  transition: background 0.3s;
}

.btn-login:hover {
  background: #d33c64;
}

/* Links dưới */
.links {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-top: 1rem;
}

.links a {
  color: #e84870;
  text-decoration: none;
}

.links a:hover {
  text-decoration: underline;
}

/* Footer text */
.footer-text {
  color: #777;
  font-size: 12px;
  margin-top: 1rem;
}
</style>
