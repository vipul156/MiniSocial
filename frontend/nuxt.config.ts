// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@pinia/nuxt'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  future: {
    compatibilityVersion: 4
  },

  compatibilityDate: '2025-01-15',

  pinia: {
    storesDirs: ['./app/stores/**']
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' }
  }
})
