// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/hints',
    '@nuxthub/core',
    '@nuxtjs/leaflet',
    '@nuxtjs/plausible',
    '@nuxtjs/seo',
    '@nuxtjs/turnstile',
    '@vite-pwa/nuxt',
    '@vueuse/nuxt',
    '@weareheavy/nuxt-cookie-consent',
    'nuxt-booster'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2025-01-15',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  }
})