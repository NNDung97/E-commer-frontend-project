<template>
  <div class="search-container" :class="{ active: isActive }" ref="container">
    <input
      type="text"
      class="search-input"
      placeholder="Tìm sản phẩm, thương hiệu bạn mong muốn..."
      v-model="query"
      @focus="showDropdown"
      @input="onInput"
    />
    <button class="search-btn" @click="selectSuggestion(query)">
      <i class="fas fa-search"></i>
    </button>

    <div v-if="isActive" class="search-dropdown">
      <!-- Gợi ý tìm kiếm -->
      <div class="search-suggestions" v-if="suggestions.length">
        <div
          class="suggestion"
          v-for="(item, index) in suggestions"
          :key="index"
          @click="selectSuggestion(item)"
        >
          {{ item }}
        </div>
      </div>

      <!-- Nhóm sản phẩm -->
      <div class="product-groups">
        <div
          class="group-item"
          v-for="(group, index) in productGroups"
          :key="index"
          @click="selectGroup(group)"
        >
          <img :src="group.image" :alt="group.name" />
          <div>{{ group.name }}</div>
        </div>
      </div>

      <!-- Logo thương hiệu -->
      <div class="brand-logos">
        <img
          v-for="(logo, index) in brandLogos"
          :key="index"
          :src="logo.src"
          :alt="logo.alt"
          @click="selectBrand(logo)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import debounce from "lodash/debounce";
const product1Img = "/images/product1.png";
const product2Img = "/images/product2.png";
const product3Img = "/images/product3.png";

const logo1Img = "/images/logo1.png";
const logo2Img = "/images/logo2.png";
const logo3Img = "/images/logo3.png";


export default {
  name: "SearchBoxWithDropdown",
  data() {
    return {
      query: "",
      isActive: false,
      suggestions: [],
      productGroups: [
        {
          name: "Chăm Sóc Cá Nhân",
          image: product1Img,
        },
        {
          name: "Tạo Kiểu Tóc",
          image: product2Img,
        },
        {
          name: "Phục Hồi Tóc",
          image: product3Img,
        },
      ],
      brandLogos: [
        { src: logo1Img, alt: "Logo 1" },
        { src: logo2Img, alt: "Logo 2" },
        { src: logo3Img, alt: "Logo 3" },
      ],
    };
  },
  methods: {
    showDropdown() {
      this.isActive = true;
      if (!this.query) {
        this.suggestions = [];
      }
    },
    onInput: debounce(function () {
      if (this.query.trim() === "") {
        this.isActive = false;
        this.suggestions = [];
        return;
      }
      this.isActive = true;

      // Giả lập gọi API trả về suggestions
      this.suggestions = [
        `Kết quả cho "${this.query}" 1`,
        `Kết quả cho "${this.query}" 2`,
        `Kết quả cho "${this.query}" 3`,
      ];
    }, 300),
    selectSuggestion(item) {
      this.query = item;
      this.isActive = false;
    },
    selectGroup(group) {
      alert("Chọn nhóm: " + group.name);
      this.isActive = false;
    },
    selectBrand(logo) {
      alert("Chọn thương hiệu: " + logo.alt);
      this.isActive = false;
    },
    handleClickOutside(event) {
      if (!this.$refs.container.contains(event.target)) {
        this.isActive = false;
      }
    },
  },
  mounted() {
    document.addEventListener("click", this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener("click", this.handleClickOutside);
  },
};
</script>

<style scoped>
.search-container {
  position: relative;
  width: 100%;
  max-width: 600px;
}

.search-input {
  width: 100%;
  padding: 10px 16px;
  border-radius: 30px;
  border: 1.5px solid #ffd6dd;
  font-size: 1rem;
  outline: none;
  box-sizing: border-box;
  background-color: #fff0f5;
  color: #4a4a4a;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.search-input::placeholder {
  color: #d19aa5;
}

.search-input:focus {
  border-color: #ff6783;
  box-shadow: 0 0 8px rgba(255, 103, 131, 0.6);
  background-color: #fff;
}

.search-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background-color: #ff6783;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  color: white;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  transition: background-color 0.3s ease;
  outline: none;
  padding: 0;
}

.search-btn:hover {
  background-color: #e65a73;
}

.search-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: #fff0f5;
  border-radius: 10px;
  box-shadow: 0 6px 20px rgba(255, 105, 135, 0.25);
  margin-top: 8px;
  padding: 20px 24px;
  box-sizing: border-box;
  z-index: 10;
}

.search-suggestions {
  margin-bottom: 20px;
}

.suggestion {
  background: #cce6f0;
  padding: 10px 14px;
  border-radius: 20px;
  margin-bottom: 10px;
  font-size: 0.95rem;
  color: #3a3a3a;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background-color 0.3s ease;
}

.suggestion:hover {
  background: #a9d0e7;
}

.product-groups {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.group-item {
  text-align: center;
  width: 100px;
  cursor: pointer;
  color: #4b4b4b;
}

.group-item img {
  width: 64px;
  height: 64px;
  object-fit: contain;
  margin-bottom: 6px;
  filter: brightness(0.95);
  transition: filter 0.3s ease;
}

.group-item:hover img {
  filter: brightness(1);
}

.brand-logos {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
}

.brand-logos img {
  height: 32px;
  object-fit: contain;
  cursor: pointer;
  opacity: 0.8;
  filter: brightness(0.9);
  transition: opacity 0.3s ease, filter 0.3s ease;
}

.brand-logos img:hover {
  opacity: 1;
  filter: brightness(1);
}
</style>
