<template>
  <div class="min-w-0">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <h1 class="text-2xl font-semibold text-neutral-900 break-words">
        {{ title }}
      </h1>
      <div class="flex flex-wrap items-center gap-2">
        <select
          v-model="editLocale"
          class="text-sm border border-neutral-300 rounded-lg px-2 py-1.5 bg-white"
        >
          <option value="zh-CN">
            zh-CN
          </option>
          <option value="en">
            en
          </option>
          <option value="kk">
            kk
          </option>
        </select>
        <button
          type="button"
          class="px-4 py-2 rounded-lg bg-brand text-white text-sm hover:bg-brand-dark"
          @click="goNew"
        >
          {{ t('admin.create') }}
        </button>
      </div>
    </div>
    <div v-if="pending" class="text-neutral-500">
      Loading…
    </div>
    <div v-else class="overflow-x-auto rounded-xl border border-neutral-200 bg-white">
      <table class="min-w-full text-sm">
        <thead class="bg-neutral-50 text-left">
          <tr>
            <th class="px-4 py-3 font-medium text-neutral-700">
              {{ t('admin.title') }}
            </th>
            <th v-if="collection !== 'site_settings'" class="px-4 py-3 font-medium text-neutral-700">
              {{ t('admin.slug') }}
            </th>
            <th class="px-4 py-3 font-medium text-neutral-700">
              {{ t('admin.locale') }}
            </th>
            <th class="px-4 py-3 font-medium text-neutral-700 w-32" />
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in rows"
            :key="String(row._id)"
            class="border-t border-neutral-100"
          >
            <td class="px-4 py-3 break-words max-w-xs">
              {{ displayTitle(row) }}
            </td>
            <td v-if="collection !== 'site_settings'" class="px-4 py-3 font-mono text-xs break-all">
              {{ row.slug }}
            </td>
            <td class="px-4 py-3">
              {{ row.locale }}
            </td>
            <td class="px-4 py-3">
              <NuxtLink
                class="text-brand hover:underline"
                :to="`${localePath(`/admin/${collection}`)}/${row._id}`"
              >
                {{ t('admin.edit') }}
              </NuxtLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const collection = computed(() => String(route.params.collection))

definePageMeta({
  layout: 'admin',
})

const editLocale = ref('zh-CN')

const { data: rows, pending, refresh } = await useAsyncData(
  () => `admin-list-${collection.value}-${editLocale.value}`,
  () =>
    $fetch<Record<string, unknown>[]>('/api/admin/' + collection.value, {
      query: { locale: collection.value === 'site_settings' ? undefined : editLocale.value },
      credentials: 'include',
    }),
  { watch: [collection, editLocale] },
)

const title = computed(() => collection.value.replace('_', ' '))

function displayTitle(row: Record<string, unknown>) {
  return String(row.title || row.siteName || row.slug || row._id || '')
}

function goNew() {
  navigateTo(`${localePath(`/admin/${collection.value}`)}/new?locale=${editLocale.value}`)
}

function watchLocale() {
  refresh()
}

watch(editLocale, () => {
  watchLocale()
})

useHead({
  title: () => `${collection.value} · Admin`,
})
</script>
