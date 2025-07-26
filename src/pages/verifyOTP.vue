<template>
  <div class="layout">
    <header>
      <div class="navbar">
        <!-- Logo -->
        <router-link to="/" class="navbar-brand d-flex align-items-center ms-4">
          <img src="/images/logo.png" alt="CheeHouse" class="logo-img" />
        </router-link>
        <span>Đăng ký</span>
      </div>
    </header>
    <div class="content">
      <div class="otp-wrapper">
          <!-- <div class="progress-bar">
            <div class="step active">1</div>
            <div class="arrow"></div>
            <div class="step">2</div>
            <div class="arrow"></div>
            <div class="step">✔</div>
          </div>
          <p class="step-label">Xác minh số điện thoại → Tạo mật khẩu → Hoàn thành</p> -->

          <div class="otp-card">
            <h2>Nhập mã xác nhận</h2>
            <p class="subtitle">Mã xác thực sẽ được gửi qua email đến<br /><strong>{{ email }}</strong></p>

            <div class="otp-inputs">
              <input
                  v-for="(digit, index) in otp"
                  :key="index"
                  v-model="otp[index]"
                  maxlength="1"
                  @input="focusNext(index, $event)"
                  @paste="handlePaste"
              />
              <!-- <input class="w_Qhj0" type="tel" autocomplete="one-time-code" maxlength="6" value=""> -->
            </div>

            <div class="resend">
              <p>Bạn vẫn chưa nhận được? <a href="#" @click.prevent="resend">Gửi lại</a></p>
            </div>

            <button class="next-button" @click="submitOtp">KẾ TIẾP</button>
          </div>
      </div>
    </div>
    <footer>
      <Footer />
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router';
import Footer from '../layouts/Footer.vue'

const otp = ref(["", "", "", "", "", ""])
const route = useRoute()
const email = route.query.email

function handlePaste(event) {
  const paste = (event.clipboardData || window.Clipboard).getData('text');
  if (!/^\d+$/.test(paste)) return; // chỉ chấp nhận số

  const chars = paste.slice(0, 6).split('');
  chars.forEach((char, idx) => {
    otp.value[idx] = char;
  });

  // focus vào ô sau cùng (nếu có)
  setTimeout(() => {
    const inputs = document.querySelectorAll('.otp-inputs input');
    if (chars.length < inputs.length) {
      inputs[chars.length]?.focus();
    } else {
      inputs[inputs.length - 1]?.focus();
    }
  }, 0);

  event.preventDefault();
}

function focusNext(index, event) {
  const input = event.target
  if (input.value.length === 1 && index < otp.value.length - 1) {
    input.nextElementSibling?.focus()
  }
}

function submitOtp() {
  const code = otp.value.join('')
  alert(`OTP đã nhập: ${code}`)
}

function resend() {
  alert('Đã gửi lại mã OTP')
}
</script>

<style scoped>
.navbar{
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: row;
  justify-content: start;
  gap: 20px;
  padding-left: 15vw;
}
.logo-img {
  width: 65px;
  height: auto;
  display: block;
}

.otp-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 50px 0;
  font-family: Arial, sans-serif;
}

.progress-bar {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.step {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: #ddd;
  color: #fff;
  text-align: center;
  line-height: 24px;
  font-weight: bold;
}

.step.active {
  background-color: #00bfa5;
}

.arrow {
  width: 30px;
  height: 2px;
  background-color: #ccc;
  margin: 0 8px;
}

.step-label {
  font-size: 14px;
  color: #777;
  margin-bottom: 20px;
}

.otp-card {
  width: 360px;
  padding: 24px;
  border: 1px solid #eee;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  text-align: center;
}

.otp-card h2 {
  margin-bottom: 10px;
  font-size: 18px;
}

.subtitle {
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
}

.otp-inputs {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.otp-inputs input {
  width: 40px;
  height: 40px;
  font-size: 1em;
  text-align: center;
  border: none;
  background: transparent;
  border-bottom: 1px solid #4b4b4b;
  border-radius: 2px;
}

.otp-inputs input:focus {
  outline: none;
  border-color: #00bfa5;
}

.resend {
  font-size: 13px;
  color: #777;
  margin-bottom: 20px;
}

.resend a {
  color: #007bff;
  text-decoration: none;
  margin: 0 4px;
}

.next-button {
  width: 100%;
  padding: 12px;
  background-color: #f45b49;
  border: none;
  border-radius: 4px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  font-size: 14px;
}

.next-button:hover {
  background-color: #e03e2f;
}
</style>
