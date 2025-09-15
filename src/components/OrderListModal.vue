<template>
  <div class="modal fade" id="orderListModal" tabindex="-1" aria-hidden="true" :class="{ 'show d-block': show }">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Tổng hợp đơn hàng</h5>
          <button type="button" class="btn-close" @click="$emit('close')"></button>
        </div>
        <div class="modal-body">
          <div v-if="orders.length > 0" class="table-responsive">
            <table class="table table-striped table-hover">
              <thead>
                <tr>
                  <th>Mã Đơn hàng</th>
                  <th>Khách hàng</th>
                  <th>Tổng tiền</th>
                  <th>Trạng thái</th>
                  <th>Thời gian đặt</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="order in orders" :key="order.id">
                  <td>#{{ order.id }}</td>
                  <td>{{ order.customerName }}</td>
                  <td>{{ formatPrice(order.totalAmount) }}</td>
                  <td><span class="badge" :class="order.status === 'Đã thanh toán' ? 'badge-success' : 'badge-warning'">{{ order.status }}</span></td>
                  <td>{{ formatDateTime(order.orderDate) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p v-else class="text-center text-muted">Chưa có đơn hàng nào trong đợt này.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  show: Boolean,
  orders: Array
});

const emit = defineEmits(['close']);

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};
const formatDateTime = (datetime) => {
  if (!datetime) return '';
  const date = new Date(datetime);
  return date.toLocaleDateString('vi-VN') + ' ' + date.toLocaleTimeString('vi-VN');
};
</script>

<style scoped>
.modal {
  background-color: rgba(0, 0, 0, 0.5);
}
.modal-content {
  border-radius: 12px;
  border: none;
}
.modal-header {
  background-color: #fce4ec;
  border-bottom: 1px solid #f06292;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
}
.modal-title {
  font-weight: 600;
  color: #c2185b;
}
.badge-success {
  background-color: #a5d6a7;
  color: #2e7d32;
}
.badge-warning {
  background-color: #ffcc80;
  color: #e65100;
}
</style>