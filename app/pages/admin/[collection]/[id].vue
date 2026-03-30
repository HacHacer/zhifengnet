<template>
  <div class="max-w-2xl min-w-0">
    <h1 class="text-2xl font-semibold text-neutral-900 mb-6 break-words">
      {{ isNew ? t('admin.create') : t('admin.edit') }} — {{ collection }}
    </h1>

    <form class="space-y-4" @submit.prevent="save">
      <template v-if="collection === 'site_settings'">
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.locale') }}</label>
          <input v-model="form.locale" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.title') }}</label>
          <input v-model="form.siteName" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.tagline') }}</label>
          <input v-model="form.tagline" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.coverUrl') }}</label>
          <input v-model="form.logoUrl" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.phone') }}</label>
          <input v-model="form.phone" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.email') }}</label>
          <input v-model="form.email" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.address') }}</label>
          <input v-model="form.address" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">Footer</label>
          <input v-model="form.footerNote" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
      </template>

      <template v-else-if="collection === 'pages'">
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.locale') }}</label>
          <input v-model="form.locale" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.slug') }}</label>
          <input v-model="form.slug" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.blocks') }}</label>
          <textarea
            v-model="blocksJson"
            rows="12"
            class="w-full font-mono text-xs rounded-lg border border-neutral-300 px-3 py-2"
          />
        </div>
      </template>

      <template v-else>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.locale') }}</label>
          <input v-model="form.locale" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.slug') }}</label>
          <input v-model="form.slug" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.title') }}</label>
          <input v-model="form.title" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.summary') }}</label>
          <input v-model="form.summary" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div v-if="hasCover">
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.coverUrl') }}</label>
          <input v-model="form.coverUrl" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div v-if="collection === 'products'">
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.category') }}</label>
          <input v-model="form.category" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div v-if="collection === 'resources'">
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.type') }}</label>
          <input v-model="form.type" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div v-if="collection === 'resources'">
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.fileUrl') }}</label>
          <input v-model="form.fileUrl" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div v-if="collection === 'news'">
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.date') }}</label>
          <input v-model="form.publishedAt" class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm">
        </div>
        <div v-if="collection === 'products'">
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.specs') }}</label>
          <textarea
            v-model="specsText"
            rows="4"
            class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div v-if="collection === 'products'">
          <label class="block text-sm text-neutral-700 mb-1">Images (one URL per line)</label>
          <textarea
            v-model="imagesText"
            rows="3"
            class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.content') }}</label>
          <textarea
            v-model="form.content"
            rows="10"
            class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.order') }}</label>
          <input
            v-model.number="form.order"
            type="number"
            class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
          >
        </div>
      </template>

      <p v-if="message" class="text-sm text-green-700">
        {{ message }}
      </p>
      <p v-if="err" class="text-sm text-red-600 break-words">
        {{ err }}
      </p>

      <div class="flex flex-wrap gap-3 pt-4">
        <button
          type="submit"
          class="px-5 py-2 rounded-lg bg-brand text-white text-sm hover:bg-brand-dark"
          :disabled="saving"
        >
          {{ t('admin.save') }}
        </button>
        <NuxtLink
          :to="localePath(`/admin/${collection}`)"
          class="px-5 py-2 rounded-lg border border-neutral-300 text-sm"
        >
          Cancel
        </NuxtLink>
        <button
          v-if="!isNew"
          type="button"
          class="ml-auto px-5 py-2 rounded-lg border border-red-200 text-red-700 text-sm"
          @click="remove"
        >
          {{ t('admin.delete') }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const collection = computed(() => String(route.params.collection))
const id = computed(() => String(route.params.id))
const isNew = computed(() => id.value === 'new')

definePageMeta({
  layout: 'admin',
})

const hasCover = computed(
  () => collection.value === 'solutions' || collection.value === 'products' || collection.value === 'news',
)

const form = reactive({
  locale: 'zh-CN',
  slug: '',
  title: '',
  summary: '',
  coverUrl: '',
  content: '',
  order: 0,
  category: '',
  type: '',
  fileUrl: '',
  publishedAt: '',
  siteName: '',
  tagline: '',
  logoUrl: '',
  phone: '',
  email: '',
  address: '',
  footerNote: '',
})

const specsText = ref('')
const imagesText = ref('')
const blocksJson = ref('[]')

const message = ref('')
const err = ref('')
const saving = ref(false)

onMounted(() => {
  const q = route.query.locale
  if (isNew.value && typeof q === 'string') {
    form.locale = q
  }
})

const { data: loaded } = await useAsyncData(
  () => `admin-doc-${collection.value}-${id.value}`,
  async () => {
    if (isNew.value) return null
    return $fetch<Record<string, unknown>>(`/api/admin/${collection.value}/${id.value}`, {
      credentials: 'include',
    })
  },
  { watch: [collection, id] },
)

watch(
  loaded,
  (d) => {
    if (!d) return
    form.locale = String(d.locale ?? 'zh-CN')
    form.slug = String(d.slug ?? '')
    form.title = String(d.title ?? '')
    form.summary = String(d.summary ?? '')
    form.coverUrl = String(d.coverUrl ?? '')
    form.content = String(d.content ?? '')
    form.order = Number(d.order ?? 0)
    form.category = String(d.category ?? '')
    form.type = String(d.type ?? '')
    form.fileUrl = String(d.fileUrl ?? '')
    form.publishedAt = String(d.publishedAt ?? '')
    form.siteName = String(d.siteName ?? '')
    form.tagline = String(d.tagline ?? '')
    form.logoUrl = String(d.logoUrl ?? '')
    form.phone = String(d.phone ?? '')
    form.email = String(d.email ?? '')
    form.address = String(d.address ?? '')
    form.footerNote = String(d.footerNote ?? '')
    if (Array.isArray(d.specs)) specsText.value = (d.specs as string[]).join('\n')
    if (Array.isArray(d.images)) imagesText.value = (d.images as string[]).join('\n')
    blocksJson.value = JSON.stringify(d.blocks ?? [], null, 2)
  },
  { immediate: true },
)

async function save() {
  message.value = ''
  err.value = ''
  saving.value = true
  try {
    const body: Record<string, unknown> = { ...form }
    if (collection.value === 'pages') {
      body.blocks = JSON.parse(blocksJson.value || '[]')
    }
    if (collection.value === 'products') {
      body.specs = specsText.value.split('\n').map((s) => s.trim()).filter(Boolean)
      body.images = imagesText.value.split('\n').map((s) => s.trim()).filter(Boolean)
    }
    delete body._id
    if (isNew.value) {
      await $fetch(`/api/admin/${collection.value}`, {
        method: 'POST',
        body,
        credentials: 'include',
      })
    }
    else {
      await $fetch(`/api/admin/${collection.value}/${id.value}`, {
        method: 'PUT',
        body,
        credentials: 'include',
      })
    }
    message.value = 'Saved'
    await navigateTo(localePath(`/admin/${collection.value}`))
  }
  catch (e: unknown) {
    err.value = e instanceof Error ? e.message : String(e)
  }
  finally {
    saving.value = false
  }
}

async function remove() {
  if (!confirm('Delete?')) return
  await $fetch(`/api/admin/${collection.value}/${id.value}`, {
    method: 'DELETE',
    credentials: 'include',
  })
  await navigateTo(localePath(`/admin/${collection.value}`))
}

useHead({
  title: () => `${collection.value} · Admin`,
})
</script>
