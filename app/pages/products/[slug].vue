<template>
  <article v-if="item" class="max-w-4xl min-w-0">
    <NuxtLink
      :to="localePath('/products')"
      class="text-sm text-brand hover:underline mb-6 inline-block"
    >
      ← {{ t('list.back') }}
    </NuxtLink>
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      <div class="space-y-3">
        <div class="aspect-square rounded-2xl overflow-hidden bg-neutral-100">
          <img :src="item.coverUrl" :alt="item.title" class="w-full h-full object-cover">
        </div>
        <div class="grid grid-cols-4 gap-2">
          <div
            v-for="(img, i) in item.images"
            :key="i"
            class="aspect-square rounded-lg overflow-hidden bg-neutral-100"
          >
            <img :src="img" alt="" class="w-full h-full object-cover">
          </div>
        </div>
      </div>
      <div class="min-w-0">
        <p class="text-sm text-neutral-500">
          {{ item.category }}
        </p>
        <h1 class="mt-2 text-2xl sm:text-3xl font-semibold text-neutral-900 break-words">
          {{ item.title }}
        </h1>
        <p class="mt-4 text-neutral-600 break-words">
          {{ item.summary }}
        </p>
        <ul class="mt-6 space-y-2 text-sm text-neutral-800">
          <li v-for="(sp, i) in item.specs" :key="i" class="flex gap-2 break-words">
            <span class="text-brand shrink-0">·</span>
            <span>{{ sp }}</span>
          </li>
        </ul>
        <div class="prose-site mt-8 whitespace-pre-wrap break-words">
          {{ item.content }}
        </div>
      </div>
    </div>
  </article>
  <div v-else class="text-neutral-500">
    {{ t('list.empty') }}
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const siteName = useRuntimeConfig().public.siteName as string
const route = useRoute()
const slug = computed(() => String(route.params.slug))

const { data: item } = await useAsyncData(
  () => `product-${locale.value}-${slug.value}`,
  () =>
    $fetch<{
      title: string
      summary: string
      coverUrl: string
      category: string
      specs: string[]
      images: string[]
      content: string
    }>(`/api/public/products/${encodeURIComponent(slug.value)}`, { query: { locale: locale.value } }),
  { watch: [locale, slug] },
)

useHead({
  title: () =>
    item.value
      ? `${item.value.title} · ${siteName}`
      : siteName,
})
</script>
