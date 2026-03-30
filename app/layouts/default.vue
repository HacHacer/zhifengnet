<template>
  <div class="min-h-screen flex flex-col bg-white">
    <AppHeader />
    <main class="flex-1 w-full max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 min-w-0">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const { locale } = useI18n()
watch(
  locale,
  (code) => {
    if (import.meta.client) {
      document.documentElement.lang = code === 'zh-CN' ? 'zh-CN' : code
    }
  },
  { immediate: true },
)
</script>
