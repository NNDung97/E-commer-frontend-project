<template>
  <div class="d-flex flex-column flex-md-row">
    <!-- Main Content -->
    <main class="flex-grow-1 p-4">
      <div class="row g-3 mb-4">
        <div class="col-6 col-md-3" v-for="(stat, index) in stats" :key="index">
          <div class="card text-center h-100">
            <div class="card-body">
              <h6 class="card-title">{{ stat.label }}</h6>
              <p class="fw-bold fs-5">{{ stat.value }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-12 col-lg-8">
          <div class="card h-100">
            <div class="card-header">Biểu đồ doanh số (7 ngày qua)</div>
            <div class="card-body">
              <canvas id="salesChart"></canvas>
            </div>
          </div>
        </div>
        <div class="col-12 col-lg-4">
          <div class="card h-100">
            <div class="card-header">Sản phẩm sắp hết hàng</div>
            <ul class="list-group list-group-flush">
              <li class="list-group-item" v-for="item in lowStock" :key="item.name">
                ⚠️ {{ item.name }} (Còn {{ item.quantity }})
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">Đơn hàng gần đây</div>
        <div class="table-responsive">
          <table class="table table-striped mb-0">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Khách</th>
                <th>Trạng thái</th>
                <th>Tổng tiền</th>
                <th>Ngày</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in recentOrders" :key="order.id">
                <td>{{ order.id }}</td>
                <td>{{ order.customer }}</td>
                <td>{{ order.status }}</td>
                <td>{{ order.total }}</td>
                <td>{{ order.date }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import Chart from 'chart.js/auto'

const stats = ref([
  { label: 'Doanh thu', value: '12.000.000đ' },
  { label: 'Đơn hàng', value: '154' },
  { label: 'Khách hàng', value: '+35 mới' },
  { label: 'Sản phẩm', value: '420 mặt hàng' }
])

const lowStock = ref([
  { name: 'Áo sơ mi trắng', quantity: 2 },
  { name: 'Quần jeans xanh', quantity: 1 }
])

const recentOrders = ref([
  { id: '#1234', customer: 'Nguyễn An', status: 'Chờ xác nhận', total: '950.000đ', date: '26/07' },
  { id: '#1235', customer: 'Trần Bình', status: 'Đã giao', total: '1.200.000đ', date: '25/07' },
  { id: '#1266', customer: 'Lê Cường', status: 'Đang giao', total: '2.500.000đ', date: '25/07' }
])

onMounted(() => {
  new Chart(document.getElementById('salesChart'), {
    type: 'line',
    data: {
      labels: ['0', '1', '2', '3', '4', '5', '6', '7'],
      datasets: [{
        label: 'Doanh số (triệu đồng)',
        data: [3, 5, 2, 6, 7, 9 , 8.5, 9],
        borderColor: '#007bff',
        backgroundColor: 'rgba(0, 123, 255, 0.1)',
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Ngày'
          }
        },
        y: {
            beginAtZero: true,
            title: {
                display: true,
                text: 'Doanh số (triệu đồng)'
            }
        }
      }
    }
  })
})
</script>

<style scoped>
body {
  background-color: #f8f9fa;
}

canvas {
  width: 100% !important;
  height: 300px !important;
}
</style>
