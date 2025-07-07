<script setup>
import TopHeader from '../layouts/TopHeader.vue';
import NavBar from '../layouts/NavBar.vue';
import ImageSlider from '../layouts/ImageSlider.vue';
import Footer from '../layouts/Footer.vue';
import Product_Catalog from '../layouts/Product_Catalog.vue';
import FlashSale from '../layouts/FlashSale.vue';
import BestSeller from '../layouts/BestSeller.vue';
import { useStickyNavbar } from '../utils/headeranimation.js';
useStickyNavbar()
</script>

<template>
    <TopHeader />
    <NavBar />
    <ImageSlider />
    <Product_Catalog />
    <FlashSale />
    <BestSeller />
    <Footer />
</template>