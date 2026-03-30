<template>
  <header class="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
    <div class="max-w-content mx-auto px-4 sm:px-6 lg:px-8 min-w-0">
      <div class="flex h-16 sm:h-[4.25rem] items-center justify-between gap-3 min-w-0">
        <NuxtLink
          :to="localePath('/')"
          class="flex items-center gap-2 shrink-0 min-w-0"
        >
          <span class="h-9 w-9 rounded bg-brand text-white font-bold text-sm flex items-center justify-center shrink-0">
            致
          </span>
          <span class="font-semibold text-neutral-900 truncate max-w-[10rem] sm:max-w-none text-sm sm:text-base">
            {{ siteTitle }}
          </span>
        </NuxtLink>

        <!-- desktop nav -->
        <nav class="hidden lg:flex items-center gap-1 xl:gap-2 min-w-0 flex-1 justify-center">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="localePath(item.to)"
            class="px-2 xl:px-3 py-2 text-sm font-medium text-neutral-700 hover:text-brand rounded-md transition-colors whitespace-nowrap max-w-[8.5rem] xl:max-w-none truncate"
            active-class="!text-brand"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2 sm:gap-3 shrink-0">
          <LanguageSwitcher />
          <button
            type="button"
            class="lg:hidden p-2 rounded-md text-neutral-700 hover:bg-neutral-100"
            :aria-label="t('nav.menu')"
            @click="open = !open"
          >
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                v-if="!open"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path
                v-else
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- mobile nav -->
      <div
        v-show="open"
        class="lg:hidden border-t border-neutral-100 py-4 space-y-1"
      >
        <NuxtLink
          v-for="item in navItems"
          :key="item.to + '-m'"
          :to="localePath(item.to)"
          class="block px-3 py-2.5 rounded-lg text-neutral-800 hover:bg-neutral-50 break-words"
          @click="open = false"
        >
          {{ item.label }}
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const config = useRuntimeConfig()
const open = ref(false)

const siteTitle = computed(() => config.public.siteName as string)

const navItems = computed(() => [
  { to: '/', label: t('nav.home') },
  { to: '/solutions', label: t('nav.solutions') },
  { to: '/products', label: t('nav.products') },
  { to: '/resources', label: t('nav.resources') },
  { to: '/news', label: t('nav.news') },
  { to: '/about', label: t('nav.about') },
  { to: '/contact', label: t('nav.contact') },
])
</script>
