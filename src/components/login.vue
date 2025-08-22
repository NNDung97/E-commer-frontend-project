<template>
  <div class="modal-backdrop" @click.self="close">
    <div class="modal-container">
      <!-- Nút đóng và tabs -->
      <button class="close-btn" @click="close">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <div class="auth-tabs-line">
        <button
          :class="{ active: currentTab === 'login' }"
          @click="currentTab = 'login'"
        >
          Đăng nhập
        </button>
        <button
          :class="{ active: currentTab === 'register' }"
          @click="currentTab = 'register'"
        >
          Đăng ký
        </button>
      </div>

      <!-- Transition giữa login/register -->
      <transition :name="transitionName" mode="out-in">
        <!-- LOGIN -->
        <div v-if="currentTab === 'login'" class="modal-content">
          <input
            v-model="email"
            type="email"
            placeholder="Email hoặc Tên đăng nhập"
          />
          <div class="input-password-wrapper">
            <input
              v-model="password"
              :type="loginShowPassword ? 'text' : 'password'"
              placeholder="Mật khẩu"
            />
            <button
              type="button"
              class="toggle-btn"
              @click="loginShowPassword = !loginShowPassword"
            >
              <i
                :class="loginShowPassword
                  ? 'fa-solid fa-eye'
                  : 'fa-solid fa-eye-slash'"
              ></i>
            </button>
          </div>
          <router-link
            to="/forgot-password"
            class="text-blue-500 hover:underline"
          >
            Quên mật khẩu?
          </router-link>
          <button class="auth-btn" @click="login">Đăng nhập</button>
          <p v-if="loginError" class="error-message">{{ loginError }}</p>

          <div class="divider"><span>Hoặc</span></div>
          <div class="oauth-login">
            <GoogleLogin :callback="callback" />
            <!-- <button class="oauth-login-btn" @click="loginWithFacebook">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
                alt="Facebook"
              />
              Đăng nhập với Facebook
            </button> -->
          </div>
        </div>

        <!-- REGISTER -->
        <div v-else>
          <div class="modal-content">
          <input v-model="name" type="text" placeholder="Họ tên" />
          <p class="register-error">{{ nameerrmsg }}</p>
          <input v-model="email" type="email" placeholder="Email" />
          <p class="register-error">{{ emailerrmsg }}</p>
          <div class="input-password-wrapper">
            <input
              v-model="registerpassword"
              :type="registerShowPassword ? 'text' : 'password'"
              placeholder="Mật khẩu"
            />
            <button
              type="button"
              class="toggle-btn"
              @click="registerShowPassword = !registerShowPassword"
            >
              <i
                :class="registerShowPassword
                  ? 'fa-solid fa-eye'
                  : 'fa-solid fa-eye-slash'"
              ></i>
            </button>
          </div>
          <p class="register-error">{{  }}</p>
          <div class="input-password-wrapper">
            <input
              v-model="confirmPassword"
              :type="confirmRegShowPassword ? 'text' : 'password'"
              placeholder="Xác nhận mật khẩu"
            />
            <button
              type="button"
              class="toggle-btn"
              @click="confirmRegShowPassword = !confirmRegShowPassword"
            >
              <i
                :class="confirmRegShowPassword
                  ? 'fa-solid fa-eye'
                  : 'fa-solid fa-eye-slash'"
              ></i>
            </button>
          </div>
          <p class="register-error">{{ passworderrmsg }}</p>
          <button class="auth-btn" @click="register">Đăng ký</button>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits,watch, onMounted, onBeforeUnmount } from 'vue'
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const currentTab = ref('login')
const router = useRouter();
const nameerrmsg = ref('')
const emailerrmsg = ref('')
const passworderrmsg = ref('')

const transitionName = ref('slide-left') // mặc định
const user = ref(null);

watch(currentTab, (newTab, oldTab) => {
  if (newTab === 'login' && oldTab === 'register') {
    transitionName.value = 'slide-right'
  } else if (newTab === 'register' && oldTab === 'login') {
    transitionName.value = 'slide-left'
  }
})

onMounted(() => {
  document.body.style.overflow = 'hidden'
})

// onMounted(() => {
//   // Khởi tạo Facebook SDK
//   window.fbAsyncInit = function () {
//     FB.init({
//       appId: "999675040396321", // 🔑 thay bằng App ID thật
//       cookie: true,
//       xfbml: true,
//       version: "v20.0",
//     });
//   };

//   // Nạp script SDK của Facebook
//   (function (d, s, id) {
//     let js,
//       fjs = d.getElementsByTagName(s)[0];
//     if (d.getElementById(id)) return;
//     js = d.createElement(s);
//     js.id = id;
//     js.src = "https://connect.facebook.net/en_US/sdk.js";
//     fjs.parentNode.insertBefore(js, fjs);
//   })(document, "script", "facebook-jssdk");
// });

// function loginWithFacebook() {
//   FB.login(
//     (response) => {
//       if (response.authResponse) {
//         FB.api("/me", { fields: "id,name,email,picture" }, (profile) => {
//           user.value = profile;
//           console.log("User profile:", profile);

//           // 👉 Nếu cần backend thì gửi accessToken về server:
//           // axios.post("/api/auth/facebook", { token: response.authResponse.accessToken })
//         });
//       } else {
//         console.log("Login bị huỷ hoặc không được cấp quyền.");
//       }
//     },
//     { scope: "public_profile,email" }
//   );
// }

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})

const emit = defineEmits(['close'])

const name = ref('')
const email = ref('')
const password = ref('')
const registerpassword = ref('')
const confirmPassword = ref('')
const loginShowPassword = ref(false)
const registerShowPassword = ref(false)
const confirmRegShowPassword = ref(false)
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

const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  return regex.test(email)
}

const validateRegister = () => {
  console.log(registerpassword.value?.trim().length)
   let valid = true
  passworderrmsg.value = ''
  emailerrmsg.value = ''
  nameerrmsg.value = ''
  if (!name.value?.trim())
  {
    nameerrmsg.value = 'Tên người dùng không được để trống.'
    valid = false
  }
  if(!isValidEmail(email.value))
  {
    emailerrmsg.value = 'Email không đúng định dạng.'
    valid = false
  }
  if (registerpassword.value?.trim().length < 6 || registerpassword.value?.trim().includes(' ')) {
    passworderrmsg.value = 'Mật khẩu phải dài hơn 6 ký tự và không chứa khoảng trắng.'
    valid = false
  }
  if (!registerpassword.value?.trim() || !confirmPassword.value?.trim()) 
  {
  passworderrmsg.value = 'Mật khẩu hoặc xác nhận mật khẩu không được để trống!'
  valid = false
  }

  if (registerpassword.value !== confirmPassword.value) {
    passworderrmsg.value = 'Xác nhận mật khẩu phải khớp với mật khẩu!'
    valid = false
  }
  return valid
}

const register = async () => {
  if (!validateRegister()) {
    return
  }
  try {
    console.log(name.value, email.value, registerpassword.value)
     const user = {
      name: name.value,
      email: email.value,
      password: registerpassword.value
    };
    await authStore.register(user)
    router.push({ path: '/verify', query: { email: email.value } })
  } catch (err) {
    alert(err)
  }
}

const callback = async (response) => {
  console.log('[Callback] Google Login Response:', response);
  if (response.credential) {
    handleLogin(response)
  } else {
    handleError(new Error('Không có thông tin đăng nhập từ Google'))
  }
}

const handleLogin = async (response) => {
   try {
    if (authStore.token) {
      console.log('Đã đăng nhập rồi, bỏ qua.')
      return
    }
    console.log('✅ GOOGLE LOGIN RESPONSE:', response)
    await authStore.loginwithgoogle(response.credential)
    emit('close')
    return
  } catch (err) {
    console.error('Lỗi xử lý response:', err)
    alert('Đăng nhập thất bại. Vui lòng thử lại sau.')
  }
}

const handleError = (err) => {
  console.error('Google login thất bại', err)
  emit('close')
  throw err
}

const props = defineProps({
  visible: Boolean
})

const close = () => emit('close')
</script>


<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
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
 justify-content: flex-start;
 gap: 8em;
 width: 100%;
 padding: 8px 10px;
 margin: 10px;
 font-size: 0.85em;
 font-weight: 500;
 border-radius: 4px;
 border: 1px solid #ddd;
 background-color: white;
 color: #444;
 cursor: pointer;
 transition: all 0.3s ease;
 box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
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
  margin: 3.2rem auto 0;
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

.register-error{
  height: 20px;
  font-size: 14px;
  color: #dc2626;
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
@media (max-width: 480px) {
  .modal-content {
    width: 100%;
    padding: 1rem;
  }
  .modal-container{
    width: 94%;
    height: auto;
    padding: 1rem;
  }
  .close-btn{
    padding: 0 15px;
  }
}
</style>