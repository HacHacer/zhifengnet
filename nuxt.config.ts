// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  srcDir: 'app/',
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/i18n', '@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],

  dir: {
    public: 'public',
  },

  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com',
        },
        {
          rel: 'preconnect',
          href: 'https://fonts.gstatic.com',
          crossorigin: '',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },

  i18n: {
    locales: [
      { code: 'zh-CN', language: 'zh-CN', name: '简体中文', file: 'zh-CN.json' },
      { code: 'en', language: 'en', name: 'English', file: 'en.json' },
      { code: 'kk', language: 'kk', name: 'Қазақша', file: 'kk.json' },
    ],
    defaultLocale: 'zh-CN',
    strategy: 'prefix_except_default',
    lazy: true,
    langDir: 'locales',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      alwaysRedirect: false,
      fallbackLocale: 'zh-CN',
    },
  },

  runtimeConfig: {
    mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017',
    jwtSecret: process.env.JWT_SECRET || 'dev-change-me-in-production',
    adminUsername: process.env.ADMIN_USERNAME || 'admin',
    adminPasswordHash: process.env.ADMIN_PASSWORD_HASH || '',
    public: {
      siteName: '致丰微电器',
    },
  },

})
