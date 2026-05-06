<script setup>
useHead({
  title: 'MiniSocial - Share Your Thoughts',
  meta: [
    { name: 'description', content: 'A premium social experience built with Nuxt 3 and Express.' }
  ]
})
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<style>
/* Global styles and transitions */
.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px);
  filter: blur(4px);
}
</style>
