<template>
  <div class="max-w-3xl min-w-0">
    <h1 class="text-2xl sm:text-3xl font-semibold text-neutral-900 mb-10 break-words">
      {{ t('about.title') }}
    </h1>
    <div v-if="page" class="space-y-12">
      <section
        v-for="(block, i) in page.blocks"
        :key="i"
        class="min-w-0"
      >
        <h2
          v-if="block.title"
          class="text-xl font-semibold text-neutral-900 mb-4 break-words"
        >
          {{ block.title }}
        </h2>
        <p
          v-if="block.body"
          class="text-neutral-700 leading-relaxed break-words whitespace-pre-wrap"
        >
          {{ block.body }}
        </p>
        <ul
          v-if="block.items?.length"
          class="mt-4 space-y-2 list-disc pl-5 text-neutral-700"
        >
          <li v-for="(it, j) in block.items" :key="j" class="break-words">
            {{ it }}
          </li>
        </ul>
      </section>
    </div>
    <p v-else class="text-neutral-500">
      {{ t('list.empty') }}
    </p>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const siteName = useRuntimeConfig().public.siteName as string

const { data: page } = await useAsyncData(
  () => `about-${locale.value}`,
  () =>
    $fetch<{ blocks: Array<{ type: string; title?: string; body?: string; items?: string[] }> }>(
      '/api/public/about',
      { query: { locale: locale.value } },
    ),
  { watch: [locale] },
)

useHead({ title: () => `${t('about.title')} · ${siteName}` })
</script>
