# 🚀 Quick Setup Guide - Cheese Family Shop Frontend

## ⚡ 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Create Environment File
```bash
# Copy .env.example to .env.local
cp .env.example .env.local

# Edit .env.local with your values:
VITE_API_BASE_URL=http://localhost:3000
VITE_YOUR_GOOGLE_CLIENT_ID=your-google-client-id-here
```

### 3. Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 📁 Project Structure

```
src/
├── components/              # Reusable Vue components
│   ├── base/               # Base components (Loading, Error, Empty)
│   ├── products/           # Product components
│   ├── cart/              # Cart components
│   └── checkout/          # Checkout components
├── pages/                 # Page-level components
├── store/                 # Pinia state management
├── services/api/          # API service layer
├── router/                # Vue Router configuration
├── lib/axios.js           # HTTP client with interceptors
└── layouts/               # Layout components
```

---

## 🔑 Key Features Ready to Use

### ✅ Authentication
- Login/Register with email & password
- Google OAuth login
- Auto token refresh
- Persistent session

**Files**: `src/store/auth.js`, `src/services/api/auth.service.js`

### ✅ Products
- List with pagination (12 items/page)
- Search by name
- Filter by category & price
- Sort by newest/price/popular

**Files**: `src/store/productsNew.js`, `src/components/products/ProductList.vue`

### ✅ Shopping Cart
- Add/remove products
- Update quantity
- Calculate totals (with tax & shipping)
- Persist to localStorage

**Files**: `src/store/cartNew.js`, `src/components/cart/CartSummary.vue`

### ✅ Checkout
- Shipping address form
- Payment method selection
- Form validation
- Order creation

**Files**: `src/store/ordersNew.js`, `src/components/checkout/CheckoutForm.vue`

### ✅ Base Components
- **LoadingSpinner** - For loading states
- **ErrorAlert** - For error messages with retry
- **EmptyState** - For empty lists
- **Pagination** - For product pagination
- **SkeletonLoader** - For skeleton loading

**Files**: `src/components/base/`

---

## 📡 API Integration

### Backend Requirements (NestJS)

Your backend should provide these endpoints:

**Auth**
- POST `/api/auth/login` - Login
- POST `/api/auth/register` - Register
- POST `/api/auth/refresh-token` - Refresh Access Token
- GET `/api/auth/me` - Get current user
- POST `/api/auth/logout` - Logout

**Products**
- GET `/api/products?page=1&limit=12&search=x&category=x&sort=x` - List products
- GET `/api/products/:id` - Get product details
- GET `/api/categories` - Get categories

**Orders**
- POST `/api/orders` - Create order
- GET `/api/orders/my-orders` - Get user's orders
- GET `/api/orders/:id` - Get order details
- POST `/api/cart/validate-stock` - Validate stock

**User**
- GET `/api/users/profile` - Get profile
- PATCH `/api/users/profile` - Update profile
- GET `/api/users/addresses` - Get addresses
- POST `/api/users/addresses` - Add address

### How API Calls Work

1. **Component triggers action** → User clicks "Add to Cart"
2. **Store action is called** → `cartStore.addToCart(product)`
3. **Service is called** → `orderService.validateStock()`
4. **Axios sends request** → Interceptor adds Authorization header
5. **Response handled** → State updated automatically
6. **Component re-renders** → UI updates

**Example**:
```javascript
// In component
import { useProductStore } from '@/store/productsNew'

const productStore = useProductStore()

// Trigger action
await productStore.fetchProducts() // Automatically calls API

// Data is now in store
console.log(productStore.products) // ← Component watches this
```

---

## ✏️ Customization Tips

### 1. Update Product Model
If your backend has different product field names:

```javascript
// src/store/productsNew.js - Update the action
async fetchProducts() {
  const response = await apiClient.get('/api/products', { params })
  
  // Map your API response to expected format
  this.products = response.data.products.map(p => ({
    id: p._id,              // Your API field
    name: p.productName,    // Your API field
    price: p.productPrice,  // Your API field
    image: p.thumbnail,     // Your API field
    stock: p.quantity,      // Your API field
  }))
}
```

### 2. Customize Colors
Edit `src/assets/app.css` for global styles or add Tailwind CSS.

### 3. Add Email Validation
In `src/services/api/orders.service.js`, update the order creation:

```javascript
async createOrder(orderData) {
  // Add validation before sending
  if (!this.isValidEmail(orderData.email)) {
    throw new Error('Invalid email')
  }
  // ... rest of code
}
```

### 4. Add Discount/Coupon
In `src/store/ordersNew.js`, add:

```javascript
async applyCoupon(code) {
  const response = await ordersService.applyCoupon(code, this.total)
  this.discount = response.discountAmount
  // Use in total calculation
}
```

---

## 🧪 Testing Checklist

Before deployment, verify these work:

- [ ] **Auth**: Can login/register/logout
- [ ] **Products**: Can browse and search
- [ ] **Cart**: Can add/remove items, total calculates
- [ ] **Checkout**: Can fill form and submit order
- [ ] **Profile**: Can view/edit profile
- [ ] **Mobile**: Layout works on phones
- [ ] **Errors**: Error messages display properly
- [ ] **Loading**: Loading states show

---

## 🐛 Troubleshooting

### Issue: 404 errors on API calls
**Solution**: Check `VITE_API_BASE_URL` in `.env.local` matches backend URL

### Issue: 401 Unauthorized
**Solution**: Backend auth endpoints not working. Check:
1. Backend is running
2. Login endpoint returns `accessToken` in response
3. Token is being saved to localStorage

### Issue: CORS errors
**Solution**: Backend needs CORS configuration. Add to NestJS:
```typescript
@NestApplication.enableCors({
  origin: 'http://localhost:5173',
  credentials: true
})
```

### Issue: Images not loading
**Solution**: Check image URLs start with `http://` or use `/public/` paths

### Issue: Cart not persisting
**Solution**: Browser storage might be disabled. Check:
1. Cookies enabled in browser
2. localStorage not cleared
3. Private/Incognito mode disabled

---

## 📚 Documentation Files

- **ARCHITECTURE.md** - Project structure & design patterns
- **API_INTEGRATION_GUIDE.md** - Complete API endpoint mapping
- **DEVELOPMENT_CHECKLIST.md** - Feature & QA checklist

---

## 🚀 Build & Deploy

### Production Build
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

### Environment for Production
```
VITE_API_BASE_URL=https://api.production.com
VITE_YOUR_GOOGLE_CLIENT_ID=your-prod-client-id
```

---

## 🔐 Security Checklist

- [ ] Never commit `.env.local` (add to `.gitignore`)
- [ ] No sensitive data in frontend code
- [ ] HTTPS used in production
- [ ] JWT tokens only in localStorage
- [ ] API validates all inputs
- [ ] CORS properly configured
- [ ] Rate limiting on API

---

## 📱 Responsive Design

The app works on:
- **Desktop** (1200px+) - Full layout
- **Tablet** (768px-1199px) - Optimized grid
- **Mobile** (< 768px) - Single column, touch-friendly

Test on real devices or use DevTools device emulation.

---

## 🎯 Next Steps

1. **Configure Backend**
   - Implement all API endpoints
   - Set up CORS
   - Test with Postman/Insomnia

2. **Customize Components**
   - Update colors in CSS
   - Add your logo to NavBar
   - Customize checkout form

3. **Add More Features**
   - Wishlist
   - Reviews & ratings
   - Coupon codes
   - Email notifications

4. **Performance**
   - Enable caching headers
   - Optimize images
   - Monitor bundle size

5. **Analytics**
   - Setup Google Analytics
   - Track user behavior
   - Monitor errors

---

## 📞 Getting Help

1. Check **ARCHITECTURE.md** for design patterns
2. Check **API_INTEGRATION_GUIDE.md** for endpoints
3. Check browser DevTools Console for errors
4. Check Network tab to see API responses
5. Read component comments for usage examples

---

## 💡 Pro Tips

✅ Use Vue DevTools extension to inspect Pinia stores
✅ Use Network tab in DevTools to debug API calls
✅ Use `console.table()` to pretty-print arrays
✅ Use Error boundaries to catch component errors
✅ Use code splitting for better performance

---

Happy coding! 🎉

