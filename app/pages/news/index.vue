<template>
  <div class="min-w-0">
    <h1 class="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-8 break-words">
      {{ t('nav.news') }}
    </h1>
    <div v-if="!items.length" class="text-neutral-500">
      {{ t('list.empty') }}
    </div>
    <div class="space-y-6">
      <NuxtLink
        v-for="item in items"
        :key="item.slug"
        :to="localePath(`/news/${item.slug}`)"
        class="flex flex-col sm:flex-row gap-4 sm:gap-6 rounded-2xl border border-neutral-200 p-4 sm:p-6 hover:border-brand/40 min-w-0"
      >
        <div class="w-full sm:w-56 shrink-0 aspect-video sm:aspect-[16/10] rounded-xl overflow-hidden bg-neutral-100">
          <img :src="item.coverUrl" :alt="item.title" class="w-full h-full object-cover">
        </div>
        <div class="min-w-0 flex-1">
          <p class="text-sm text-neutral-500">
            {{ t('list.published') }}：{{ item.publishedAt }}
          </p>
          <h2 class="mt-2 text-lg font-semibold text-neutral-900 line-clamp-2 break-words">
            {{ item.title }}
          </h2>
          <p class="mt-2 text-sm text-neutral-600 line-clamp-3 break-words">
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
  () => `news-${locale.value}`,
  () =>
    $fetch<{ items: Array<{ slug: string; title: string; summary: string; coverUrl: string; publishedAt: string }> }>(
      '/api/public/news',
      { query: { locale: locale.value } },
    ),
  { watch: [locale] },
)

const items = computed(() => data.value?.items ?? [])

useHead({ title: () => `${t('nav.news')} · ${siteName}` })
</script>
