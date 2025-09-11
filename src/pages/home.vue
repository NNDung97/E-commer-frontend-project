<script setup>
// import TopHeader from '../layouts/TopHeader.vue';
import NavBar from '../layouts/NavBar.vue';
import ImageSlider from '../layouts/ImageSlider.vue';
import Slider from '../layouts/Slider.vue';
import Footer from '../layouts/Footer.vue';
import Product_Catalog from '../layouts/Product_Catalog.vue';
import FlashSale from '../layouts/FlashSale.vue';
import BestSeller from '../layouts/BestSeller.vue';
import Brand from '../layouts/brand.vue';
import { useStickyNavbar } from '../utils/headeranimation.js';
useStickyNavbar()
</script>

<template>
    <header>
        <!-- <TopHeader /> -->
        <NavBar />
    </header>
    <body>
        <main>
            <Slider />
            <Product_Catalog />
            <FlashSale />
            <Brand />
            <BestSeller />
        </main>
    </body>
    <footer>
        <Footer />
    </footer>
</template>