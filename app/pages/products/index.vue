<template>
  <div class="min-w-0">
    <h1 class="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-8 break-words">
      {{ t('nav.products') }}
    </h1>
    <div v-if="!items.length" class="text-neutral-500">
      {{ t('list.empty') }}
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <NuxtLink
        v-for="item in items"
        :key="item.slug"
        :to="localePath(`/products/${item.slug}`)"
        class="group rounded-2xl border border-neutral-200 overflow-hidden hover:border-brand/40 min-w-0"
      >
        <div class="aspect-[4/3] bg-neutral-100">
          <img
            :src="item.coverUrl"
            :alt="item.title"
            class="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
          >
        </div>
        <div class="p-4 min-w-0">
          <p class="text-xs text-neutral-500 uppercase tracking-wide truncate">
            {{ item.category }}
          </p>
          <h2 class="mt-1 font-semibold text-neutral-900 line-clamp-2 break-words">
            {{ item.title }}
          </h2>
          <p class="mt-2 text-sm text-neutral-600 line-clamp-2 break-words">
            {{ item.summary }}
          </p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const siteName = useRuntimeConfig().public.siteName as string

const { data } = await useAsyncData(
  () => `products-${locale.value}`,
  () =>
    $fetch<{ items: Array<{ slug: string; title: string; summary: string; coverUrl: string; category: string }> }>(
      '/api/public/products',
      { query: { locale: locale.value } },
    ),
  { watch: [locale] },
)

const items = computed(() => data.value?.items ?? [])

useHead({ title: () => `${t('nav.products')} · ${siteName}` })
</script>
