# 🎯 Quick Reference Card

## 🚀 Getting Started (60 seconds)

```bash
npm install                    # Install
cp .env.example .env.local    # Setup env
# Edit .env.local with API URL
npm run dev                    # Run
```

---

## 📍 File Locations Quick Map

| Task | File Location |
|------|--------------|
| Change API URL | `.env.local` |
| Add products endpoint | `src/services/api/products.service.js` |
| Update cart logic | `src/store/cartNew.js` |
| Add checkout steps | `src/components/checkout/CheckoutForm.vue` |
| Auth setup | `src/store/auth.js` |
| Reusable components | `src/components/base/` |

---

## 🔧 Common Tasks

### Add Product to Cart
```javascript
import { useCartStore } from '@/store/cartNew'

const cartStore = useCartStore()
cartStore.addToCart(product, quantity)
```

### Fetch Products
```javascript
import { useProductStore } from '@/store/productsNew'

const productStore = useProductStore()
await productStore.fetchProducts()
console.log(productStore.products)
```

### Get Order Details
```javascript
import { useOrderStore } from '@/store/ordersNew'

const orderStore = useOrderStore()
await orderStore.getOrderDetails(orderId)
```

### Show Loading State
```vue
<template>
  <LoadingSpinner v-if="store.loading" text="Loading..." />
  <ErrorAlert v-if="store.error" :message="store.error" />
  <EmptyState v-if="!store.loading && store.items.length === 0" />
</template>

<script setup>
import LoadingSpinner from '@/components/base/LoadingSpinner.vue'
import ErrorAlert from '@/components/base/ErrorAlert.vue'
import EmptyState from '@/components/base/EmptyState.vue'
</script>
```

---

## 📡 API Setup

### 1. Update Service File
```javascript
// src/services/api/products.service.js
export const productsService = {
  async getProducts(params = {}) {
    const response = await apiClient.get('/api/products', { params })
    return response.data
  }
}
```

### 2. Use in Store
```javascript
// src/store/productsNew.js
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
```

### 3. Use in Component
```vue
<script setup>
import { useProductStore } from '@/store/productsNew'

const store = useProductStore()
await store.fetchProducts()
</script>

<template>
  <ProductCard v-for="p in store.products" :key="p.id" :product="p" />
</template>
```

---

## 🎨 Component Props

### ProductCard
```vue
<ProductCard
  :product="{ id: 1, name, price, image, stock }"
  @add-to-cart="handleAdd"
  @view-details="handleView"
/>
```

### CartSummary
```vue
<CartSummary />
<!-- Shows items, totals, checkout button -->
```

### LoadingSpinner
```vue
<LoadingSpinner text="Loading..." full-screen />
```

### ErrorAlert
```vue
<ErrorAlert
  title="Error"
  message="Something went wrong"
  show-retry
  @retry="retry"
  @close="close"
/>
```

### Pagination
```vue
<Pagination
  :current-page="page"
  :total-pages="totalPages"
  @page-change="page = $event"
/>
```

---

## 🔐 Auth Flow

```javascript
// Login
const user = await authService.login(email, password)
// Token auto-saved to localStorage

// Auto refresh on 401
// (Handled by axios interceptor automatically)

// Check if logged in
const isLoggedIn = useAuthStore().isLoggedIn

// Logout
await authStore.logout()
```

---

## 📊 Store Structure

Each store has:
```javascript
{
  state: {
    data: [],
    loading: false,
    error: null
  },
  getters: {
    // Computed properties
  },
  actions: {
    // API calls & mutations
  }
}
```

Access from component:
```javascript
const store = useXxxStore()
store.data        // State
store.loading     // Getter/State
await store.fetchData() // Action
```

---

## ✅ Validation Patterns

### Form Field Validation
```javascript
const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const validatePhone = (phone) => {
  return /^[\d\+\-\s()]+$/.test(phone)
}
```

### Form Submit Validation
```javascript
const validateForm = () => {
  const errors = {}
  if (!form.name) errors.name = 'Required'
  if (!validateEmail(form.email)) errors.email = 'Invalid'
  return Object.keys(errors).length === 0
}
```

---

## 🔄 Data Flow Diagram

```
User Action (Click)
    ↓
Component Method Call
    ↓
Store Action (async)
    ↓
API Service Call
    ↓
Axios (adds token, handles errors)
    ↓
Backend
    ↓
Response ← Error Handler ↓
    ↓
Store Updates State
    ↓
Component Re-renders (Reactive)
```

---

## 🐛 Debugging Checklist

**API Not Working?**
- [ ] Check `.env.local` has correct `VITE_API_BASE_URL`
- [ ] Backend running on that port?
- [ ] Check Network tab in DevTools
- [ ] Check API response format matches expected

**Token Issues?**
- [ ] Check localStorage has `token`
- [ ] Check token not expired (jwt.io decoder)
- [ ] Check Authorization header in Network tab
- [ ] Check backend accepting Bearer token

**Component Not Updating?**
- [ ] Check store is being imported correctly
- [ ] Check store action is being called (use DevTools Pinia)
- [ ] Check component template references store
- [ ] Check no errors in console

**Cart Not Persisting?**
- [ ] Check localStorage enabled in browser
- [ ] Check cartStore.saveCart() called after change
- [ ] Not in private/incognito mode?

---

## 📦 File Size Guide

| File | Target Size |
|------|------------|
| Main bundle | < 200KB |
| Route chunk | < 50KB |
| Vendor | < 150KB |
| CSS | < 50KB |

---

## 🚀 Performance Tips

✅ Use `defineAsyncComponent()` for heavy components
✅ Use `v-show` instead of `v-if` for frequently toggled elements
✅ Use `computed` for expensive calculations
✅ Use `ref` for simple values, `reactive` for objects
✅ Avoid watchers that trigger re-renders
✅ Lazy load images: `v-lazy` or IntersectionObserver

---

## 🎓 Learning Resources

1. **Vue 3 Docs**: https://vuejs.org
2. **Pinia Docs**: https://pinia.vuejs.org
3. **Vue Router**: https://router.vuejs.org
4. **Axios Docs**: https://axios-http.com

---

## 💡 Pro Tips

```javascript
// Debug stores easily
import { useProductStore } from '@/store/productsNew'
const store = useProductStore()
console.log(store.$state)      // See all state
console.log(store.$getters)    // See all getters

// Force update (last resort)
store.$patch({ products: [...newData] })

// Subscribe to changes
store.$subscribe((mutation) => {
  console.log('State changed:', mutation)
})
```

---

## ❌ Common Mistakes

❌ Calling API directly in component (use service)
❌ Not handling errors in async functions
❌ Not showing loading state during API call
❌ Storing sensitive data in localStorage
❌ Forgetting to add key to v-for
❌ Using arrow functions in methods (breaks `this`)
❌ Not validating form before submit

---

## ✅ Checklist Before Commit

- [ ] No `console.log` left
- [ ] No `console.error` not being handled
- [ ] All imports resolved
- [ ] Props validated
- [ ] Error handling added
- [ ] Loading states shown
- [ ] Mobile tested
- [ ] Forms validated
- [ ] Comments added for complex logic

---

## 🎯 Architecture at a Glance

```
API Layer (services/)
    ↓
State Layer (store/)
    ↓
Component Layer (components/)
    ↓
View Layer (pages/)
```

Each layer is independent and can be tested separately.

---

## 📞 Quick Troubleshoot Template

**Problem**: _______________
**Expected**: _______________
**Actual**: _______________

**Steps to reproduce**:
1. _______________
2. _______________

**Error message**: _______________

**Browser**: _______________
**DevTools Network tab**: _______________

---

**Last Updated**: April 2026
**Project**: Cheese Family Shop E-Commerce Frontend
**Vue Version**: 3.5+
**Pinia Version**: 3.0+

