<template>
  <article v-if="item" class="max-w-3xl min-w-0">
    <NuxtLink
      :to="localePath('/solutions')"
      class="text-sm text-brand hover:underline mb-6 inline-block break-words"
    >
      ← {{ t('list.back') }}
    </NuxtLink>
    <div class="aspect-[21/9] rounded-2xl overflow-hidden bg-neutral-100 mb-8">
      <img :src="item.coverUrl" :alt="item.title" class="w-full h-full object-cover">
    </div>
    <h1 class="text-2xl sm:text-3xl font-semibold text-neutral-900 break-words">
      {{ item.title }}
    </h1>
    <p class="mt-4 text-neutral-600 break-words">
      {{ item.summary }}
    </p>
    <div class="prose-site mt-10 whitespace-pre-wrap break-words">
      {{ item.content }}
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
  () => `solution-${locale.value}-${slug.value}`,
  () =>
    $fetch<{ title: string; summary: string; coverUrl: string; content: string }>(
      `/api/public/solutions/${encodeURIComponent(slug.value)}`,
      { query: { locale: locale.value } },
    ),
  { watch: [locale, slug] },
)

useHead({
  title: () =>
    item.value
      ? `${item.value.title} · ${siteName}`
      : siteName,
})
</script>
