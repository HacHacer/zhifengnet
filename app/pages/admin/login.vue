<template>
  <div class="min-h-screen flex items-center justify-center bg-neutral-100 px-4">
    <form
      class="w-full max-w-sm bg-white rounded-2xl border border-neutral-200 shadow-sm p-8 space-y-5"
      @submit.prevent="onSubmit"
    >
      <h1 class="text-xl font-semibold text-neutral-900 text-center">
        {{ t('admin.login') }}
      </h1>
      <div>
        <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.username') }}</label>
        <input
          v-model="username"
          autocomplete="username"
          class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        >
      </div>
      <div>
        <label class="block text-sm text-neutral-700 mb-1">{{ t('admin.password') }}</label>
        <input
          v-model="password"
          type="password"
          autocomplete="current-password"
          class="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm"
        >
      </div>
      <p v-if="error" class="text-sm text-red-600">
        {{ error }}
      </p>
      <button
        type="submit"
        class="w-full py-2.5 rounded-lg bg-brand text-white text-sm font-medium hover:bg-brand-dark"
        :disabled="pending"
      >
        {{ t('admin.signIn') }}
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

definePageMeta({
  layout: false,
})

const username = ref('')
const password = ref('')
const pending = ref(false)
const error = ref('')

async function onSubmit() {
  error.value = ''
  pending.value = true
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { username: username.value, password: password.value },
      credentials: 'include',
    })
    await navigateTo(localePath('/admin'))
  }
  catch (e: unknown) {
    error.value = '登录失败，请检查账号密码'
  }
  finally {
    pending.value = false
  }
}

useHead({ title: () => t('admin.login') })
</script>
