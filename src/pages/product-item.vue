<script setup>
// import TopHeader from '../layouts/TopHeader.vue';
import NavBar from '../layouts/NavBar.vue';
import Footer from '../layouts/Footer.vue';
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
            <div class="wrapper"><h1>Product Item Page</h1></div>
            
        </main>
    </body>
    <footer>
        <Footer />
    </footer>
</template>