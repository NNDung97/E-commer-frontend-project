<template>
  <div class="profile-container">
    <h2>Hồ Sơ Của Tôi</h2>
    <p class="desc">Quản lý thông tin hồ sơ để bảo mật tài khoản</p>

    <div class="form-wrapper">
      <!-- FORM TRÁI -->
      <div class="form-left">
        <div class="form-group">
          <label>Tên đăng nhập</label>
          <p class="static-text">{{ user.username }}</p>
        </div>

        <div class="form-group">
          <label for="name">Tên</label>
          <input id="name" v-model="form.name" type="text" />
        </div>

        <div class="form-group">
          <label>Email</label>
          <p class="static-text">
           {{ maskEmail(user.useremail) }} <a href="#">Thay Đổi</a>
          </p>
        </div>

        <div class="form-group">
          <label>Số điện thoại</label>
          <p class="static-text">
            {{ maskPhone(user.userphonenumber) }} <a href="#">Thay Đổi</a>
          </p>
        </div>

        <div class="form-group gender">
          <label>Giới tính</label>
          <label class="gender-radio"><input type="radio" value="Nam" v-model="form.gender" /><span>Nam</span></label>
          <label class="gender-radio"><input type="radio" value="Nữ" v-model="form.gender" /><span>Nữ</span></label>
          <label class="gender-radio"><input type="radio" value="Khác" v-model="form.gender" /><span>Khác</span></label>
        </div>

        <div class="form-group dob">
          <label>Ngày sinh</label>
          <select v-model="form.day">
            <option disabled>Ngày</option>
            <option v-for="d in 31" :key="d">{{ d }}</option>
          </select>
          <select v-model="form.month">
            <option disabled>Tháng</option>
            <option v-for="m in 12" :key="m">{{ m }}</option>
          </select>
          <select v-model="form.year">
            <option disabled>Năm</option>
            <option v-for="y in years" :key="y">{{ y }}</option>
          </select>
        </div>

        <button class="save-btn" @click="save">Lưu</button>
      </div>

      <!-- FORM PHẢI: AVATAR -->
      <div class="form-right">
        <img :src="avatarUrl" alt="avatar" class="avatar" />
        <input type="file" ref="fileInput" @change="uploadImage" class="file-input" />
        <button class="upload-btn" @click="$refs.fileInput.click()">Chọn Ảnh</button>
        <p class="file-note">Dung lượng tối đa 1MB<br />Định dạng: .JPEG, .PNG</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue';
import { useAuthStore } from '../store/auth'
import { storeToRefs } from 'pinia'

const auth = useAuthStore()
const { user } = storeToRefs(auth)
console.log(user)

const maskEmail = (email) => {
  const [local, domain] = email.split('@')
  if (local.length <= 2) return '*'.repeat(local.length) + '@' + domain

  const visible = local.slice(0, 2)
  const masked = '*'.repeat(local.length - 2)

  return visible + masked + '@' + domain
}

const maskPhone = (phone) => {
  if (!phone || typeof phone !== 'string') return ''
  const visibleDigits = 2
  const masked = '*'.repeat(phone.length - visibleDigits)
  const visible = phone.slice(-visibleDigits)
  return masked + visible
}

// form reactive
const form = reactive({
  name: user.value.displayname,
  gender: user.value.usergender,
  day: '',
  month: '',
  year: '',
});

// danh sách năm
const years = Array.from({ length: 60 }, (_, i) => 2025 - i);

// avatar file nếu người dùng upload ảnh
const uploadedAvatar = ref(null);

// avatar URL (tự động cập nhật theo tên nếu chưa upload)
const avatarUrl = computed(() => {
  if (uploadedAvatar.value) {
    return uploadedAvatar.value;
  }
  const name = encodeURIComponent(form.name || 'A');
  return `https://ui-avatars.com/api/?name=${name}&background=6a76d2&color=fff`;
});

// handle chọn ảnh
function uploadImage(e) {
  const file = e.target.files[0];
  if (file && file.size < 1024 * 1024) {
    uploadedAvatar.value = URL.createObjectURL(file);
  } else {
    alert('Vui lòng chọn ảnh nhỏ hơn 1MB và đúng định dạng!');
  }
}

// xử lý nút lưu
function save() {
  alert('Đã lưu hồ sơ thành công!');
  // xử lý lưu thực tế ở đây
}
</script>


<style scoped>
.profile-container {
  max-width: 800px;
  margin: 40px auto;
  font-family: Arial, sans-serif;
}

h2 {
  font-size: 20px;
  margin-bottom: 5px;
}

.desc {
  color: #888;
  font-size: 14px;
  margin-bottom: 20px;
}

.form-wrapper {
  display: flex;
  gap: 40px;
}

.form-left {
  flex: 1;
}

.form-right {
  width: 200px;
  text-align: center;
  display: flex;
  align-items: center;
  flex-direction: column;
}

.form-group {
    display: flex;
    flex-direction: row;
    align-items: baseline;
    margin-bottom: 20px;
}

.form-group label{
  margin-right: 20px;
}

label {
  display: block;
  font-weight: bold;
  margin-bottom: 6px;
  font-size: 14px;
}

input[type="text"],
select {
  width: 65%;
  padding: 6px 8px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.static-text {
  font-size: 14px;
  color: #444;
}

.static-text a {
  color: #0066cc;
  font-size: 13px;
  text-decoration: none;
}

.gender label {
  margin-right: 15px;
  font-weight: normal;
}

.dob select {
  width: 100px;
  margin-right: 10px;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-bottom: 10px;
  object-fit: cover;
  border: 2px solid #eee;
}

.upload-btn {
  padding: 6px 12px;
  margin: 20px;
  border: 1px solid #ccc;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  color: #444;
}

.file-input {
  display: none;
}

.file-note {
  font-size: 12px;
  color: #888;
  margin-top: 10px;
}

.save-btn {
  padding: 10px 20px;
  background-color: #ee4d2d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.save-btn:hover {
  background-color: #d8431c;
}

.gender-radio {
    display: flex;
    flex-direction: row;
    align-items: baseline;
    margin: 0 25px;
}
.gender-radio span {
    margin-left: 5px;
    font-weight: normal;
}
</style>
