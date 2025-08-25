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
          <input class="input-text" id="name" v-model="form.name" type="text" />
        </div>

        <div class="form-group">
          <label>Email</label>
          <p v-if="!isEmailEditing" class="static-text">
           {{ maskEmail(user.useremail) }} <a href="#"  @click.prevent="isEmailEditing = true">Thay Đổi</a>
          </p>
          <div v-else class="static-text change-input col-md-6">
            <input class="change-profile-input" type="text" placeholder="Nhập email mới" v-model="EditEmail"/>
            <a href="#"  @click.prevent="cancelEditEmail">huỷ</a>
          </div>
        </div>

        <div class="form-group">
          <label>Số điện thoại</label>
          <p v-if="!isPhoneEditing" class="static-text">
            {{ maskPhone(user.phonenumber) }} <a href="#"  @click.prevent="isPhoneEditing = true">Thay Đổi</a>
          </p>
          <div v-else class="static-text change-input col-md-6">
            <input class="change-profile-input" type="text" placeholder="Nhập số điện thoại mới" v-model="EditPhone"/>
            <a href="#"  @click.prevent="cancelEditPhone">huỷ</a>
          </div>
        </div>

        <div class="form-group gender">
          <label>Giới tính</label>
          <label class="gender-radio"><input type="radio" value="Nam" v-model="form.gender" /><span>Nam</span></label>
          <label class="gender-radio"><input type="radio" value="Nữ" v-model="form.gender" /><span>Nữ</span></label>
          <label class="gender-radio"><input type="radio" value="Khác" v-model="form.gender" /><span>Khác</span></label>
        </div>

        <div class="form-group dob">
          <label>Ngày sinh</label>
          <select v-model="form.day" class="input-text">
            <option disabled>Ngày</option>
            <option v-for="d in 31" :key="d">{{ d }}</option>
          </select>
          <select v-model="form.month" class="input-text">
            <option disabled>Tháng</option>
            <option v-for="m in 12" :key="m">{{ m }}</option>
          </select>
          <select v-model="form.year" class="input-text">
            <option disabled>Năm</option>
            <option v-for="y in years" :key="y">{{ y }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Địa chỉ</label>
          <div v-if="!isAddressEditing" class="static-text change-input col-md-12">
            <p >
            {{ user.address }}
            </p>
            <a href="#"  @click.prevent="isAddressEditing = true">Thay Đổi</a>
          </div>
          <div v-else class="static-text change-input">
            <input class="change-profile-input address-input" type="text" placeholder="Nhập địa chỉ mới" v-model="EditAddress"/>
            <a href="#"  @click.prevent="cancelEditAddress">huỷ</a>
          </div>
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
import { useUserStore } from '../store/user'
import { storeToRefs } from 'pinia'
import { getFullImageUrl } from '../utils/index'

const auth = useAuthStore()
const users = useUserStore()
const { user } = storeToRefs(auth)
const isEmailEditing = ref(false)
const isPhoneEditing = ref(false)
const isAddressEditing = ref(false)
const EditEmail = ref('')
const EditPhone = ref('')
const EditAddress = ref('')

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
  gender: user.value.gender,
  day: user.value.birthday ? new Date(user.value.birthday).getDate() : '',
  month: user.value.birthday ? new Date(user.value.birthday).getMonth() + 1 : '',
  year: user.value.birthday ? new Date(user.value.birthday).getFullYear() : '',
});

// danh sách năm
const years = Array.from({ length: 60 }, (_, i) => 2025 - i);

// avatar file nếu người dùng upload ảnh
const uploadedAvatar = ref(null);

const selectedFile = ref(null);

console.log(user.value);

// avatar URL (tự động cập nhật theo tên nếu chưa upload)
const avatarUrl = computed(() => {
  if (uploadedAvatar.value) {
    return uploadedAvatar.value;
  }
  if (user.value.avatar_url) {
    return getFullImageUrl(user.value.avatar_url);
  }
  const name = encodeURIComponent(form.name || 'A');
  return `https://ui-avatars.com/api/?name=${name}&background=ff8c8c&color=fff`;
});

// handle chọn ảnh
function uploadImage(e) {
  const file = e.target.files[0];
  const validTypes = ["image/jpeg", "image/png", "image/webp"];
  if (file && file.size < 1024 * 1024 && validTypes.includes(file.type)) {
    uploadedAvatar.value = URL.createObjectURL(file);
    selectedFile.value = file;
  } else {
    alert('Vui lòng chọn ảnh nhỏ hơn 1MB và đúng định dạng!');
  }
}

const cancelEditEmail = () => {
  isEmailEditing.value = false;
  EditEmail.value = '';
}
const cancelEditPhone = () => {
  isPhoneEditing.value = false;
  EditPhone.value = '';
}
const cancelEditAddress = () => {
  isAddressEditing.value = false;
  EditAddress.value = '';
}

// xử lý nút lưu
async function save() {
  try {
    const formData = new FormData();
    formData.append("displayname", form.name);
    formData.append("useremail", EditEmail.value || user.value.useremail);
    formData.append("gender", form.gender);
    formData.append("phonenumber", EditPhone.value || user.value.phonenumber);
    formData.append("birthday", `${form.year}-${form.month}-${form.day}`);
    formData.append("address", EditAddress.value || user.value.address);

    // chỉ thêm avatar nếu có file mới
    if (selectedFile.value) {
      console.log("Đã chọn file:", selectedFile.value);
      formData.append("avatar", selectedFile.value);
    }

    const updatedUser = await users.updateUser(user.value.id, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    await auth.loadUser();
    alert("Đã lưu hồ sơ thành công!");
    return updatedUser;
  } catch (err) {
    console.error("Lỗi lưu:", err);
    alert("Có lỗi xảy ra khi lưu!");
  }
}

// async function save() {
//   console.log('check avatar', uploadedAvatar.value);
//   const updatedUser = await users.updateUser(user.value.id, {
//     displayname: form.name,
//     useremail: EditEmail.value || user.value.useremail,
//     gender: form.gender,
//     phonenumber: EditPhone.value || user.value.userphonenumber,
//     birthday: `${form.year}-${form.month}-${form.day}`,
//     address: EditAddress.value || user.value.address,
//   });
//   await auth.loadUser();
//   alert('Đã lưu hồ sơ thành công!');
//   return updatedUser;
// }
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
  white-space: nowrap;
}

label {
  display: block;
  font-weight: bold;
  margin-bottom: 6px;
  font-size: 14px;
}

.input-text {
  width: 65%;
  padding: 6px 8px;
  font-size: 14px;
  /* border: 1px solid #ccc; */
  border-radius: 4px;
}

.static-text {
  font-size: 14px;
  color: #444;
  white-space: normal;     /* Cho phép xuống dòng */
  overflow: visible;       /* Không ẩn phần dư */
  text-overflow: unset;    /* Bỏ dấu ... */
  word-break: break-word;  /* Tự xuống dòng khi chữ dài */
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
.change-profile-input{
  background: transparent;
  outline: none;
  border: 1px solid #66da4300;
  border-bottom: 1px solid #1C82AD;
  padding: 5px;
}
.address-input{
  width: 300px;
}
.change-input{
  display: flex;
  flex-direction: row;
  align-items: center;
}

.change-input a {
  white-space: nowrap;
}
</style>
