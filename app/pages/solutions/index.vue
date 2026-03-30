<template>
  <div class="min-w-0">
    <h1 class="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-8 break-words">
      {{ t('nav.solutions') }}
    </h1>
    <div v-if="!items.length" class="text-neutral-500">
      {{ t('list.empty') }}
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <NuxtLink
        v-for="item in items"
        :key="item.slug"
        :to="localePath(`/solutions/${item.slug}`)"
        class="group flex flex-col rounded-2xl border border-neutral-200 overflow-hidden hover:border-brand/40 hover:shadow-md transition min-w-0"
      >
        <div class="aspect-[16/9] bg-neutral-100 overflow-hidden">
          <img
            :src="item.coverUrl"
            :alt="item.title"
            class="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
          >
        </div>
        <div class="p-5 min-w-0">
          <h2 class="text-lg font-semibold text-neutral-900 line-clamp-2 break-words">
            {{ item.title }}
          </h2>
          <p class="mt-2 text-sm text-neutral-600 line-clamp-3 break-words">
            {{ item.summary }}
          </p>
          <span class="mt-4 inline-flex text-sm text-brand font-medium">
            {{ t('home.readMore') }} →
          </span>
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
  () => `solutions-${locale.value}`,
  () => $fetch<{ items: Array<{ slug: string; title: string; summary: string; coverUrl: string }> }>('/api/public/solutions', { query: { locale: locale.value } }),
  { watch: [locale] },
)

const items = computed(() => data.value?.items ?? [])

useHead({ title: () => `${t('nav.solutions')} · ${siteName}` })
</script>
