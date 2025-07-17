<script setup>
// import TopHeader from '../layouts/TopHeader.vue';
import NavBar from '../layouts/NavBar.vue';
import Footer from '../layouts/Footer.vue';
import { useStickyNavbar } from '../utils/headeranimation.js';
useStickyNavbar()
</script>

<template>
<!-- <TopHeader /> -->
    <NavBar />
    <Footer />
</template>