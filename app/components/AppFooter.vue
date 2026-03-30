<template>
  <footer class="border-t border-neutral-200 bg-neutral-50 mt-auto">
    <div class="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 min-w-0">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
        <div class="min-w-0">
          <p class="font-semibold text-neutral-900 mb-2 truncate">
            {{ config.public.siteName }}
          </p>
          <p class="text-sm text-neutral-600 break-words">
            {{ footerTagline }}
          </p>
        </div>
        <div class="min-w-0">
          <p class="text-sm font-medium text-neutral-800 mb-2">
            {{ t('footer.contact') }}
          </p>
          <p class="text-sm text-neutral-600 break-all">
            {{ contactLine }}
          </p>
        </div>
        <div class="min-w-0">
          <p class="text-sm font-medium text-neutral-800 mb-2">
            {{ t('footer.links') }}
          </p>
          <ul class="text-sm text-neutral-600 space-y-1">
            <li>
              <NuxtLink :to="localePath('/about')" class="hover:text-brand break-words">
                {{ t('nav.about') }}
              </NuxtLink>
            </li>
            <li>
              <NuxtLink :to="localePath('/contact')" class="hover:text-brand break-words">
                {{ t('nav.contact') }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <p class="mt-10 pt-6 border-t border-neutral-200 text-center text-xs text-neutral-500">
        © {{ year }} {{ config.public.siteName }}. {{ t('footer.rights') }}
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const config = useRuntimeConfig()
const year = new Date().getFullYear()

const { data: settings } = await useAsyncData(
  () => `footer-settings-${locale.value}`,
  () =>
    $fetch<{ tagline?: string; phone?: string; email?: string }>('/api/public/site', {
      query: { locale: locale.value },
    }),
  { watch: [locale] },
)

const footerTagline = computed(
  () => settings.value?.tagline || t('footer.defaultTagline'),
)
const contactLine = computed(() => {
  const p = settings.value?.phone
  const e = settings.value?.email
  if (p && e) return `${p} · ${e}`
  return p || e || t('footer.contactPlaceholder')
})
</script>
