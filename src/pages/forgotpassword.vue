<template>
  <div class="container d-flex align-items-center justify-content-center min-vh-100">
    <div class="card shadow-lg p-4 rounded-4" style="max-width: 720px; width: 100%;">
      
      <!-- Header -->
      <div class="text-center mb-4">
        <h4 class="mt-3 fw-bold">
          <span v-if="step===1">Quên mật khẩu</span>
          <span v-else-if="step===2">Xác nhận OTP</span>
          <span v-else>Đặt lại mật khẩu</span>
        </h4>
        <p class="text-muted small mb-0">
          <span v-if="step===1">Nhập email đã đăng ký để nhận OTP</span>
          <span v-else-if="step===2">Nhập mã OTP vừa gửi để xác nhận</span>
          <span v-else>Đặt mật khẩu mới cho tài khoản</span>
        </p>
      </div>

      <!-- Step 1: nhập email/sđt -->
      <form v-if="step===1" @submit.prevent="sendOtp">
        <div class="w-100 mb-3">
          <label class="form-label">Email</label>
          <input type="text" v-model="identifier" class="form-control" placeholder="you@example.com" required>
        </div>
        <button type="submit" class="btn btn-primary w-100" :disabled="loading">
          <span v-if="!loading">Gửi OTP</span>
          <span v-else>Đang gửi...</span>
        </button>
      </form>

        <!-- Step 2: Nhập OTP -->
        <form v-else-if="step===2" @submit.prevent="verifyOtp">
        <div class="mb-3 text-center">
            <label class="form-label">Nhập mã OTP</label>
            <div class="d-flex justify-content-center gap-2">
            <input v-for="(digit, index) in otpDigits"
                    :key="index"
                    type="text"
                    maxlength="1"
                    class="form-control text-center fs-4 fw-bold otp-input"
                    v-model="otpDigits[index]"
                    @input="handleInput($event, index)"
                    @keydown.backspace="handleBackspace($event, index)"
                    @paste="handlePaste($event)" />
            </div>
        </div>

        <!-- Đếm ngược -->
        <div class="text-center mb-3">
            <small v-if="countdown > 0">
            OTP sẽ hết hạn sau <b>{{ countdown }}s</b>
            </small>
            <small v-else class="text-danger fw-bold">
            OTP đã hết hạn. Vui lòng gửi lại.
            </small>
        </div>

        <button type="submit" class="btn btn-primary w-100" :disabled="loading || countdown<=0">
            <span v-if="!loading">Xác nhận OTP</span>
            <span v-else>Đang xác nhận...</span>
        </button>

        <div class="text-center mt-3">
            <button type="button"
                    class="btn btn-link p-0"
                    @click="resendOtp"
                    :disabled="countdown>0">
            Gửi lại OTP
            </button>
        </div>
        </form>

      <!-- Step 3: reset password -->
      <form v-else @submit.prevent="resetPassword">
        <div class="mb-3">
          <label class="form-label">Mật khẩu mới</label>
          <input :type="showPassword ? 'text' : 'password'" v-model="password" class="form-control" required minlength="8">
        </div>
        <div class="mb-3">
          <label class="form-label">Xác nhận mật khẩu</label>
          <input :type="showPassword ? 'text' : 'password'" v-model="confirm" class="form-control" required>
        </div>
        <div class="form-check mb-3">
          <input type="checkbox" class="form-check-input" v-model="showPassword" id="showPass">
          <label for="showPass" class="form-check-label">Hiện mật khẩu</label>
        </div>
        <button type="submit" class="btn btn-primary w-100" :disabled="loading">
          <span v-if="!loading">Cập nhật mật khẩu</span>
          <span v-else>Đang cập nhật...</span>
        </button>
      </form>

      <!-- Thông báo -->
      <div v-if="successMessage" class="alert alert-success mt-3 p-2 small">{{ successMessage }}</div>
      <div v-if="serverError" class="alert alert-danger mt-3 p-2 small">{{ serverError }}</div>

      <!-- Back to login -->
      <div class="text-center mt-3">
        <RouterLink to="/" class="small text-decoration-none">← Quay lại trang chủ</RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '../store/auth'

const authStore = useAuthStore()

const step = ref(1)
const loading = ref(false)
const successMessage = ref('')
const serverError = ref('')

const identifier = ref('')
const otp = ref('')
const email = ref('')
const token = ref('')
const password = ref('')
const confirm = ref('')
const showPassword = ref(false)

const otpDigits = ref(["", "", "", "", "", ""])
const countdown = ref(90) // 90 giây
let timer = null

onMounted(() => startCountdown())
onBeforeUnmount(() => clearInterval(timer))

function startCountdown() {
  clearInterval(timer)
  countdown.value = 90
  timer = setInterval(() => {
    if (countdown.value > 0) {
      countdown.value--
    } else {
      clearInterval(timer)
    }
  }, 1000)
}

function handleInput(event, index) {
  const value = event.target.value.replace(/\D/g, "") // chỉ cho số
  otpDigits.value[index] = value

  // Nếu nhập số thì tự chuyển qua ô tiếp theo
  if (value && index < otpDigits.value.length - 1) {
    event.target.nextElementSibling?.focus()
  }
}

function handleBackspace(event, index) {
  if (!otpDigits.value[index] && index > 0) {
    otpDigits.value[index - 1] = ""
    event.target.previousElementSibling?.focus()
  }
}

function handlePaste(event) {
  event.preventDefault()
  const paste = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6)
  paste.split("").forEach((digit, i) => {
    otpDigits.value[i] = digit
  })
  // focus vào ô cuối cùng có dữ liệu
  const lastFilled = Math.min(paste.length - 1, otpDigits.value.length - 1)
  document.querySelectorAll(".otp-input")[lastFilled]?.focus()
}

async function sendOtp() {
  loading.value = true
  successMessage.value = ''
  serverError.value = ''
  try {
    email.value = identifier.value
    await authStore.forgotPassword(email.value)
    successMessage.value = 'OTP đã được gửi. Vui lòng kiểm tra email hoặc SMS.'
    step.value = 2
    startCountdown()
  } catch (err) {
    serverError.value = err?.response?.data?.message || 'Không thể gửi OTP.'
  } finally {
    loading.value = false
  }
}

async function resendOtp() {
  try {
    await authStore.forgotPassword(email.value)
    successMessage.value = 'OTP đã được gửi lại. Vui lòng kiểm tra email hoặc SMS.'
    otpDigits.value = ["", "", "", "", "", ""]
    startCountdown()
  } catch (err) {
    serverError.value = "Không gửi lại OTP được."
  }
}

async function verifyOtp() {
  loading.value = true
  serverError.value = ""
  successMessage.value = ""

  try {
    const otpCode = otpDigits.value.join("")
    const res = await authStore.verifyOTP(email.value, otpCode)
    console.log("Xác thực OTP:", res)
    token.value = res.data.resetToken
    successMessage.value = "Xác nhận OTP thành công. Vui lòng đặt lại mật khẩu."
    step.value = 3
  } catch (err) {
    serverError.value = err?.response?.data?.message || "OTP không hợp lệ hoặc đã hết hạn."
  } finally {
    loading.value = false
  }
}

async function resetPassword() {
  if (password.value !== confirm.value) {
    serverError.value = 'Mật khẩu không khớp'
    return
  }
  loading.value = true
  successMessage.value = ''
  serverError.value = ''
  try {
    await authStore.resetPassword(token.value, password.value)
    successMessage.value = 'Đổi mật khẩu thành công. Hãy đăng nhập lại.'
  } catch (err) {
    serverError.value = err?.response?.data?.message || 'Không thể đặt lại mật khẩu.'
  } finally {
    loading.value = false
  }
}
</script>
