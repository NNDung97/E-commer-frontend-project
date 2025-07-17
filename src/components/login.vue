<template>
  <div class="modal-backdrop" @click.self="close">
    <div class="modal-container">
      <button class="close-btn" @click="close"><i class="fa-solid fa-xmark"></i></button>
      <div class="auth-tabs-line">
        <button :class="{active: currentTab === 'login'}" @click="currentTab = 'login'">Đăng nhập</button>
        <button :class="{active: currentTab === 'register'}" @click="currentTab = 'register'">Đăng ký</button>
      </div>
      <transition :name=transitionName mode="out-in">
        <div v-if="currentTab === 'login'">
          <div class="modal-content">
            <input v-model="email" type="email" placeholder="Tên người dùng hoặc Email" />
            <div class="input-password-wrapper">
              <input v-model="password"  :type="loginshowPassword ? 'text' : 'password'" placeholder="Mật khẩu" />
              <button type="button" class="toggle-btn" @click="loginshowPassword = !loginshowPassword">
                <i :class="loginshowPassword ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash'"></i>
              </button>
            </div>
            <div><router-link to="/forgot-password" class="text-blue-500 hover:underline">Quên mật khẩu?</router-link></div>
            <button class="auth-btn" @click="login">Đăng nhập</button>
            <p v-if="loginError" class="error-message">{{ loginError }}</p>
          </div>
          <div class="divider"><span>Hoặc</span></div>
          <div class="Oauth-method">
            <button class="oauth-login-btn" @click="loginWithGoogle"><img src="https://developers.google.com/identity/images/g-logo.png" alt="Google" />Đăng nhập với Google</button>
            <button class="oauth-login-btn"><img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" alt="Facebook" />Đăng nhập với Facebook</button>
          </div>
        </div>
        
        <div v-else class="modal-content">
          <input v-model="name" type="text" placeholder="Họ tên" />
          <input v-model="email" type="email" placeholder="Email" />
          <div class="input-password-wrapper">
            <input v-model="password" :type="registershowPassword ? 'text' : 'password'" placeholder="Mật khẩu" />
            <button type="button" class="toggle-btn" @click="registershowPassword = !registershowPassword">
                <i :class="registershowPassword ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash'"></i>
            </button>
          </div>
          <div class="input-password-wrapper">
            <input v-model="confirmPassword" :type="confirmregshowPassword ? 'text' : 'password'" placeholder="Xác nhận mật khẩu" />
            <button type="button" class="toggle-btn" @click="confirmregshowPassword = !confirmregshowPassword">
                <i :class="confirmregshowPassword ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash'"></i>
            </button>
          </div>
          <button class="auth-btn" @click="register">Đăng ký</button>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits,watch } from 'vue'
import { useAuthStore } from '../store/auth'

const authStore = useAuthStore()
const currentTab = ref('login')

const transitionName = ref('slide-left') // mặc định

watch(currentTab, (newTab, oldTab) => {
  if (newTab === 'login' && oldTab === 'register') {
    transitionName.value = 'slide-right'
  } else if (newTab === 'register' && oldTab === 'login') {
    transitionName.value = 'slide-left'
  }
})

const emit = defineEmits(['close'])

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loginshowPassword = ref(false)
const registershowPassword = ref(false)
const confirmregshowPassword = ref(false)
const loginError = ref('')

const login = async () => {
  loginError.value = ''
  try {
    const rs = await authStore.login({
      usernameoremail: email.value,   
      userpassword:   password.value,
    })
    emit('close')
  } catch (error) {
    console.error('Login failed:', error)
     if (!error.response) {
      loginError.value = 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra mạng hoặc thử lại sau.'
    } else if (error.response.status === 401) {
      loginError.value = 'Email hoặc mật khẩu không chính xác.'
    } else {
      loginError.value = 'Đã xảy ra lỗi. Vui lòng thử lại sau.'
    }
  }
}

const register = async () => {
  if (password.value !== confirmPassword.value) {
    return alert('Mật khẩu và xác nhận mật khẩu phải khớp.')
  }
  try {
    await api.post('/auth/register', {
      username:     name.value,
      useremail:    email.value,
      userpassword: password.value,
    })
    // bạn có thể tự động login hoặc chuyển về tab login
    currentTab.value = 'login'
    alert('Đăng ký thành công. Hãy đăng nhập.')
  } catch (err) {
    console.error(err)
    alert('Đăng ký thất bại. Vui lòng thử lại.')
  }
}

// const handleLogin = (response) => {
//   console.log('Google Login response:', response)
//   try {
//     // const credential = response.credential
//     // console.log('Google Token:', credential)

//     // Gửi token về backend xác thực
//     // const res = await axios.post('http://localhost:3000/api/auth/google', {
//     //   token: credential,
//     // })

//     // const { accessToken, user } = res.data
//     // console.log('Đăng nhập thành công:', user)

//     // localStorage.setItem('token', accessToken)
//   } catch (err) {
//     console.error('Lỗi đăng nhập:', err)
//   }
// }

const callback = (response) => {
  console.log('Google Login response:', response)
  if (response.credential) {
    handleLogin(response)
  } else {
    handleError(new Error('Không có thông tin đăng nhập từ Google'))
  }
}

const handleLogin = (response) => {
   try {
    console.log('✅ GOOGLE LOGIN RESPONSE:', response)
  } catch (err) {
    console.error('Lỗi xử lý response:', err)
  }
}

const handleError = (err) => {
  console.error('Google login thất bại', err)
}

const close = () => emit('close')
</script>

<template>
  <div class="modal-backdrop" @click.self="close">
    <div class="modal-container">
      <button class="close-btn" @click="close"><i class="fa-solid fa-xmark"></i></button>
      <div class="auth-tabs-line">
        <button :class="{active: currentTab === 'login'}" @click="currentTab = 'login'">Đăng nhập</button>
        <button :class="{active: currentTab === 'register'}" @click="currentTab = 'register'">Đăng ký</button>
      </div>
      <transition :name=transitionName mode="out-in">
        <div v-if="currentTab === 'login'">
          <div class="modal-content">
            <input v-model="email" type="email" placeholder="Tên người dùng hoặc Email" />
            <div class="input-password-wrapper">
              <input v-model="password"  :type="loginshowPassword ? 'text' : 'password'" placeholder="Mật khẩu" />
              <button type="button" class="toggle-btn" @click="loginshowPassword = !loginshowPassword">
                <i :class="loginshowPassword ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash'"></i>
              </button>
            </div>
            <div><router-link to="/forgot-password" class="text-blue-500 hover:underline">Quên mật khẩu?</router-link></div>
            <button class="auth-btn" @click="login">Đăng nhập</button>
            <p v-if="loginError" class="error-message">{{ loginError }}</p>
          </div>
        </div>
        
        <div v-else class="modal-content">
          <input v-model="name" type="text" placeholder="Họ tên" />
          <input v-model="email" type="email" placeholder="Email" />
          <div class="input-password-wrapper">
            <input v-model="password" :type="registershowPassword ? 'text' : 'password'" placeholder="Mật khẩu" />
            <button type="button" class="toggle-btn" @click="registershowPassword = !registershowPassword">
                <i :class="registershowPassword ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash'"></i>
            </button>
          </div>
          <div class="input-password-wrapper">
            <input v-model="confirmPassword" :type="confirmregshowPassword ? 'text' : 'password'" placeholder="Xác nhận mật khẩu" />
            <button type="button" class="toggle-btn" @click="confirmregshowPassword = !confirmregshowPassword">
                <i :class="confirmregshowPassword ? 'fa-solid fa-eye' : 'fa-solid fa-eye-slash'"></i>
            </button>
          </div>
          <button class="auth-btn" @click="register">Đăng ký</button>
        </div>
      </transition>
      <div v-if="currentTab === 'login'" class="Oauth-method">
        <div class="divider"><span>Hoặc</span></div>
        <div class="Oauth-method">
          <div class="oauth-login">
              <GoogleLogin :callback="callback"/>
              <button class="oauth-login-btn"><img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" alt="Facebook" />Đăng nhập với Facebook</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.auth-tabs-line {
  display: flex;
  border-bottom: 1px solid #e5e7eb; /* Light gray line */
  margin-bottom: 1rem;
  margin-top: 2rem;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 1.5rem 0;
  color: #999;
  font-size: 0.9rem;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #ddd;
}

.divider::before {
  margin-right: 0.75em;
}
.divider::after {
  margin-left: 0.75em;
}

.Oauth-method{
  display: flex;
  flex-direction: column;
}

.oauth-login-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 10px 16px;
  margin: 10px;
  font-size: 15px;
  font-weight: 500;
  border-radius: 8px;
  border: 1px solid #ddd;
  background-color: white;
  color: #444;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  text-transform: none;
}

.oauth-login-btn img {
  width: 20px;
  height: 20px;
}

.oauth-login-btn:hover {
  background-color: #f5f5f5;
  box-shadow: 0 4px 10px rgba(0,0,0,0.08);
}

.oauth-login-btn:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.5);
}
.auth-tabs-line button {
  flex: 1;
  text-align: center;
  padding: 1rem;
  font-weight: 500;
  font-size: 1rem;
  border: none;
  background: transparent;
  cursor: pointer;
  color: #111;
  position: relative;
  transition: all 0.3s ease;
}

.auth-tabs-line button:hover {
  color: #2563eb; /* Blue on hover */
}

.auth-tabs-line button.active {
  color: #2563eb; /* Blue */
  font-weight: 600;
}

.auth-tabs-line button.active::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 20%;
  width: 60%;
  height: 2px;
  background-color: #2563eb;
  transition: width 0.3s ease;
}
.modal-container{
  position: relative;
  background: white;
  padding: 2rem;
  border-radius: 16px;
  height: 700px;
}
.modal-content {
  position: relative;
  background: white;
  width: 500px;
  padding: 2rem;
  margin-bottom: 1.5rem;
  border-radius: 16px;
  min-width: 300px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}
.modal-content input {
  display: block;
  width: 100%;
  padding: 10px;
  margin: 0.5rem 0;
  border-radius: 8px;
  border: 1px solid #ccc;
}
.auth-btn {
  margin: 1.6rem auto 0;
  padding: auto 10px;
  width: 100%;
  border: none;
  background-color: #f87171;
  color: white;
  border-radius: 8px;
  cursor: pointer;
}
.close-btn {
  position: absolute;
  font-size: 1.5rem;
  top: 10px;
  right: 0px;
  background: transparent;
  color: #333;
  cursor: pointer;
  border: none;
}
.close-btn:hover {
  color: red;
}

/* Slide từ phải sang trái (login → register) */
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.4s ease;
  position: relative;
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

/* Slide từ trái sang phải (register → login) */
.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}
.slide-right-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
/* mắt trong ô password */
.input-password-wrapper {
  position: relative;
  width: 100%;
}

.input-password-wrapper input {
  width: 100%;
  padding-right: 40px; /* chừa chỗ cho icon */
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
}

.toggle-btn {
  position: absolute;
  top: 50%;
  right: 10px;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #666;
  font-size: 1rem;
  padding: 0 10px;
}
.error-message {
  color: #dc2626;
  margin-top: 1.6rem;
  padding: 20px 10px 0;
  text-align: center;
  font-size: 0.9rem;
}

.Oauth-method{
  animation: scale-in 2s ease;
}

@keyframes scale-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.oauth-login {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.g-btn-wrapper {
  width: 100%;
}
</style>