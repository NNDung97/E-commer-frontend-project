<template>
  <div class="cart-summary">
    <!-- Cart Items Count -->
    <div class="cart-header">
      <h3>Order Summary</h3>
      <span class="items-count">{{ cartStore.totalQuantity }} items</span>
    </div>

    <!-- Items List -->
    <div v-if="cartStore.items.length > 0" class="items-list">
      <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
        <div class="item-image">
          <img :src="item.image" :alt="item.name" />
        </div>
        <div class="item-info">
          <p class="item-name">{{ item.name }}</p>
          <p class="item-qty">Qty: {{ item.quantity }}</p>
        </div>
        <div class="item-price">
          ${{ (item.price * item.quantity).toFixed(2) }}
        </div>
        <button @click="removeItem(item.id)" class="btn-remove">×</button>
      </div>
    </div>

    <!-- Empty Cart -->
    <div v-else class="empty-cart">
      <p>Your cart is empty</p>
    </div>

    <!-- Summary Calculations -->
    <div v-if="cartStore.items.length > 0" class="summary-details">
      <div class="summary-row">
        <span>Subtotal</span>
        <span>${{ cartStore.subtotal.toFixed(2) }}</span>
      </div>
      <div class="summary-row">
        <span>Tax (10%)</span>
        <span>${{ cartStore.tax.toFixed(2) }}</span>
      </div>
      <div class="summary-row">
        <span>Shipping</span>
        <span class="shipping-cost">{{ cartStore.shipping === 0 ? 'FREE' : '$' + cartStore.shipping }}</span>
      </div>
      <div class="summary-divider"></div>
      <div class="summary-row total">
        <span>Total</span>
        <span>${{ cartStore.total.toFixed(2) }}</span>
      </div>

      <!-- Action Button -->
      <router-link to="/checkout" class="btn-checkout">
        Proceed to Checkout
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../../store/cartNew'

const cartStore = useCartStore()

const removeItem = (productId) => {
  cartStore.removeFromCart(productId)
}
</script>

<style scoped>
.cart-summary {
  background: white;
  border-radius: 8px;
  padding: 20px;
  border: 1px solid #ddd;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #eee;
}

.cart-header h3 {
  margin: 0;
  font-size: 16px;
}

.items-count {
  background: #ecf0f1;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  color: #666;
}

.items-list {
  margin-bottom: 16px;
  max-height: 300px;
  overflow-y: auto;
}

.cart-item {
  display: flex;
  gap: 10px;
  padding: 10px;
  border-bottom: 1px solid #eee;
  align-items: center;
}

.item-image {
  width: 50px;
  height: 50px;
  border-radius: 4px;
  overflow: hidden;
  background: #f5f5f5;
}

.item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.item-info {
  flex: 1;
}

.item-name {
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-qty {
  margin: 2px 0 0 0;
  font-size: 11px;
  color: #999;
}

.item-price {
  font-weight: 600;
  font-size: 12px;
  min-width: 50px;
  text-align: right;
}

.btn-remove {
  background: none;
  border: none;
  color: #e74c3c;
  font-size: 18px;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
}

.btn-remove:hover {
  color: #c0392b;
}

.empty-cart {
  text-align: center;
  padding: 30px 10px;
  color: #999;
  font-size: 14px;
}

.summary-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: #666;
}

.summary-row span:last-child {
  font-weight: 600;
  color: #333;
}

.summary-row.total {
  font-size: 15px;
  font-weight: 700;
  color: #333;
}

.shipping-cost {
  color: #27ae60;
}

.summary-divider {
  height: 1px;
  background: #eee;
  margin: 4px 0;
}

.btn-checkout {
  display: block;
  width: 100%;
  padding: 12px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.3s;
  margin-top: 8px;
}

.btn-checkout:hover {
  background: #229954;
}
</style>
