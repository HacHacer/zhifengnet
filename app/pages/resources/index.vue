<template>
  <div class="min-w-0">
    <h1 class="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-8 break-words">
      {{ t('nav.resources') }}
    </h1>
    <div v-if="!items.length" class="text-neutral-500">
      {{ t('list.empty') }}
    </div>
    <ul class="space-y-4">
      <li
        v-for="item in items"
        :key="item.slug"
        class="rounded-xl border border-neutral-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 min-w-0"
      >
        <div class="min-w-0 flex-1">
          <span class="text-xs font-medium text-brand">{{ item.type }}</span>
          <h2 class="mt-1 font-semibold text-neutral-900 break-words">
            {{ item.title }}
          </h2>
          <p class="mt-1 text-sm text-neutral-600 break-words">
            {{ item.summary }}
          </p>
        </div>
        <NuxtLink
          :to="localePath(`/resources/${item.slug}`)"
          class="shrink-0 inline-flex items-center justify-center px-4 py-2 rounded-lg bg-neutral-900 text-white text-sm hover:bg-neutral-800"
        >
          {{ t('home.readMore') }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const siteName = useRuntimeConfig().public.siteName as string

const { data } = await useAsyncData(
  () => `resources-${locale.value}`,
  () =>
    $fetch<{ items: Array<{ slug: string; title: string; summary: string; type: string }> }>(
      '/api/public/resources',
      { query: { locale: locale.value } },
    ),
  { watch: [locale] },
)

const items = computed(() => data.value?.items ?? [])

useHead({ title: () => `${t('nav.resources')} · ${siteName}` })
</script>
