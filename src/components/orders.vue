<template>
    <div class="col-md-8">
        <h3>Đơn hàng gần đây</h3>
        <div class="order-card" v-for="order in orders" :key="order.id">
            <div class="Order-header">
                <p>
                    <span class="label">Tên sản phẩm:</span> {{ order.productName }}
                </p>
                <div class="order-status">
                    <span class="label">Trạng thái:</span> {{ order.status }}
                </div>
            </div>

            <div class="order-body">
                <img src="https://cdn.vietnambiz.vn/2019/9/9/puntero-crayon-de-logitech-linea-1568022333150350396043-15680229989721685240851.png" alt="Product Image" class="product-img" />
                <!-- <img :src="productImage" class="product-img" /> -->
                <div class="product-info">
                    <p class="variant">Phân loại: ...</p>
                    <p class="quantity">x{{ order.quantity | 1}}</p>
                    <p class="order-date">Ngày đặt: {{ order.date }}</p>
                </div>
                
            </div>
            
            <div class="order-footer">
            <!-- <p class="review-note">Đánh giá sản phẩm trước {{ reviewDeadline }}</p> -->
                <div class="actions">
                    <button class="btn">Đánh Giá</button>
                    <button class="btn">Mua Lại</button>
                </div>
                <div class="price"><span class="label">Thành tiền:</span>{{ order.total }}VNĐ</div>
            </div>
        </div>
        <p class="note">* Lưu ý: Đơn hàng này chỉ là ví dụ minh họa.</p>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const orders = ref([
    { id: "#9803", productName: "Sản phẩm 1" ,date: '2024-01-01', total: 1000000, status: 'Đang xử lý' },
    { id: "#9804", productName: "Sản phẩm 2" ,date: '2024-01-02', total: 2000000, status: 'Đã hoàn thành' },
    { id: "#9805", productName: "Sản phẩm 3" ,date: '2024-01-03', total: 1500000, status: 'Đang xử lý' },
]);
</script>

<style scoped>
.col-md-8 {
  background: white;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

h3 {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-text-dark);
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 2px solid var(--color-primary-light);
}

.order-card {
  border: 1px solid var(--color-background-grey-dark);
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  background: linear-gradient(135deg, var(--color-background-light) 0%, var(--color-background-grey) 100%);
  transition: var(--transition-smooth);
  overflow: hidden;
}

.order-card:hover {
  box-shadow: 0 4px 16px rgba(0, 180, 216, 0.15);
  border-color: var(--color-primary-light);
  transform: translateY(-2px);
}

.Order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-background-grey);
}

.order-header p {
  margin: 0;
  font-size: 0.95rem;
}

.order-status {
  background: linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-primary-light) 100%);
  padding: 6px 12px;
  border-radius: 20px;
  font-weight: 600;
  color: var(--color-primary);
  white-space: nowrap;
  font-size: 0.85rem;
}

.order-body {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  margin-bottom: 16px;
  padding: 16px 0;
}

.product-img {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  margin-right: 16px;
  object-fit: cover;
  border: 2px solid var(--color-primary-light);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.product-info {
  flex: 1;
}

.product-info p {
  margin: 8px 0;
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.variant {
  font-weight: 600;
  color: var(--color-text-dark);
}

.quantity {
  color: var(--color-primary);
  font-weight: 600;
}

.order-date {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--color-background-grey);
  flex-wrap: wrap;
  gap: 16px;
}

.actions {
  display: flex;
  gap: 8px;
}

.btn {
  padding: 10px 20px;
  border: 1.5px solid var(--color-primary);
  background: transparent;
  color: var(--color-primary);
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 600;
  transition: var(--transition-fast);
  white-space: nowrap;
}

.btn:hover {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 180, 216, 0.3);
}

.btn:active {
  transform: translateY(0);
}

.price {
  font-weight: 700;
  font-size: 1rem;
  background: linear-gradient(135deg, var(--color-accent-yellow), #ff8c42);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.label {
  font-weight: 600;
  color: var(--color-text-muted);
}

.note {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  margin-top: 24px;
  padding: 12px;
  background-color: var(--color-background-grey);
  border-left: 3px solid var(--color-warning);
  border-radius: 6px;
}

@media (max-width: 768px) {
  .col-md-8 {
    padding: 16px;
  }

  .Order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .order-body {
    flex-direction: column;
  }

  .product-img {
    width: 80px;
    height: 80px;
    margin-right: 0;
    margin-bottom: 12px;
  }

  .order-footer {
    flex-direction: column;
    align-items: flex-start;
  }

  .actions {
    width: 100%;
  }

  .btn {
    flex: 1;
    text-align: center;
  }
}
</style>