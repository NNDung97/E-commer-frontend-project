<script setup>
import NavBar from '../layouts/NavBar.vue';
import Footer from '../layouts/Footer.vue';
</script>

<template>
    <div class="layout">
    <NavBar />
    <section class="content">
        <div class="empty-cart-container">
            <div class="empty-cart-icon">🛒</div>
            <h1 class="empty-title">Giỏ hàng trống</h1>
            <p class="empty-message">Bạn chưa có sản phẩm nào trong giỏ hàng</p>
            <router-link to="/" class="continue-shopping-btn">
                Tiếp tục mua sắm
            </router-link>
        </div>
    </section>
    <Footer />
    </div>
</template>

<style scoped>
.layout {
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f7ff 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.content {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.empty-cart-container {
  text-align: center;
  background: white;
  border-radius: 16px;
  padding: 60px 40px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  animation: slideUp 0.5s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.empty-cart-icon {
  font-size: 4rem;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.empty-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-text-dark);
  margin-bottom: 12px;
}

.empty-message {
  font-size: 1rem;
  color: var(--color-text-muted);
  margin-bottom: 32px;
  line-height: 1.6;
}

.continue-shopping-btn {
  display: inline-block;
  padding: 14px 32px;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: white;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  transition: var(--transition-smooth);
  box-shadow: 0 4px 12px rgba(0, 180, 216, 0.3);
  text-decoration: none;
  cursor: pointer;
}

.continue-shopping-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 180, 216, 0.4);
}

.continue-shopping-btn:active {
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .empty-cart-container {
    padding: 40px 24px;
  }

  .empty-cart-icon {
    font-size: 3rem;
  }

  .empty-title {
    font-size: 1.5rem;
  }

  .empty-message {
    font-size: 0.9rem;
  }
}
</style>