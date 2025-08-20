<template>
  <nav class="breadcrumb">
    <ul>
  <li>
    <RouterLink to="/">Trang chủ</RouterLink>
  </li>
  <li>
    <RouterLink to="/">Danh mục</RouterLink>
  </li>
  <li>
    {{ currentName || '...' }}
  </li>
</ul>
  </nav>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'

const route = useRoute()
const currentName = ref('')

onMounted(async () => {
  const slug = route.params.slug
  if (!slug) return

  try {
    const res = await fetch(`/api/categories/${slug}`)
    const data = await res.json()
    console.log('Current category data:', data)
    currentName.value = data.name || slug
    console.log('Current category name true:', currentName.value)
  } catch (err) {
    currentName.value = slug // fallback
    console.log('Current category name false:', currentName.value)
  }
})
</script>

<style scoped>
.breadcrumb ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  align-items: center;
  font-size: 14px;
}

.breadcrumb li {
  margin-right: 8px;
}

.breadcrumb li::after {
  content: "/";
  margin-left: 8px;
}

.breadcrumb li:last-child::after {
  content: "";
}
</style>