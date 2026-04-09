<script setup lang="ts">
import ChinhSach from '../pages/chinh-sach.vue';

</script>

<template>
    <footer class="footer py-4">
        <div class="container">
            <div class="row text-center align-items-center">
            <div class="col-12 mb-3">
                <!-- <div class="row main-info align-items-center"> -->
                <router-link :to="{name: 'ChinhSach', query: {loai: 'bao-mat'}}" class="item-info col-lg-3 col-md-6 col-12">CHÍNH SÁCH BẢO MẬT</router-link>
                <router-link :to="{name: 'ChinhSach', query: {loai: 'huong-dan-thanh-toan'}}" class="item-info col-lg-3 col-md-6 col-12">HƯỚNG DẪN THANH TOÁN</router-link>
                <router-link :to="{name: 'ChinhSach', query: {loai: 'van-chuyen'}}" class="item-info col-lg-3 col-md-6 col-12">CHÍNH SÁCH VẬN CHUYỂN</router-link>
                <router-link :to="{name: 'ChinhSach', query: {loai: 'tra-hang-hoan-tien'}}" class="item-info col-lg-3 col-md-6 col-12">CHÍNH SÁCH TRẢ HÀNG VÀ HOÀN TIỀN</router-link>
                <!-- </div> -->
            </div>
            </div>
            <div class="row justify-content-around text-center">
            <div
                class="contact-methods col-4 col-sm-6 d-flex flex-wrap justify-content-center gap-3 flex-column"
            >
                <p class="my-4">LIÊN HỆ CHÚNG TÔI</p>
                <div class="d-flex flex-wrap justify-content-center gap-3">
                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <i class="fab fa-facebook-f"></i>
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <i class="fab fa-tiktok"></i>
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <i class="fab fa-youtube"></i>
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <i class="fab fa-instagram"></i>
                </div>
                </div>
                <p class="my-4">ĐƠN VỊ VẬN CHUYỂN</p>
                <div class="d-flex flex-wrap justify-content-center gap-3">
                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <img
                    src="/public/delivery/cheesefamilydelivery.png"
                    alt="Cheese Family Delivery"
                    title="Giao hàng nhà Chee"
                    />
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <img src="https://www.ems.post/sites/default/files/styles/operator_logo/public/operator-logos/operator_logo_ems_133.jpg?itok=d09FKJ7z" alt="EMS" 
                    title="EMS Express"/>
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <img src="https://storage.googleapis.com/futa-express-web-cms-prod/LOGO_FUTA_GROUP_2023_02_1af51d9108/LOGO_FUTA_GROUP_2023_02_1af51d9108.png" alt="FUTA" 
                    title="Futa Express"/>
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <img src="https://cdn.haitrieu.com/wp-content/uploads/2022/05/Logo-GHN-Slogan-En-350x117.png" alt="GHN" 
                    title="GHN Express"/>
                </div>
                </div>
            </div>
            <div class="col-4 col-sm-6">
                <div
                class="payment-methods d-flex flex-wrap justify-content-center gap-3 flex-column"
                >
                <p class="my-4">CÁCH THỨC THANH TOÁN</p>
                <div class="d-flex flex-wrap justify-content-center gap-3">
                    <div class="payment-item col-xl-4 col-lg-4 col-sm-6">
                    <img src="/public/payment_method/internetbanking.png" alt="Internet Banking" />
                    </div>
                    <div class="payment-item col-xl-4 col-lg-4 col-sm-6">
                    <img src="/public/payment_method/mastercard.png" alt="MasterCard" />
                    </div>
                    <div class="payment-item col-xl-4 col-lg-4 col-sm-6">
                    <img src="/public/payment_method/zalopay.png" alt="ZaloPay" />
                    </div>
                    <div class="payment-item col-xl-4 col-lg-4 col-sm-6">
                    <img src="/public/payment_method/tienmat.png" alt="Tiền mặt" />
                    </div>
                    <div class="payment-item col-xl-4 col-lg-4 col-sm-6">
                    <img src="/public/payment_method/visa.png" alt="VISA" />
                    </div>
                    <div class="payment-item col-xl-4 col-lg-4 col-sm-6">
                    <img src="/public/payment_method/momo.png" alt="Momo" />
                    </div>
                </div>
                </div>
            </div>
            </div>
            <div class="row text-center">
            <div class="col-12 mt-4">
                <p class="mb-0">© {{ new Date().getFullYear() }} - Bản quyền thuộc về
                <strong>Cheese Family Shop</strong>. All rights reserved.</p>
            </div>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(135deg, var(--color-accent-navy) 0%, var(--color-text-dark) 100%);
  color: var(--color-text-light);
  margin-top: 60px;
  border-top: 3px solid var(--color-primary);
}

.footer p {
  margin: 0;
  color: rgba(255, 255, 255, 0.9);
}

.main-info {
  gap: 16px;
  margin-bottom: 36px;
  padding-bottom: 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.item-info {
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  padding: 12px 8px !important;
  transition: var(--transition-fast);
  position: relative;
  color: var(--color-text-light) !important;
  text-decoration: none;
}

.item-info::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--color-accent-yellow), transparent);
  transition: width 0.3s ease;
}

.item-info:hover {
  color: var(--color-accent-yellow) !important;
}

.item-info:hover::after {
  width: 100%;
}

.contact-methods,
.payment-methods {
  padding: 20px 0;
}

.contact-methods p,
.payment-methods p {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--color-accent-yellow);
  margin: 24px 0 !important;
}

.contact-item {
  /* width: 56px; */
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: var(--transition-smooth);
  cursor: pointer;
}

.contact-item:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  transform: translateY(-4px);
  box-shadow: 0 6px 20px rgba(0, 180, 216, 0.3);
}

.contact-item i {
  font-size: 1.5rem;
  color: var(--color-text-light);
  transition: var(--transition-fast);
}

.contact-item:hover i {
  color: white;
  transform: scale(1.2);
}

.contact-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* filter: brightness(0) invert(1); */
  transition: var(--transition-fast);
}

.contact-item:hover img {
  filter: brightness(1) invert(0);
}

.payment-item {
  width: 70px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.15);
  transition: var(--transition-fast);
  padding: 4px;
}

.payment-item:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: var(--color-accent-yellow);
  transform: translateY(-2px);
}

.payment-item img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.copyright {
  text-align: center;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);
}

.copyright p {
  margin: 0;
}

.copyright strong {
  color: var(--color-accent-yellow);
  font-weight: 700;
}

@media (max-width: 768px) {
  .footer {
    padding: 32px 16px !important;
  }

  .main-info {
    flex-direction: column;
    gap: 8px;
    margin-bottom: 24px;
  }

  .item-info {
    font-size: 0.8rem;
    padding: 8px 4px !important;
  }

  .contact-methods,
  .payment-methods {
    padding: 16px 0;
  }

  .contact-methods p,
  .payment-methods p {
    font-size: 0.9rem;
    margin: 16px 0 !important;
  }

  .contact-item {
    width: 48px;
    height: 48px;
  }

  .payment-item {
    width: 60px;
    height: 45px;
  }
}
</style>