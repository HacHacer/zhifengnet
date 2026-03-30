<template>
  <div class="min-h-screen bg-neutral-100 flex flex-col md:flex-row">
    <aside class="w-full md:w-56 shrink-0 border-b md:border-b-0 md:border-r border-neutral-200 bg-white p-4 md:min-h-screen">
      <p class="font-semibold text-neutral-900 mb-4 truncate">
        {{ t('admin.dashboard') }}
      </p>
      <nav class="flex flex-wrap md:flex-col gap-1">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="px-3 py-2 rounded-lg text-sm text-neutral-700 hover:bg-neutral-50 break-words"
          active-class="bg-neutral-100 font-medium text-brand"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
      <button
        type="button"
        class="mt-6 w-full text-left px-3 py-2 text-sm text-neutral-500 hover:text-brand"
        @click="logout"
      >
        {{ t('admin.logout') }}
      </button>
    </aside>
    <div class="flex-1 p-6 md:p-10 min-w-0 overflow-x-auto">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

const links = computed(() => [
  { to: localePath('/admin'), label: t('admin.dashboard') },
  { to: localePath('/admin/solutions'), label: t('nav.solutions') },
  { to: localePath('/admin/products'), label: t('nav.products') },
  { to: localePath('/admin/resources'), label: t('nav.resources') },
  { to: localePath('/admin/news'), label: t('nav.news') },
  { to: localePath('/admin/site_settings'), label: t('admin.site') },
  { to: localePath('/admin/pages'), label: t('about.title') },
])

async function logout() {
  await $fetch('/api/auth/logout', { method: 'POST', credentials: 'include' })
  await navigateTo(localePath('/admin/login'))
}
</script>
