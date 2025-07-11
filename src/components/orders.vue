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
.order-card {
    border: 1px solid #ddd;
    border-radius: 5px;
    padding: 15px;
    margin-bottom: 20px;
    background-color: #f9f9f9;
}
.Order-header{
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}
.order-body{
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 10px;}
.product-img {
    width: 100px;
    height: 100px;
    border-radius: 5px;
    margin-right: 10px;
    object-fit: cover;
}
.product-info {
    margin: 0 20px;
}
.order-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
}
.price {
    font-weight: bold;
    color: #333;
    padding: 10px;
    float: inline-end;
}
.label {
    font-weight: normal;
    padding-right: 10px;
}
</style>