<template>
  <form @submit.prevent="handleSubmit" class="checkout-form">
    <!-- Section 1: Shipping Address -->
    <div class="form-section">
      <h3 class="section-title">📍 Shipping Address</h3>

      <div class="form-group">
        <label>Full Name *</label>
        <input
          v-model="form.customerName"
          type="text"
          required
          placeholder="John Doe"
          @blur="validateField('customerName')"
        />
        <span v-if="errors.customerName" class="error-message">
          {{ errors.customerName }}
        </span>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Email *</label>
          <input
            v-model="form.email"
            type="email"
            required
            placeholder="john@example.com"
            @blur="validateField('email')"
          />
          <span v-if="errors.email" class="error-message">
            {{ errors.email }}
          </span>
        </div>
        <div class="form-group">
          <label>Phone *</label>
          <input
            v-model="form.phone"
            type="tel"
            required
            placeholder="+1234567890"
            @blur="validateField('phone')"
          />
          <span v-if="errors.phone" class="error-message">
            {{ errors.phone }}
          </span>
        </div>
      </div>

      <div class="form-group">
        <label>Address *</label>
        <input
          v-model="form.address"
          type="text"
          required
          placeholder="123 Main Street"
          @blur="validateField('address')"
        />
        <span v-if="errors.address" class="error-message">
          {{ errors.address }}
        </span>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>City *</label>
          <input
            v-model="form.city"
            type="text"
            required
            placeholder="New York"
            @blur="validateField('city')"
          />
          <span v-if="errors.city" class="error-message">
            {{ errors.city }}
          </span>
        </div>
        <div class="form-group">
          <label>District</label>
          <input
            v-model="form.district"
            type="text"
            placeholder="District 1"
          />
        </div>
        <div class="form-group">
          <label>Ward</label>
          <input
            v-model="form.ward"
            type="text"
            placeholder="Ward 1"
          />
        </div>
      </div>

      <div class="form-group">
        <label>Order Notes (Optional)</label>
        <textarea
          v-model="form.notes"
          placeholder="Leave package at door..."
          rows="3"
        ></textarea>
      </div>
    </div>

    <!-- Section 2: Payment Method -->
    <div class="form-section">
      <h3 class="section-title">💳 Payment Method</h3>

      <div class="payment-options">
        <label class="payment-option">
          <input
            v-model="form.paymentMethod"
            type="radio"
            value="credit_card"
          />
          <span class="option-label">
            💳 Credit Card / Debit Card
          </span>
        </label>
        <label class="payment-option">
          <input
            v-model="form.paymentMethod"
            type="radio"
            value="paypal"
          />
          <span class="option-label">
            🅿️ PayPal
          </span>
        </label>
        <label class="payment-option">
          <input
            v-model="form.paymentMethod"
            type="radio"
            value="bank_transfer"
          />
          <span class="option-label">
            🏦 Bank Transfer
          </span>
        </label>
        <label class="payment-option">
          <input
            v-model="form.paymentMethod"
            type="radio"
            value="cod"
          />
          <span class="option-label">
            📦 Cash on Delivery
          </span>
        </label>
      </div>

      <!-- Credit Card Form (only show for credit_card) -->
      <div v-if="form.paymentMethod === 'credit_card'" class="credit-card-form">
        <div class="form-group">
          <label>Card Number *</label>
          <input
            v-model="cardData.number"
            type="text"
            placeholder="1234 5678 9012 3456"
            maxlength="19"
            @input="formatCardNumber"
          />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Expiry Date *</label>
            <input
              v-model="cardData.expiry"
              type="text"
              placeholder="MM/YY"
              maxlength="5"
              @input="formatExpiry"
            />
          </div>
          <div class="form-group">
            <label>CVV *</label>
            <input
              v-model="cardData.cvv"
              type="text"
              placeholder="123"
              maxlength="3"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Error Alert -->
    <ErrorAlert
      v-if="submitError"
      :message="submitError"
      dismissible
      @close="submitError = null"
    />

    <!-- Submit Button -->
    <button
      type="submit"
      class="btn-submit"
      :disabled="loading || cartStore.items.length === 0"
    >
      <span v-if="!loading">
        Place Order - ${{ orderStore.total.toFixed(2) }}
      </span>
      <span v-else>
        Processing...
      </span>
    </button>

    <!-- Terms & Conditions -->
    <p class="terms-text">
      By placing an order, you agree to our
      <a href="#" @click.prevent>Terms and Conditions</a>
      and
      <a href="#" @click.prevent>Privacy Policy</a>
    </p>
  </form>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/store/cartNew'
import { useOrderStore } from '@/store/ordersNew'
import ErrorAlert from '../base/ErrorAlert.vue'

const router = useRouter()
const cartStore = useCartStore()
const orderStore = useOrderStore()

const form = ref({
  customerName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  district: '',
  ward: '',
  notes: '',
  paymentMethod: 'credit_card',
})

const cardData = ref({
  number: '',
  expiry: '',
  cvv: '',
})

const errors = ref({})
const submitError = ref(null)
const loading = ref(false)

const total = computed(() => {
  return cartStore.total
})

// ═══════════════════════════════════════════════════════════
// Form Validation
// ═══════════════════════════════════════════════════════════
const validateField = (fieldName) => {
  switch (fieldName) {
    case 'customerName':
      if (!form.value.customerName?.trim()) {
        errors.value.customerName = 'Name is required'
      } else if (form.value.customerName.length < 2) {
        errors.value.customerName = 'Name must be at least 2 characters'
      } else {
        delete errors.value.customerName
      }
      break

    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!form.value.email?.trim()) {
        errors.value.email = 'Email is required'
      } else if (!emailRegex.test(form.value.email)) {
        errors.value.email = 'Invalid email format'
      } else {
        delete errors.value.email
      }
      break

    case 'phone':
      const phoneRegex = /^[\d\+\-\s()]+$/
      if (!form.value.phone?.trim()) {
        errors.value.phone = 'Phone is required'
      } else if (!phoneRegex.test(form.value.phone)) {
        errors.value.phone = 'Invalid phone format'
      } else {
        delete errors.value.phone
      }
      break

    case 'address':
      if (!form.value.address?.trim()) {
        errors.value.address = 'Address is required'
      } else if (form.value.address.length < 5) {
        errors.value.address = 'Address must be at least 5 characters'
      } else {
        delete errors.value.address
      }
      break

    case 'city':
      if (!form.value.city?.trim()) {
        errors.value.city = 'City is required'
      } else {
        delete errors.value.city
      }
      break
  }
}

const validateForm = () => {
  validateField('customerName')
  validateField('email')
  validateField('phone')
  validateField('address')
  validateField('city')

  return Object.keys(errors.value).length === 0
}

// ═══════════════════════════════════════════════════════════
// Card Formatting
// ═══════════════════════════════════════════════════════════
const formatCardNumber = (event) => {
  let value = event.target.value.replace(/\s/g, '')
  value = value.substring(0, 16)
  value = value.replace(/(\d{4})/g, '$1 ').trim()
  cardData.value.number = value
}

const formatExpiry = (event) => {
  let value = event.target.value.replace(/\D/g, '')
  if (value.length >= 2) {
    value = value.substring(0, 2) + '/' + value.substring(2, 4)
  }
  cardData.value.expiry = value
}

// ═══════════════════════════════════════════════════════════
// Submit Handler
// ═══════════════════════════════════════════════════════════
const handleSubmit = async () => {
  submitError.value = null

  // Validate form
  if (!validateForm()) {
    submitError.value = 'Please fill in all required fields correctly'
    return
  }

  // Validate cart
  if (cartStore.items.length === 0) {
    submitError.value = 'Your cart is empty'
    return
  }

  loading.value = true

  try {
    // Validate stock
    const isValid = await cartStore.validateStock()
    if (!isValid) {
      submitError.value = 'Some items are out of stock. Please review your cart.'
      return
    }

    // Update order form
    orderStore.updateCheckoutForm(form.value)

    // Create order
    const order = await orderStore.createOrder(cartStore.items)

    // Clear cart
    cartStore.clearCart()

    // Redirect to success page
    router.push({
      name: 'order-success',
      params: { orderId: order.id },
    })
  } catch (error) {
    console.error('Checkout error:', error)
    submitError.value =
      error.message ||
      'Failed to place order. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.checkout-form {
  max-width: 600px;
  margin: 0 auto;
}

.form-section {
  background: white;
  border-radius: 8px;
  padding: 24px;
  margin-bottom: 20px;
  border: 1px solid #eee;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 20px 0;
  color: #333;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
}

.error-message {
  display: block;
  color: #e74c3c;
  font-size: 12px;
  margin-top: 4px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}

.payment-options {
  display: grid;
  gap: 12px;
  margin-bottom: 20px;
}

.payment-option {
  display: flex;
  align-items: center;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.payment-option:hover {
  border-color: #3498db;
  background: #f9f9f9;
}

.payment-option input {
  margin-right: 10px;
  cursor: pointer;
}

.payment-option input:checked ~ .option-label {
  color: #3498db;
  font-weight: 600;
}

.option-label {
  font-size: 14px;
  color: #333;
}

.credit-card-form {
  background: #f9f9f9;
  padding: 16px;
  border-radius: 6px;
  margin-top: 12px;
}

.btn-submit {
  width: 100%;
  padding: 14px;
  background: #27ae60;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  margin-bottom: 16px;
}

.btn-submit:hover:not(:disabled) {
  background: #229954;
}

.btn-submit:disabled {
  background: #95a5a6;
  cursor: not-allowed;
}

.terms-text {
  text-align: center;
  font-size: 12px;
  color: #999;
  margin: 0;
}

.terms-text a {
  color: #3498db;
  text-decoration: none;
}

.terms-text a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .form-section {
    padding: 16px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
