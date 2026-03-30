<template>
  <div class="space-y-14 sm:space-y-20 min-w-0">
    <section class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white px-6 py-14 sm:px-12 sm:py-20">
      <div class="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1600&q=60')] bg-cover bg-center" />
      <div class="relative max-w-2xl min-w-0">
        <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight break-words">
          {{ t('home.heroTitle') }}
        </h1>
        <p class="mt-4 text-neutral-200 text-base sm:text-lg leading-relaxed break-words">
          {{ heroSubtitle }}
        </p>
      </div>
    </section>

    <section>
      <h2 class="text-lg font-semibold text-neutral-900 mb-6">
        {{ t('home.statsTitle') }}
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div
          v-for="(s, i) in statItems"
          :key="i"
          class="rounded-xl border border-neutral-200 bg-neutral-50 px-5 py-4 min-w-0"
        >
          <p class="text-sm text-neutral-500 break-words">
            {{ s.label }}
          </p>
          <p class="mt-1 font-medium text-neutral-900 break-words">
            {{ s.value }}
          </p>
        </div>
      </div>
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-10">
      <div class="min-w-0">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h2 class="text-lg font-semibold text-neutral-900 truncate">
            {{ t('home.solutionsTeaser') }}
          </h2>
          <NuxtLink
            :to="localePath('/solutions')"
            class="text-sm text-brand hover:underline shrink-0"
          >
            {{ t('home.viewAll') }}
          </NuxtLink>
        </div>
        <div class="space-y-3">
          <NuxtLink
            v-for="item in solutionsPreview"
            :key="item.slug"
            :to="localePath(`/solutions/${item.slug}`)"
            class="block rounded-xl border border-neutral-200 p-4 hover:border-brand/40 hover:shadow-sm transition min-w-0"
          >
            <p class="font-medium text-neutral-900 line-clamp-2 break-words">
              {{ item.title }}
            </p>
            <p class="mt-1 text-sm text-neutral-600 line-clamp-2 break-words">
              {{ item.summary }}
            </p>
          </NuxtLink>
        </div>
      </div>
      <div class="min-w-0">
        <div class="flex items-center justify-between gap-4 mb-4">
          <h2 class="text-lg font-semibold text-neutral-900 truncate">
            {{ t('home.productsTeaser') }}
          </h2>
          <NuxtLink
            :to="localePath('/products')"
            class="text-sm text-brand hover:underline shrink-0"
          >
            {{ t('home.viewAll') }}
          </NuxtLink>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <NuxtLink
            v-for="p in productsPreview"
            :key="p.slug"
            :to="localePath(`/products/${p.slug}`)"
            class="group rounded-xl border border-neutral-200 overflow-hidden hover:border-brand/40 min-w-0"
          >
            <div class="aspect-[4/3] bg-neutral-100 overflow-hidden">
              <img
                :src="p.coverUrl"
                :alt="p.title"
                class="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
              >
            </div>
            <p class="p-3 text-sm font-medium text-neutral-900 line-clamp-2 break-words">
              {{ p.title }}
            </p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="min-w-0">
      <div class="flex items-center justify-between gap-4 mb-6">
        <h2 class="text-lg font-semibold text-neutral-900 truncate">
          {{ t('home.latestNews') }}
        </h2>
        <NuxtLink
          :to="localePath('/news')"
          class="text-sm text-brand hover:underline shrink-0"
        >
          {{ t('home.viewAll') }}
        </NuxtLink>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <NuxtLink
          v-for="n in newsPreview"
          :key="n.slug"
          :to="localePath(`/news/${n.slug}`)"
          class="flex gap-4 rounded-xl border border-neutral-200 p-4 hover:border-brand/40 min-w-0"
        >
          <div class="w-28 shrink-0 aspect-video rounded-lg overflow-hidden bg-neutral-100">
            <img :src="n.coverUrl" :alt="n.title" class="w-full h-full object-cover">
          </div>
          <div class="min-w-0 flex-1">
            <p class="text-sm text-neutral-500">
              {{ n.publishedAt }}
            </p>
            <p class="mt-1 font-medium text-neutral-900 line-clamp-2 break-words">
              {{ n.title }}
            </p>
            <p class="mt-1 text-sm text-neutral-600 line-clamp-2 break-words">
              {{ n.summary }}
            </p>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const siteName = useRuntimeConfig().public.siteName as string

const { data: home } = await useAsyncData(
  () => `home-data-${locale.value}`,
  () =>
    $fetch<{
      tagline?: string
      stats: { factory: string; network: string; years: string }
      solutionsPreview: Array<{ slug: string; title: string; summary: string }>
      productsPreview: Array<{ slug: string; title: string; coverUrl: string }>
      newsPreview: Array<{ slug: string; title: string; summary: string; coverUrl: string; publishedAt: string }>
    }>('/api/public/home', { query: { locale: locale.value } }),
  { watch: [locale] },
)

const heroSubtitle = computed(() => home.value?.tagline || t('home.heroSubtitle'))

const statItems = computed(() => {
  const s = home.value?.stats
  if (!s) return []
  return [
    { label: t('home.statFactory'), value: s.factory },
    { label: t('home.statNetwork'), value: s.network },
    { label: t('home.statYears'), value: s.years },
  ]
})

const solutionsPreview = computed(() => home.value?.solutionsPreview ?? [])
const productsPreview = computed(() => home.value?.productsPreview ?? [])
const newsPreview = computed(() => home.value?.newsPreview ?? [])

useHead({
  title: () => `${t('nav.home')} · ${siteName}`,
})
</script>
