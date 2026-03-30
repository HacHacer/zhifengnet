<template>
  <div class="relative">
    <label class="sr-only" for="lang-select">{{ t('lang.switch') }}</label>
    <select
      id="lang-select"
      :value="locale"
      class="text-sm border border-neutral-300 rounded-md px-2 py-1.5 bg-white text-neutral-800 max-w-[9rem] sm:max-w-[11rem] truncate focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
      @change="onChange(($event.target as HTMLSelectElement).value)"
    >
      <option
        v-for="loc in locales"
        :key="loc.code"
        :value="loc.code"
      >
        {{ loc.name }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

function onChange(code: string) {
  if (code === locale.value) return
  const path = switchLocalePath(code)
  if (path) {
    navigateTo(path)
  }
  else {
    setLocale(code)
  }
}
</script>
