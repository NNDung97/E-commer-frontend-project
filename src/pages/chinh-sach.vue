<template>
  <main>
    <div class="wrapper">
      <!-- <TopHeader /> -->
      <NavBar />
      <div class="chinh-sach-page">
        <transition name="fade" mode="out-in">
          <div v-if="current === 'bao-mat'">
            <PrivacyPolicy />
          </div>

          <div v-else-if="current === 'huong-dan-thanh-toan'">
            <h2>Hướng dẫn thanh toán</h2>
            <p>Nội dung về hướng dẫn thanh toán...</p>
          </div>

          <div v-else-if="current === 'van-chuyen'">
            <h2>Chính sách vận chuyển</h2>
            <p>Nội dung về chính sách vận chuyển...</p>
          </div>

          <div v-else-if="current === 'tra-hang-hoan-tien'">
            <h2>Chính sách trả hàng và hoàn tiền</h2>
            <p>Nội dung về chính sách trả hàng và hoàn tiền...</p>
          </div>

          <div v-else>
            <p>Vui lòng chọn chính sách từ trang chủ hoặc footer.</p>
          </div>
        </transition>
      </div>
      <Footer />
    </div>
  </main>

</template>

<script setup>
import { useRoute } from 'vue-router';
import { ref, watch } from 'vue';
// import TopHeader from '../layouts/TopHeader.vue';
import Footer from '../layouts/Footer.vue';
import PrivacyPolicy from '../components/PrivacyPolicy.vue';
import NavBar from '../layouts/NavBar.vue';
import { useStickyNavbar } from '../utils/headeranimation.js';
useStickyNavbar()

const route = useRoute();
const current = ref(route.query.loai || '');
watch(() => route.query.loai, (newVal) => {
  current.value = newVal || '';
});
</script>

<style scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.chinh-sach-page {
  max-width: 800px;
  line-height: 1.7;
  margin: 40px auto;
  flex: 1;
}

.policy-container {
  max-width: 800px;
  padding: 20px;
  line-height: 1.7;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media screen and (max-width: 768px) {
  .chinh-sach-page {
    margin: 0 10px 20px;
  }
}
</style>