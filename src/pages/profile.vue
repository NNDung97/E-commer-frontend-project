<template>
    <div class="layout">
        <!-- <TopHeader /> -->
        <NavBar />
        <div class="content container mt-5">
            <div class="row">
                <div class="profile-sidebar col-md-4">
                    <ul>
                        <li :class="{ active: currentTab === 'profile' }" @click="currentTab = 'profile'" class="user-item">
                            <img
                                class="avatar"
                                :src="avatarUrl"
                                alt="avatar"
                            />
                            <div class="user-info">
                                <div class="username">{{ displayName }}</div>
                                <div class="edit-profile">
                                <i class="icon">✏️</i>
                                <span>Sửa Hồ Sơ</span>
                                </div>
                            </div>    
                        </li>
                        <li :class="{ active: currentTab === 'donmua' }" @click="currentTab = 'donmua'">
                            📦 <span>Đơn Mua</span>
                        </li>
                        <li :class="{ active: currentTab === 'khovoucher' }" @click="currentTab = 'khovoucher'">
                            🎟️ <span>Kho Voucher</span>
                        </li>
                        <!-- Thêm tab khác tùy nhu cầu -->
                    </ul>
                </div>
                <transition name="fade" mode="out-in">
                    <component :is="currentComponent" class="col-md-8" />
                </transition>
                <!-- <div class="col-md-8">
                    <div v-if="currentTab === 'profile'">
                        <Myprofile />
                    </div>
                    <div v-if="currentTab === 'donmua'">
                        <Orders />
                    </div>
                    <div v-if="currentTab === 'khovoucher'">
                        <MyVoucher />
                    </div>
                </div> -->
            </div>
        </div>
        <Footer />
    </div>
</template>

<script setup>
import { ref, computed, onMounted  } from 'vue'
// import TopHeader from '../layouts/TopHeader.vue';
import NavBar from '../layouts/NavBar.vue';
import Footer from '../layouts/Footer.vue';
import Orders from '../components/orders.vue';
import Myprofile from '../components/myprofile.vue';
import MyVoucher from '../components/myvoucher.vue';
import { getFullImageUrl } from '../utils/index'

import { useAuthStore } from '../store/auth'
import { storeToRefs } from 'pinia'

const auth = useAuthStore()
const { user } = storeToRefs(auth)

const displayName = computed(() =>
  auth.user?.displayname || user.value.name || auth.user?.username || 'User'
)

const currentTab = ref('profile');
const uploadedAvatar = ref(null);

const currentComponent = computed(() => {
  switch (currentTab.value) {
    case 'profile': return Myprofile;
    case 'donmua': return Orders;
    case 'khovoucher': return MyVoucher;
    default: return Myprofile;
  }
});

const avatarUrl = computed(() => {
  if (user.value.avatar_url) {
    return getFullImageUrl(user.value.avatar_url);
  }
  const name = encodeURIComponent(user.value.displayname || 'A');
  return `https://ui-avatars.com/api/?name=${name}&background=ff8c8c&color=fff`;
});
</script>

<style scoped>
.profile-sidebar ul {
  list-style: none; /* Bỏ dấu chấm */
  padding: 0;
  margin: 0;
}

.profile-sidebar li {
  display: flex;
  align-items: center;
  padding: 12px;
  margin-bottom: 10px;
  cursor: pointer;
  border-radius: 8px;
  font-weight: 500;
  color: #333;
  transition: background-color 0.3s, color 0.3s;
}

.profile-sidebar li span {
  margin-left: 8px;
}

.profile-sidebar li:hover {
  text-decoration: underline;
}

.profile-sidebar li.active {
  text-decoration: underline;
}

.user-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #ddd;
  margin-bottom: 10px;
  cursor: default;
}

.user-item:hover {
  background: none;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 10px;
}

.user-info {
  /* display: flex;
  flex-direction: column; */
  font-size: 13px;
}

.username {
  font-weight: bold;
  font-size: 14px;
  color: #222;
}

.edit-profile {
  display: flex;
  align-items: center;
  color: #888;
  font-size: 12px;
}

.edit-profile .icon {
  margin-right: 4px;
  font-style: normal;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>