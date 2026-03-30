<template>
  <div class="max-w-xl min-w-0">
    <h1 class="text-2xl sm:text-3xl font-semibold text-neutral-900 break-words">
      {{ t('contact.title') }}
    </h1>
    <p class="mt-4 text-neutral-600 break-words">
      {{ t('contact.intro') }}
    </p>

    <form class="mt-10 space-y-5" @submit.prevent="onSubmit">
      <div>
        <label class="block text-sm font-medium text-neutral-800 mb-1">{{ t('contact.name') }} *</label>
        <input
          v-model="form.name"
          required
          class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
        >
      </div>
      <div>
        <label class="block text-sm font-medium text-neutral-800 mb-1">{{ t('contact.company') }}</label>
        <input
          v-model="form.company"
          class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
        >
      </div>
      <div>
        <label class="block text-sm font-medium text-neutral-800 mb-1">{{ t('contact.email') }} *</label>
        <input
          v-model="form.email"
          type="email"
          required
          class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
        >
      </div>
      <div>
        <label class="block text-sm font-medium text-neutral-800 mb-1">{{ t('contact.phone') }}</label>
        <input
          v-model="form.phone"
          class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
        >
      </div>
      <div>
        <label class="block text-sm font-medium text-neutral-800 mb-1">{{ t('contact.message') }} *</label>
        <textarea
          v-model="form.message"
          required
          rows="5"
          class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand/30"
        />
      </div>
      <button
        type="submit"
        class="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand-dark"
        :disabled="pending"
      >
        {{ t('contact.submit') }}
      </button>
      <p v-if="done" class="text-sm text-green-700">
        {{ t('contact.success') }}
      </p>
    </form>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const siteName = useRuntimeConfig().public.siteName as string

const form = reactive({
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
})

const pending = ref(false)
const done = ref(false)

async function onSubmit() {
  pending.value = true
  done.value = false
  try {
    await $fetch('/api/public/contact', { method: 'POST', body: { ...form } })
    done.value = true
    Object.assign(form, { name: '', company: '', email: '', phone: '', message: '' })
  }
  finally {
    pending.value = false
  }
}

useHead({ title: () => `${t('contact.title')} · ${siteName}` })
</script>
