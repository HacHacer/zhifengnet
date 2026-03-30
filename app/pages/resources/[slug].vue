<template>
  <article v-if="item" class="max-w-3xl min-w-0">
    <NuxtLink
      :to="localePath('/resources')"
      class="text-sm text-brand hover:underline mb-6 inline-block"
    >
      ← {{ t('list.back') }}
    </NuxtLink>
    <span class="text-xs font-medium text-brand">{{ item.type }}</span>
    <h1 class="mt-2 text-2xl sm:text-3xl font-semibold text-neutral-900 break-words">
      {{ item.title }}
    </h1>
    <p class="mt-4 text-neutral-600 break-words">
      {{ item.summary }}
    </p>
    <a
      :href="item.fileUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand text-white text-sm hover:bg-brand-dark break-all"
    >
      {{ item.fileUrl }}
    </a>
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
  () => `resource-${locale.value}-${slug.value}`,
  () =>
    $fetch<{ title: string; summary: string; type: string; fileUrl: string }>(
      `/api/public/resources/${encodeURIComponent(slug.value)}`,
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
