<script setup lang="ts">
import ChinhSach from '../pages/chinh-sach.vue';

</script>

<template>
    <footer class="footer py-4">
        <div class="container">
            <div class="row text-center align-items-center">
            <div class="col-12 mb-3">
                <div class="row main-info align-items-center">
                <router-link :to="{name: 'ChinhSach', query: {loai: 'bao-mat'}}" class="item-info col-xl-3 col-sm-6">CHÍNH SÁCH BẢO MẬT</router-link>
                <router-link :to="{name: 'ChinhSach', query: {loai: 'huong-dan-thanh-toan'}}" class="item-info col-xl-3 col-sm-6">HƯỚNG DẪN THANH TOÁN</router-link>
                <router-link :to="{name: 'ChinhSach', query: {loai: 'van-chuyen'}}" class="item-info col-xl-3 col-sm-6">CHÍNH SÁCH VẬN CHUYỂN</router-link>
                <router-link :to="{name: 'ChinhSach', query: {loai: 'tra-hang-hoan-tien'}}" class="item-info col-xl-3 col-sm-6">CHÍNH SÁCH TRẢ HÀNG VÀ HOÀN TIỀN</router-link>
                </div>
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
                    />
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <img src="" alt="EMS" />
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <img src="" alt="FUTA" />
                </div>

                <div class="contact-item col-xl-2 col-lg-4 col-sm-6">
                    <img src="" alt="GHN" />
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