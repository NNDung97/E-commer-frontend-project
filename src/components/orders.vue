<template>
    <div class="col-md-8">
        <h3>Đơn hàng gần đây</h3>
        <div class="container mt-5">
            <div class="row">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Mã đơn hàng</th>
                            <th>Ngày đặt</th>
                            <th>Tổng tiền</th>
                            <th>Trạng thái</th>
                            <!-- <th>Hành động</th> -->
                        </tr>
                    </thead>
                    <tbody>
                        <!-- Giả sử orders là một mảng chứa thông tin đơn hàng -->
                        <tr v-for="order in orders" :key="order.id">
                            <td>{{ order.id }}</td>
                            <td>{{ order.date }}</td>
                            <td>{{ order.total | currency }}</td>
                            <td>{{ order.status }}</td>
                            <!-- <td>
                                <router-link :to="{ name: 'OrderDetails', params: { id: order.id } }" class="btn btn-info">Xem chi tiết</router-link>
                            </td> -->
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <p>Để xem chi tiết đơn hàng, vui lòng nhấp vào nút "Xem chi tiết" trong bảng trên.</p>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const orders = ref([
    { id: "#9803", date: '2024-01-01', total: 1000000, status: 'Đang xử lý' },
    { id: "#9804", date: '2024-01-02', total: 2000000, status: 'Đã hoàn thành' },
    { id: "#9805", date: '2024-01-03', total: 1500000, status: 'Đang xử lý' },
]);
</script>