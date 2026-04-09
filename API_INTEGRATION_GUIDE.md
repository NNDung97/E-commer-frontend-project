# API Integration Guide

## 🚀 Quick Start

### 1. Environment Setup

Create `.env.local` (copy from `.env.example`):
```bash
VITE_API_BASE_URL=http://localhost:3000
VITE_YOUR_GOOGLE_CLIENT_ID=your-google-client-id
VITE_ENV=development
VITE_API_TIMEOUT=30000
```

### 2. Test Connection

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` and check browser console for errors.

---

## 📡 API Endpoint Mapping

### **Authentication Endpoints**

| Method | Endpoint | Purpose | Service |
|--------|----------|---------|---------|
| POST | `/api/auth/register` | User registration | `authService.register()` |
| POST | `/api/auth/login` | User login | `authService.login()` |
| POST | `/api/auth/logout` | User logout | `authService.logout()` |
| POST | `/api/auth/refresh-token` | Refresh access token | `authService.refreshToken()` |
| GET | `/api/auth/me` | Get current user | `authService.getCurrentUser()` |
| POST | `/api/auth/google-login` | Google OAuth login | `authService.googleLogin()` |
| POST | `/api/auth/facebook-login` | Facebook OAuth login | `authService.facebookLogin()` |
| POST | `/api/auth/forgot-password` | Forgot password | `authService.forgotPassword()` |
| POST | `/api/auth/reset-password` | Reset password | `authService.resetPassword()` |
| POST | `/api/auth/verify-email` | Verify email | `authService.verifyEmail()` |

### **Products Endpoints**

| Method | Endpoint | Purpose | Service |
|--------|----------|---------|---------|
| GET | `/api/products` | Get all products (paginated) | `productsService.getProducts()` |
| GET | `/api/products/:id` | Get product details | `productsService.getProductById()` |
| GET | `/api/products/search` | Search products | `productsService.searchProducts()` |
| GET | `/api/products/filter` | Filter products | `productsService.filterProducts()` |
| GET | `/api/products/featured` | Get featured products | `productsService.getFeaturedProducts()` |
| GET | `/api/products/:id/reviews` | Get product reviews | `productsService.getProductReviews()` |
| POST | `/api/products/:id/reviews` | Add product review | `productsService.addReview()` |
| GET | `/api/products/:id/related` | Get related products | `productsService.getRelatedProducts()` |
| GET | `/api/categories` | Get all categories | `productsService.getCategories()` |
| GET | `/api/categories/:id/products` | Get products by category | `productsService.getByCategory()` |

### **Orders & Checkout**

| Method | Endpoint | Purpose | Service |
|--------|----------|---------|---------|
| POST | `/api/orders` | Create order | `ordersService.createOrder()` |
| GET | `/api/orders/my-orders` | Get user's orders | `ordersService.getUserOrders()` |
| GET | `/api/orders/:id` | Get order details | `ordersService.getOrderById()` |
| POST | `/api/orders/:id/cancel` | Cancel order | `ordersService.cancelOrder()` |
| PATCH | `/api/orders/:id/status` | Update order status (admin) | `ordersService.updateOrderStatus()` |
| POST | `/api/cart/validate-stock` | Validate stock | `ordersService.validateStock()` |
| POST | `/api/coupons/apply` | Apply coupon code | `ordersService.applyCoupon()` |
| POST | `/api/shipping/options` | Get shipping options | `ordersService.getShippingOptions()` |
| POST | `/api/shipping/calculate` | Calculate shipping cost | `ordersService.calculateShipping()` |
| POST | `/api/payments/process` | Process payment | `ordersService.processPayment()` |
| POST | `/api/payments/verify` | Verify payment | `ordersService.verifyPayment()` |

### **User Profile**

| Method | Endpoint | Purpose | Service |
|--------|----------|---------|---------|
| GET | `/api/users/profile` | Get user profile | `userService.getProfile()` |
| PATCH | `/api/users/profile` | Update profile | `userService.updateProfile()` |
| POST | `/api/users/change-password` | Change password | `userService.changePassword()` |
| GET | `/api/users/addresses` | Get saved addresses | `userService.getAddresses()` |
| POST | `/api/users/addresses` | Add address | `userService.addAddress()` |
| PATCH | `/api/users/addresses/:id` | Update address | `userService.updateAddress()` |
| DELETE | `/api/users/addresses/:id` | Delete address | `userService.deleteAddress()` |
| PATCH | `/api/users/addresses/:id/set-default` | Set default address | `userService.setDefaultAddress()` |
| GET | `/api/users/wishlist` | Get wishlist | `userService.getWishlist()` |
| POST | `/api/users/wishlist` | Add to wishlist | `userService.addToWishlist()` |
| DELETE | `/api/users/wishlist/:id` | Remove from wishlist | `userService.removeFromWishlist()` |
| POST | `/api/users/photo` | Upload profile photo | `userService.uploadProfilePhoto()` |
| GET | `/api/users/settings` | Get user settings | `userService.getSettings()` |
| PATCH | `/api/users/settings` | Update settings | `userService.updateSettings()` |

---

## 📝 Request/Response Formats

### Login Request
```javascript
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

// Response
{
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": {
    "id": "123",
    "email": "user@example.com",
    "displayname": "John Doe",
    "userrole": "customer"
  }
}
```

### Products List Request
```javascript
GET /api/products?page=1&limit=12&search=cheese&category=1&sort=newest&minPrice=0&maxPrice=1000

// Response
{
  "data": [
    {
      "id": "1",
      "name": "Cheddar Cheese",
      "price": 15.99,
      "originalPrice": 20.00,
      "image": "https://...",
      "description": "Premium cheddar",
      "category": "Cheese",
      "discount": 20,
      "stock": 100,
      "rating": 4.5,
      "reviews": 25
    }
  ],
  "total": 150,
  "page": 1,
  "pageSize": 12,
  "totalPages": 13
}
```

### Create Order Request
```javascript
POST /api/orders
{
  "customerName": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "address": "123 Main St",
  "city": "New York",
  "district": "Manhattan",
  "ward": "Ward 1",
  "notes": "Leave at door",
  "paymentMethod": "credit_card",
  "items": [
    {
      "id": "1",
      "name": "Product 1",
      "price": 20,
      "quantity": 2
    }
  ]
}

// Response
{
  "data": {
    "id": "ORD-001",
    "status": "pending",
    "totalAmount": 44.00,
    "createdAt": "2024-01-15"
  }
}
```

---

## 🔗 Usage Examples

### Example 1: Fetch Products with Filter

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { useProductStore } from '@/store/productsNew'

const productStore = useProductStore()

onMounted(async () => {
  // Load categories first
  await productStore.fetchCategories()
  
  // Fetch products
  await productStore.fetchProducts()
})

const handleSearch = async (query) => {
  productStore.setSearchQuery(query)
  // Store automatically calls fetchProducts()
}

const handleCategory = async (categoryId) => {
  productStore.setCategory(categoryId)
}
</script>

<template>
  <div>
    <input 
      @input="(e) => handleSearch(e.target.value)"
      placeholder="Search..."
    />
    
    <select @change="(e) => handleCategory(e.target.value)">
      <option v-for="cat in productStore.categories" :key="cat.id" :value="cat.id">
        {{ cat.name }}
      </option>
    </select>
    
    <div v-if="productStore.loading">Loading...</div>
    <div v-else>
      <ProductCard 
        v-for="product in productStore.products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>
```

### Example 2: Checkout Flow

```vue
<script setup>
import { useCartStore } from '@/store/cartNew'
import { useOrderStore } from '@/store/ordersNew'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const orderStore = useOrderStore()
const router = useRouter()

const handleCheckout = async (formData) => {
  try {
    // Validate stock first
    const isValid = await cartStore.validateStock()
    if (!isValid) {
      alert('Some items are out of stock')
      return
    }
    
    // Update form in store
    orderStore.updateCheckoutForm(formData)
    
    // Create order
    const order = await orderStore.createOrder(cartStore.items)
    
    // Clear cart and navigate
    cartStore.clearCart()
    router.push({ 
      name: 'order-success', 
      params: { orderId: order.id } 
    })
  } catch (error) {
    alert(error.message)
  }
}
</script>
```

### Example 3: Error Handling

```vue
<script setup>
import { ref } from 'vue'
import { productsService } from '@/services/api/products.service'

const products = ref([])
const error = ref(null)
const loading = ref(false)

const loadProducts = async () => {
  loading.value = true
  error.value = null
  
  try {
    const response = await productsService.getProducts({
      page: 1,
      limit: 12
    })
    products.value = response.data
  } catch (err) {
    // Error already formatted by axios interceptor
    error.value = err.message
    console.error('Failed to load products:', err)
  } finally {
    loading.value = false
  }
}

const handleRetry = () => {
  loadProducts()
}
</script>

<template>
  <div>
    <ErrorAlert
      v-if="error"
      :message="error"
      show-retry
      @retry="handleRetry"
    />
    
    <LoadingSpinner v-if="loading" />
    
    <EmptyState v-if="!loading && products.length === 0" />
    
    <ProductCard v-for="p in products" :key="p.id" :product="p" />
  </div>
</template>
```

---

## 🧪 Testing API Calls

### Using Postman/Insomnia

1. Import endpoints from service files
2. Set `Authorization: Bearer <token>` header
3. Test each endpoint

### Using Browser DevTools

```javascript
// In console
const token = localStorage.getItem('token')
fetch('http://localhost:3000/api/products', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
  .then(r => r.json())
  .then(data => console.log(data))
```

---

## ⚠️ Common Issues

### Issue: 401 Unauthorized
**Solution**: Token might be expired or invalid
- Clear localStorage: `localStorage.clear()`
- Login again
- Check token format in storage

### Issue: CORS Error
**Solution**: Backend not configured for CORS
- Check backend CORS settings
- Ensure `withCredentials: true` in axios config

### Issue: 404 Not Found
**Solution**: Endpoint doesn't exist
- Verify endpoint in service file matches backend
- Check backend routes are registered
- Check for typos in URL

### Issue: Timeout
**Solution**: API is slow or unreachable
- Check network tab in DevTools
- Increase `VITE_API_TIMEOUT` if needed
- Check backend is running

