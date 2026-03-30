<template>
  <div class="min-w-0">
    <h1 class="text-2xl font-semibold text-neutral-900 mb-2">
      {{ t('admin.dashboard') }}
    </h1>
    <p class="text-neutral-600 mb-8 break-words">
      {{ t('admin.manage') }}
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="rounded-xl border border-neutral-200 bg-white p-5 hover:border-brand/40 transition"
      >
        <span class="font-medium text-neutral-900 break-words">{{ link.label }}</span>
        <p class="mt-1 text-sm text-neutral-500">
          {{ link.hint }}
        </p>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

definePageMeta({
  layout: 'admin',
})

const links = computed(() => [
  { to: localePath('/admin/solutions'), label: t('nav.solutions'), hint: 'CRUD' },
  { to: localePath('/admin/products'), label: t('nav.products'), hint: 'CRUD' },
  { to: localePath('/admin/resources'), label: t('nav.resources'), hint: 'CRUD' },
  { to: localePath('/admin/news'), label: t('nav.news'), hint: 'CRUD' },
  { to: localePath('/admin/site_settings'), label: t('admin.site'), hint: '多语言站点信息' },
  { to: localePath('/admin/pages'), label: t('about.title'), hint: '关于页 blocks' },
])

useHead({ title: () => `${t('admin.dashboard')} · Admin` })
</script>
