# Development Checklist

## ✅ Project Setup

- [ ] Clone repository
- [ ] Install dependencies: `npm install`
- [ ] Create `.env.local` from `.env.example`
- [ ] Set `VITE_API_BASE_URL` to backend URL
- [ ] Set Google Client ID if using OAuth
- [ ] Run dev server: `npm run dev`
- [ ] Verify hot module replacement works
- [ ] Test network tab shows API calls

---

## 🔐 Authentication

### Setup
- [ ] Backend auth endpoints working (login, register, refresh)
- [ ] `authService.js` endpoints match backend
- [ ] JWT token structure understood (check `.payload` in jwt.io)
- [ ] Refresh token endpoint implemented

### Testing
- [ ] Can register new account
- [ ] Can login with email/password
- [ ] Token stored in localStorage
- [ ] Authorization header added to requests
- [ ] Token refresh works after expiry
- [ ] Logout clears data and redirects
- [ ] Session persists on page reload (loadUser works)
- [ ] Roles/permissions working (if applicable)

### Optional
- [ ] Google OAuth login working
- [ ] Facebook OAuth login working
- [ ] Forgot password flow working
- [ ] Email verification working

---

## 🛍️ Products & Categories

### Setup
- [ ] `productsService.js` endpoints match backend
- [ ] Product model has: id, name, price, image, description, stock, category
- [ ] `useProductStore` actions working
- [ ] Categories endpoint implemented

### Features
- [ ] Products list displays correctly
- [ ] Product images load
- [ ] Pagination works (prev/next buttons)
- [ ] Search functionality works
- [ ] Category filter works
- [ ] Price range filter works
- [ ] Sort options work (newest, price, popularity)
- [ ] Product details page works
- [ ] Stock availability shown
- [ ] Related products display

### Performance
- [ ] Images are optimized (not huge file sizes)
- [ ] Lazy loading works for images
- [ ] Pagination limits API responses
- [ ] Filters don't cause too many requests
- [ ] Code splitting for product pages

---

## 🛒 Shopping Cart

### Setup
- [ ] Cart store actions working
- [ ] Cart persists in localStorage
- [ ] `CartSummary` component displays correctly

### Features
- [ ] Add to cart works
- [ ] Remove from cart works
- [ ] Update quantity works (only while in stock)
- [ ] Cart total calculates correctly
- [ ] Tax calculation correct
- [ ] Shipping cost correct
- [ ] Clear cart button works
- [ ] Out of stock items handled
- [ ] Cart count badge updates

### Testing
- [ ] Add item → verify in cart
- [ ] Increase quantity → total updates
- [ ] Decrease to 0 → item removed
- [ ] Refresh page → cart persists
- [ ] Add same item twice → quantity increases (not duplicate)

---

## 💳 Checkout & Orders

### Setup
- [ ] `ordersService.js` endpoints ready
- [ ] `useOrderStore` actions working
- [ ] Payment gateway configured (optional: Stripe, PayPal)

### Form Validation
- [ ] Customer name required
- [ ] Email format validated
- [ ] Phone format validated
- [ ] Address required
- [ ] City required
- [ ] All fields before submit

### Checkout Flow
- [ ] Cart shows on checkout page
- [ ] Order form displays
- [ ] Can fill form
- [ ] Form validation works
- [ ] Stock validation before creating order
- [ ] Order created successfully
- [ ] Order ID returned
- [ ] User redirected to success page
- [ ] Order appears in user orders

### Payment (if applicable)
- [ ] Payment form secure (HTTPS)
- [ ] Payment gateway integration working
- [ ] Test payment processing
- [ ] Order status updates after payment
- [ ] Email confirmation sent

---

## 👤 User Profile

### Setup
- [ ] `userService.js` endpoints ready
- [ ] User profile page accessible

### Features
- [ ] View profile information
- [ ] Edit profile (name, email, etc.)
- [ ] Change password
- [ ] Manage addresses (add, edit, delete)
- [ ] Set default address
- [ ] View order history
- [ ] View wishlist
- [ ] Profile photo upload
- [ ] Update preferences

### Testing
- [ ] Data loads correctly
- [ ] Changes save to backend
- [ ] Page refreshes show updated data
- [ ] Cannot edit others' profiles
- [ ] Address list works
- [ ] Wishlist works

---

## 🎨 UI/UX

### Loading States
- [ ] Loading spinner shows during API calls
- [ ] Skeleton loaders for product lists
- [ ] Button states (disabled while loading)
- [ ] Prevents multiple submissions

### Error Handling
- [ ] Error messages display clearly
- [ ] User can retry after error
- [ ] Network errors handled
- [ ] 404 errors caught
- [ ] 500 errors caught
- [ ] Timeout handled

### Empty States
- [ ] No products → shows empty state
- [ ] No orders → shows empty state
- [ ] Search with no results → shows empty state
- [ ] Empty cart → shows empty cart message

### Responsive Design
- [ ] Desktop layout (1200px+)
- [ ] Tablet layout (768px - 1199px)
- [ ] Mobile layout (< 768px)
- [ ] Navigation works on mobile
- [ ] Touch targets adequate size (44px+)
- [ ] Text readable without zoom
- [ ] No horizontal scroll
- [ ] Images responsive

### Animations
- [ ] Hover effects smooth
- [ ] Loading animations not jarring
- [ ] Page transitions smooth
- [ ] No infinite loading loops

---

## 🔒 Security

### Auth & API
- [ ] No sensitive data in localStorage (only token)
- [ ] Token refreshes secure (no token in URL)
- [ ] HTTPS used in production
- [ ] CORS configured properly
- [ ] API validates all inputs

### Frontend
- [ ] No passwords logged to console
- [ ] No API keys in client code
- [ ] Environment variables used for config
- [ ] XSS protection (Vue escapes by default)
- [ ] CSRF tokens if needed
- [ ] SQL injection not possible (API handles it)

---

## 📱 Performance

### Loading Performance
- [ ] First Contentful Paint < 2s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Time to Interactive < 3.5s
- [ ] Cumulative Layout Shift < 0.1

### Runtime Performance
- [ ] Smooth scrolling (60 fps)
- [ ] No janky animations
- [ ] Smooth hover effects
- [ ] Quick search results

### Bundle Size
- [ ] Main bundle < 200KB (gzipped)
- [ ] Route chunks < 50KB each
- [ ] No unused dependencies
- [ ] CSS properly scoped

---

## ✍️ Code Quality

### Naming
- [ ] Components: PascalCase (ProductCard.vue)
- [ ] Files: kebab-case (product-card.vue)
- [ ] Functions: camelCase (fetchProducts)
- [ ] Constants: CONSTANT_CASE (MAX_PRICE)
- [ ] Store names: useXxx (useProductStore)

### Structure
- [ ] Components organized by feature
- [ ] Services separated from components
- [ ] One store per domain
- [ ] Consistent file structure
- [ ] No long files (< 300 lines)

### Practices
- [ ] Imports sorted (external, then local)
- [ ] No console.log in production
- [ ] No commented code
- [ ] Props validated
- [ ] Emits documented
- [ ] Reusable logic in composables
- [ ] No duplicate code

---

## 🧪 Testing (Optional)

### Unit Tests
- [ ] Store actions tested
- [ ] Service functions mocked
- [ ] Edge cases covered
- [ ] Error handling tested

### Component Tests
- [ ] Props validation tested
- [ ] User interactions tested
- [ ] Event emissions tested
- [ ] Loading states tested

### Integration Tests
- [ ] Full checkout flow works
- [ ] Auth flow works
- [ ] Product listing works

---

## 📚 Documentation

- [ ] README.md explains how to run project
- [ ] ARCHITECTURE.md explains structure
- [ ] API_INTEGRATION_GUIDE.md has endpoint mappings
- [ ] Code comments for complex logic
- [ ] Component props documented
- [ ] Store actions documented

---

## 🚀 Deployment

### Before Deploy
- [ ] All tests passing
- [ ] No console errors
- [ ] No console warnings (or documented)
- [ ] Staging environment works
- [ ] Performance acceptable
- [ ] Security review done

### Configuration
- [ ] Environment variables set
- [ ] API base URL correct
- [ ] Google Client ID correct (if used)
- [ ] No debug code enabled

### Build
- [ ] Build completes: `npm run build`
- [ ] No build errors
- [ ] Bundle size acceptable
- [ ] Preview works: `npm run preview`

### Post-Deploy
- [ ] Monitor for errors
- [ ] Check analytics
- [ ] Monitor performance
- [ ] Check user feedback

---

## 🐛 Common Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| 401 errors | Token expired | Refresh token logic, clear localStorage, re-login |
| CORS error | Backend not allowing | Check backend CORS config |
| 404 on product | Wrong product ID | Verify ID format matches backend |
| Slow pagination | Too many items | Add pagination limit, increase page size |
| Memory leak | Unsubscribed watchers | Use cleanup in components |
| Images not loading | Wrong path | Check public folder and img src |
| Cart not persisting | localStorage disabled | Check browser settings |

---

## 📞 Support

For issues:
1. Check browser console for errors
2. Check Network tab in DevTools
3. Review ARCHITECTURE.md
4. Review API_INTEGRATION_GUIDE.md
5. Check backend logs
6. Ask team for help

