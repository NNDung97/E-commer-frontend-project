# E-Commerce Frontend Architecture Guide

## 📁 Project Structure

```
src/
├── components/          # Vue components
│   ├── base/           # Reusable base components (LoadingSpinner, ErrorAlert, etc.)
│   ├── products/       # Product-related components
│   ├── cart/          # Cart-related components
│   ├── checkout/      # Checkout flow components
│   └── auth/          # Authentication components
│
├── pages/             # Page-level components (routes)
│   ├── home.vue
│   ├── product-details.vue
│   ├── cart.vue
│   ├── checkout.vue
│   └── profile.vue
│
├── store/             # Pinia stores (state management)
│   ├── auth.js        # Authentication state
│   ├── productsNew.js # Products listing & filtering
│   ├── cartNew.js     # Shopping cart
│   ├── ordersNew.js   # Orders & checkout
│   └── user.js        # User profile
│
├── services/          # API services layer
│   ├── api/
│   │   ├── auth.service.js
│   │   ├── products.service.js
│   │   ├── orders.service.js
│   │   └── user.service.js
│   └── home.services.js (old, can be refactored)
│
├── lib/               # Libraries & utilities
│   └── axios.js       # HTTP client with interceptors
│
├── router/            # Vue Router configs
│   └── index.js       # Main router setup
│
├── utils/             # Utility functions
│   ├── api.js         # API helper (deprecated - use services instead)
│   ├── dateconvert.js
│   ├── headeranimation.js
│   └── index.js
│
├── composables/       # Vue Composition API utilities
│   └── useFetchs.js
│
├── layouts/           # Layout components
│   ├── NavBar.vue
│   ├── Footer.vue
│   └── AdminSideBar.vue
│
└── assets/            # Static assets
    ├── app.css
    └── auth.css
```

---

## 🏗️ Architecture Patterns

### 1. **API Layer (Services)**
- **Location**: `src/services/api/`
- **Purpose**: Centralize all API calls
- **Benefits**: 
  - Easy to mock for testing
  - Single place to update endpoints
  - Consistent error handling

**Example Usage**:
```javascript
// ❌ BAD - Direct API calls in components
import apiClient from '@/lib/axios'

export default {
  methods: {
    async loadProducts() {
      const response = await apiClient.get('/api/products')
    }
  }
}

// ✅ GOOD - Use service layer
import { productsService } from '@/services/api/products.service'

export default {
  methods: {
    async loadProducts() {
      const response = await productsService.getProducts()
    }
  }
}
```

### 2. **State Management (Pinia)**
- **Location**: `src/store/`
- **Pattern**: One store per domain (auth, products, cart, orders, user)
- **Structure**: state, getters, actions

**Example**:
```javascript
import { defineStore } from 'pinia'

export const useProductStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
    error: null,
  }),
  
  getters: {
    productCount: (state) => state.products.length,
  },
  
  actions: {
    async fetchProducts() {
      this.loading = true
      try {
        const response = await productsService.getProducts()
        this.products = response.data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    }
  }
})
```

### 3. **Component Structure**
- **Base Components**: Pure, reusable, no business logic
  - `LoadingSpinner.vue`, `ErrorAlert.vue`, `EmptyState.vue`
- **Functional Components**: Use stores & services
  - `ProductList.vue`, `ProductCard.vue`, `CartSummary.vue`
- **Page Components**: Top-level route components
  - Combine multiple functional components

**Example Page Component**:
```vue
<template>
  <div class="checkout-page">
    <CheckoutForm 
      :loading="orderStore.loading"
      @submit="handleCheckout"
    />
    <CartSummary :items="cartStore.items" />
  </div>
</template>

<script setup>
import { useOrderStore } from '@/store/ordersNew'
import { useCartStore } from '@/store/cartNew'

const orderStore = useOrderStore()
const cartStore = useCartStore()

const handleCheckout = async (formData) => {
  orderStore.updateCheckoutForm(formData)
  await orderStore.createOrder(cartStore.items)
}
</script>
```

---

## 🔐 Authentication Flow

1. **Login Request**
   - User submits credentials
   - `authService.login()` is called
   - Backend returns `accessToken` + `refreshToken` + `user`

2. **Token Storage**
   - Tokens saved to `localStorage`
   - User data saved to Pinia store & localStorage

3. **Request Interceptor**
   - All requests include `Authorization: Bearer <token>`
   - Added by axios interceptor

4. **Token Expiration Handling**
   - If 401 response: automatically refresh token
   - Retry original request with new token
   - If refresh fails: logout user

5. **Logout**
   - Clear localStorage
   - Reset Pinia store
   - Redirect to login page

---

## 📊 Data Flow

```
User Action (click, submit)
         ↓
Vue Component (template + script)
         ↓
Call Store Action
         ↓
Store Action → Call API Service
         ↓
API Service → Axios client
         ↓
Axios Interceptors (add auth header, handle errors)
         ↓
Backend API
         ↓
Response → Handle in Store Action
         ↓
Update State (state, getters automatically update components)
         ↓
Vue Component automatically re-renders
```

---

## 🎯 Best Practices

### 1. **Error Handling**
```javascript
// ✅ Consistent error handling in service layer
try {
  const response = await apiClient.get('/api/products')
  return response.data
} catch (error) {
  console.error('Failed to fetch products:', error)
  throw {
    code: error.response?.status,
    message: error.response?.data?.message,
    originalError: error
  }
}
```

### 2. **Loading States**
```javascript
// ✅ Track loading state per action
async fetchProducts() {
  this.loading = true
  try {
    this.products = await productsService.getProducts()
  } finally {
    this.loading = false
  }
}
```

### 3. **Component Props Validation**
```javascript
// ✅ Validate props with types
const props = defineProps({
  product: {
    type: Object,
    required: true,
    validator: (obj) => {
      return obj.id && obj.name && obj.price
    }
  },
  quantity: {
    type: Number,
    default: 1,
    validator: (val) => val >= 1
  }
})
```

### 4. **Lazy Loading**
```vue
<template>
  <ProductList v-if="currentRoute === 'products'" />
  <CheckoutForm v-if="currentRoute === 'checkout'" />
</template>

<script setup>
// ✅ Route components are automatically code-split
import { defineAsyncComponent } from 'vue'

const ProductList = defineAsyncComponent(() => 
  import('@/pages/ProductList.vue')
)
</script>
```

### 5. **Naming Conventions**

| Type | Format | Example |
|------|--------|---------|
| Components | PascalCase | `ProductCard.vue` |
| Store files | camelCase | `productsNew.js` |
| Store names | camelCase | `useProductStore` |
| Files | kebab-case | `product-list.vue` |
| Functions | camelCase | `fetchProducts()` |
| Constants | CONSTANT_CASE | `MAX_PRICE = 1000000` |

---

## 🧪 Testing Strategy

### Unit Tests
```javascript
// Test store actions in isolation
import { useProductStore } from '@/store/productsNew'
import * as productsService from '@/services/api/products.service'

// Mock service
vi.mock('@/services/api/products.service')

test('fetchProducts loads products correctly', async () => {
  const store = useProductStore()
  productsService.getProducts.mockResolvedValue({
    data: [{id: 1, name: 'Product 1'}]
  })
  
  await store.fetchProducts()
  expect(store.products).toHaveLength(1)
})
```

### Component Tests
```javascript
// Test components with mocked data
import { mount } from '@vue/test-utils'
import ProductCard from '@/components/products/ProductCard.vue'

test('renders product card', () => {
  const wrapper = mount(ProductCard, {
    props: {
      product: {
        id: 1,
        name: 'Test Product',
        price: 100
      }
    }
  })
  
  expect(wrapper.text()).toContain('Test Product')
})
```

---

## 🚀 Performance Optimization

1. **Code Splitting**
   - Routes are automatically split (Vue Router)
   - Heavy components: use `defineAsyncComponent()`

2. **Image Optimization**
   - Use next-gen formats (WebP)
   - Lazy load images with IntersectionObserver

3. **State Management**
   - Only store global state in Pinia
   - Use component-level state for local UI state

4. **API Caching**
   - Cache product list with short TTL
   - Invalidate cache on updates

---

## 🔄 API Integration Checklist

- [ ] Set `VITE_API_BASE_URL` in `.env.local`
- [ ] Implement all endpoints in service files
- [ ] Add error handling in store actions
- [ ] Handle loading states
- [ ] Mock API for development (optional: use JSON Server)
- [ ] Test with real backend
- [ ] Add request/response logging (development only)
- [ ] Implement pagination where needed
- [ ] Add retry logic for failed requests

