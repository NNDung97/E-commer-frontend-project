// src/composables/useStickyNavbar.js

import { onMounted, onBeforeUnmount } from 'vue'

export function useStickyNavbar() {
  onMounted(() => {
    const topNavbar = document.getElementById('topNavbar')
    const mainNavbar = document.getElementById('mainNavbar')

    if (!topNavbar || !mainNavbar) return

    let lastScrollTop = 0

    const onScroll = () => {
      let scrollTop = window.scrollY || document.documentElement.scrollTop

      if (scrollTop > 30) {
        topNavbar.classList.add('navbar-hidden')
        mainNavbar.classList.add('navbar-fixed')
      } else {
        topNavbar.classList.remove('navbar-hidden')
        mainNavbar.classList.remove('navbar-fixed')
      }

      lastScrollTop = scrollTop
    }

    window.addEventListener('scroll', onScroll)

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', onScroll)
    })
  })
}
