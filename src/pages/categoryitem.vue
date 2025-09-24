<template>
  <div id="product-category-app">
    <!-- Navbar -->
    <NavBar />

    <main>
      <div class="container mt-4">
        <!-- Breadcrumbs -->
        <Breadcrumbs />
      </div>

      <div class="container my-5">
        <div class="card p-4 p-md-5 border-0 rounded-4 shadow-sm category-product-card">
          <div class="row g-4">
            <!-- Filter Toggle (Mobile) -->
            <div class="col-12 d-lg-none d-flex justify-content-center mb-3">
              <button
                class="btn btn-outline-secondary rounded-pill w-75"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#filterCollapse"
                aria-expanded="false"
                aria-controls="filterCollapse"
              >
                Bộ lọc
              </button>
            </div>

            <!-- Filter Sidebar -->
            <div class="col-lg-3 collapse d-lg-block" id="filterCollapse">
              <div class="card border-0 rounded-3 shadow-sm filter-card">
                <div class="card-body">
                  <h5 class="card-title fw-bold">Bộ lọc</h5>
                  <hr class="my-3" />

                  <!-- Price -->
                  <div class="filter-group">
                    <h6 class="filter-heading fw-bold">Khoảng giá</h6>
                    <ul class="list-unstyled">
                      <li v-for="(price, index) in priceRanges" :key="index">
                        <label class="form-check-label d-flex align-items-center">
                          <input
                            type="checkbox"
                            class="form-check-input me-2"
                            :value="price.value"
                            v-model="selectedPrices"
                          />
                          <span
                            :class="{ 'fw-bold text-pink': selectedPrices.includes(price.value) }"
                          >{{ price.label }}</span>
                        </label>
                      </li>
                    </ul>
                  </div>

                  <!-- Promotion -->
                  <div class="filter-group mt-4">
                    <h6 class="filter-heading fw-bold">Khuyến mại</h6>
                    <ul class="list-unstyled">
                      <li v-for="(promo, index) in promotions" :key="index">
                        <label class="form-check-label d-flex align-items-center">
                          <input
                            type="checkbox"
                            class="form-check-input me-2"
                            :value="promo.value"
                            v-model="selectedPromotions"
                          />
                          <span
                            :class="{ 'fw-bold text-pink': selectedPromotions.includes(promo.value) }"
                          >{{ promo.label }}</span>
                        </label>
                      </li>
                    </ul>
                  </div>

                  <!-- Gender -->
                  <div class="filter-group mt-4">
                    <h6 class="filter-heading fw-bold">Giới tính</h6>
                    <ul class="list-unstyled">
                      <li v-for="(gender, index) in genders" :key="index">
                        <label class="form-check-label d-flex align-items-center">
                          <input
                            type="checkbox"
                            class="form-check-input me-2"
                            :value="gender.value"
                            v-model="selectedGenders"
                          />
                          <span
                            :class="{ 'fw-bold text-pink': selectedGenders.includes(gender.value) }"
                          >{{ gender.label }}</span>
                        </label>
                      </li>
                    </ul>
                  </div>

                  <!-- Brand -->
                  <div class="filter-group mt-4">
                    <h6 class="filter-heading fw-bold">Thương hiệu</h6>
                    <ul class="list-unstyled">
                      <li v-for="(brand, index) in brands" :key="index">
                        <label class="form-check-label d-flex align-items-center">
                          <input
                            type="checkbox"
                            class="form-check-input me-2"
                            :value="brand.value"
                            v-model="selectedBrands"
                          />
                          <span
                            :class="{ 'fw-bold text-pink': selectedBrands.includes(brand.value) }"
                          >{{ brand.label }}</span>
                        </label>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <!-- Product List -->
            <div class="col-lg-9">
              <!-- Header -->
              <div
                class="d-flex flex-column flex-md-row align-items-md-center justify-content-md-between mb-4"
              >
                <div class="d-flex flex-grow-1 align-items-center mb-4 mb-md-0">
                  <h1 class="display-6 fw-bold text-pink me-3">Sản phẩm</h1>
                  <span class="text-muted fw-bold">({{ allProductsData.length }} sản phẩm)</span>
                </div>
                <div class="d-flex align-items-center">
                  <span class="me-2 text-muted">Sắp xếp theo:</span>
                  <select
                    class="form-select rounded-pill product-sort"
                    v-model="selectedSort"
                  >
                    <option value="position">Vị trí</option>
                    <option value="price-asc">Giá: Thấp đến Cao</option>
                    <option value="price-desc">Giá: Cao đến Thấp</option>
                    <option value="newest">Mới nhất</option>
                  </select>
                </div>
              </div>

              <!-- Products -->
              <div class="row g-4">
                <div v-if="loading" class="text-center py-5 col-12">
                  <div class="spinner-border text-pink" role="status"></div>
                  <p class="mt-3 text-muted">Đang tải sản phẩm...</p>
                </div>

                <div v-else-if="products.length === 0" class="text-center py-5 col-12">
                  <p class="text-muted fs-5">Không tìm thấy sản phẩm nào.</p>
                </div>

                <div
                  v-else
                  v-for="product in products"
                  :key="product.id"
                  class="col-12 col-sm-6 col-md-4 col-lg-3"
                >
                  <div class="card h-100 product-item-card">
                    <!-- Image -->
                    <div class="product-image-wrapper">
                      <img
                        :src="product.image"
                        class="card-img-top product-image"
                        :alt="product.name"
                      />
                      <div class="product-overlay">
                        <button class="btn btn-sm btn-pink">Xem chi tiết</button>
                      </div>
                      <span
                        v-if="product.promo === 'discount'"
                        class="badge discount-badge"
                      >-20%</span>
                      <span
                        v-else-if="product.promo === 'bogo'"
                        class="badge discount-badge"
                      >Mua 1 Tặng 1</span>
                    </div>

                    <!-- Info -->
                    <div class="card-body text-center">
                      <h5 class="card-title product-title" :title="product.name">
                        {{ product.name }}
                      </h5>
                      <p class="product-price text-pink">{{ formatPrice(product.price) }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Pagination -->
              <div v-if="totalPages > 1" class="d-flex justify-content-center mt-5">
                <nav>
                  <ul class="pagination pagination-rounded">
                    <li class="page-item" :class="{ disabled: currentPage === 1 }">
                      <a
                        class="page-link text-pink"
                        href="#"
                        @click.prevent="goToPage(currentPage - 1)"
                      >‹</a>
                    </li>
                    <li
                      class="page-item"
                      v-for="page in totalPages"
                      :key="page"
                      :class="{ active: page === currentPage }"
                    >
                      <a
                        class="page-link"
                        :class="{
                          'bg-pink border-pink text-white': page === currentPage,
                          'text-pink': page !== currentPage
                        }"
                        href="#"
                        @click.prevent="goToPage(page)"
                      >{{ page }}</a>
                    </li>
                    <li
                      class="page-item"
                      :class="{ disabled: currentPage === totalPages }"
                    >
                      <a
                        class="page-link text-pink"
                        href="#"
                        @click.prevent="goToPage(currentPage + 1)"
                      >›</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import { ref, watchEffect } from "vue";
import NavBar from "../layouts/NavBar.vue";
import Footer from "../layouts/Footer.vue";
import Breadcrumbs from "../components/breadcrumb.vue";

// Mock product data
const allProductsData = ref([
  { id: 1, name: "Son Môi A", price: 250000, promo: "discount", gender: "female", brand: "brand-a", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Son+Moi+A" },
  { id: 2, name: "Nước Hoa Hồng B", price: 180000, promo: "bogo", gender: "female", brand: "brand-b", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Nuoc+Hoa+Hong+B" },
  { id: 3, name: "Kem Chống Nắng C", price: 320000, promo: null, gender: "unisex", brand: "brand-c", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Kem+Chong+Nang+C" },
  { id: 4, name: "Sữa Rửa Mặt D", price: 150000, promo: "discount", gender: "male", brand: "brand-a", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Sua+Rua+Mat+D" },
  { id: 5, name: "Serum E", price: 450000, promo: "discount", gender: "female", brand: "brand-b", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Serum+E" },
  { id: 6, name: "Mặt Nạ F", price: 50000, promo: null, gender: "unisex", brand: "brand-c", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Mat+Na+F" },
  { id: 7, name: "Tẩy Tế Bào Chết G", price: 210000, promo: "bogo", gender: "female", brand: "brand-a", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Tay+Te+Bao+Chet+G" },
  { id: 8, name: "Dầu Tẩy Trang H", price: 280000, promo: null, gender: "male", brand: "brand-b", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Dau+Tay+Trang+H" },
  { id: 9, name: "Son Dưỡng I", price: 80000, promo: "discount", gender: "female", brand: "brand-c", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Son+Duong+I" },
  { id: 10, name: "Phấn Nước J", price: 160000, promo: null, gender: "female", brand: "brand-a", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Phan+Nuoc+J" },
  { id: 11, name: "Kem Dưỡng Da K", price: 230000, promo: "bogo", gender: "unisex", brand: "brand-b", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Kem+Duong+Da+K" },
  { id: 12, name: "Chì Kẻ Mắt L", price: 95000, promo: null, gender: "female", brand: "brand-c", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Chi+Ke+Mat+L" },
  { id: 13, name: "Mascara M", price: 175000, promo: "discount", gender: "female", brand: "brand-a", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Mascara+M" },
  { id: 14, name: "Phấn Phủ N", price: 290000, promo: null, gender: "female", brand: "brand-b", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Phan+Phu+N" },
  { id: 15, name: "Tẩy Trang Mắt O", price: 110000, promo: "bogo", gender: "unisex", brand: "brand-c", image: "https://placehold.co/400x300/F472B6/FFFFFF?text=Tay+Trang+Mat+O" },
]);

// Filters
const priceRanges = ref([
  { label: "Dưới 100,000đ", value: "below_100" },
  { label: "100,000đ - 200,000đ", value: "100_200" },
  { label: "Trên 200,000đ", value: "above_200" },
]);
const promotions = ref([
  { label: "Giảm giá", value: "discount" },
  { label: "Mua 1 Tặng 1", value: "bogo" },
]);
const genders = ref([
  { label: "Nữ", value: "female" },
  { label: "Nam", value: "male" },
  { label: "Unisex", value: "unisex" },
]);
const brands = ref([
  { label: "Brand A", value: "brand-a" },
  { label: "Brand B", value: "brand-b" },
  { label: "Brand C", value: "brand-c" },
]);

// State
const products = ref([]);
const loading = ref(true);
const currentPage = ref(1);
const totalPages = ref(1);
const itemsPerPage = 8;

const selectedPrices = ref([]);
const selectedPromotions = ref([]);
const selectedGenders = ref([]);
const selectedBrands = ref([]);
const selectedSort = ref("position");

const formatPrice = (price) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);

// Fetch products (mock)
const fetchProducts = async () => {
  loading.value = true;
  await new Promise((resolve) => setTimeout(resolve, 600));

  let filtered = allProductsData.value.filter((product) => {
    const priceMatch =
      selectedPrices.value.length === 0 ||
      selectedPrices.value.some((range) => {
        if (range === "below_100") return product.price < 100000;
        if (range === "100_200")
          return product.price >= 100000 && product.price <= 200000;
        if (range === "above_200") return product.price > 200000;
      });

    const promoMatch =
      selectedPromotions.value.length === 0 ||
      selectedPromotions.value.includes(product.promo);

    const genderMatch =
      selectedGenders.value.length === 0 ||
      selectedGenders.value.includes(product.gender);

    const brandMatch =
      selectedBrands.value.length === 0 ||
      selectedBrands.value.includes(product.brand);

    return priceMatch && promoMatch && genderMatch && brandMatch;
  });

  // Sort
  if (selectedSort.value === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (selectedSort.value === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  // Pagination
  const totalItems = filtered.length;
  totalPages.value = Math.ceil(totalItems / itemsPerPage);
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  products.value = filtered.slice(start, end);

  loading.value = false;
};

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    fetchProducts();
  }
};

watchEffect(() => {
  currentPage.value = 1;
  fetchProducts();
});
</script>

<style scoped>
#product-category-app {
  background-color: #fcebeb;
  min-height: 100vh;
  padding: 3rem 0;
  font-family: 'Inter', sans-serif;
  color: #333;
}
.text-pink {
  color: #d12e69 !important;
}
.bg-pink {
  background: #d12e69 !important;
}
.border-pink {
  border-color: #d12e69 !important;
}
.category-product-card {
  background: #fff;
  border-radius: 1.25rem;
}

/* Product Card */
.product-item-card {
  border: none;
  border-radius: 1rem;
  overflow: hidden;
  transition: transform 0.25s, box-shadow 0.25s;
}
.product-item-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.08);
}
.product-image-wrapper {
  position: relative;
  overflow: hidden;
}
.product-image {
  height: 220px;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.product-item-card:hover .product-image {
  transform: scale(1.08);
}
.product-overlay {
  position: absolute;
  inset: 0;
  background: rgba(209, 46, 105, 0.55);
  opacity: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.3s ease;
}
.product-item-card:hover .product-overlay {
  opacity: 1;
}
.btn-pink {
  background: #d12e69;
  color: #fff;
  border: none;
  border-radius: 50px;
  padding: 0.4rem 1rem;
  font-size: 0.9rem;
}
.btn-pink:hover {
  background: #b81e58;
}
.discount-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #d12e69;
  color: #fff;
  padding: 0.35rem 0.6rem;
  font-size: 0.75rem;
  border-radius: 0.5rem;
}
.product-title {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
  margin-top: 0.5rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.product-price {
  font-weight: bold;
  font-size: 1.05rem;
  margin-top: 0.25rem;
}

/* Filter */
.filter-card {
  border-color: #fcebeb !important;
}
.filter-heading {
  color: #444;
}
.filter-group label {
  cursor: pointer;
}
.filter-group input:checked + span {
  color: #d12e69;
  font-weight: bold;
}

/* Sort */
.product-sort {
  border-color: #f0a8c2 !important;
}

/* Pagination */
.pagination-rounded .page-link {
  border-radius: 50px !important;
  margin: 0 3px;
}
</style>
