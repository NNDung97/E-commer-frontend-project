<template>
  <main>
    <div class="layout">
      <!-- <TopHeader /> -->
      <NavBar />
      <div class="content container mt-5">
        <div class="row">
          <div class="profile-sidebar col-md-4">
            <ul>
              <li :class="{ active: currentTab === 'profile' }" @click="currentTab = 'profile'" class="user-item">
                <img class="avatar" :src="avatarUrl" alt="avatar" />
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
  </main>

</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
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
.layout {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f7ff 100%);
  min-height: 100vh;
  padding-top: 20px;
}

.content {
  padding: 30px 0;
}

.profile-sidebar {
  margin-bottom: 30px;
}

.profile-sidebar ul {
  list-style: none;
  padding: 20px;
  margin: 0;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.profile-sidebar li {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  margin-bottom: 8px;
  cursor: pointer;
  border-radius: 8px;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-left: 3px solid transparent;
  position: relative;
}

.profile-sidebar li:hover {
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  border-left-color: var(--color-primary);
  transform: translateX(4px);
}

.profile-sidebar li span {
  margin-left: 12px;
  font-size: 0.95rem;
}

.profile-sidebar li.active {
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  border-left-color: var(--color-primary);
  font-weight: 600;
}

.user-item {
  display: flex;
  align-items: center;
  padding: 12px 0 !important;
  border-bottom: 2px solid var(--color-background-grey);
  margin-bottom: 16px !important;
  cursor: default;
  background: none !important;
  border-left: none !important;
}

.user-item:hover {
  background: none !important;
  border-left: none !important;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  margin-right: 14px;
  border: 2px solid var(--color-primary-light);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.user-info {
  flex: 1;
}

.username {
  font-weight: 600;
  font-size: 1rem;
  color: var(--color-text-dark);
}

.edit-profile {
  display: flex;
  align-items: center;
  color: var(--color-text-muted);
  font-size: 0.85rem;
  margin-top: 4px;
  cursor: pointer;
  transition: color 0.3s;
}

.edit-profile:hover {
  color: var(--color-primary);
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

@media (max-width: 768px) {
  .profile-sidebar {
    order: 2;
    margin-bottom: 20px;
  }

  .content {
    padding: 20px 0;
  }

  .profile-sidebar ul {
    display: flex;
    flex-wrap: wrap;
    padding: 15px;
  }

  .profile-sidebar li {
    flex: 1 1 calc(50% - 8px);
    margin: 4px;
    padding: 10px 12px;
    font-size: 0.9rem;
  }
}
</style>