// https://nuxt.com/docs/api/configuration/nuxt-config
import { themeInitInlineScript } from './theme-init-inline'

export default defineNuxtConfig({
  srcDir: 'src/',
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  typescript: {
    strict: true,
  },
  app: {
    head: {
      title: 'Temperature Monitor',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      script: [
        {
          innerHTML: themeInitInlineScript,
          tagPriority: -1,
          tagPosition: 'head',
        },
      ],
    },
  },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css', 'primeicons/primeicons.css'],
  build: {
    transpile: ['primevue'],
  },
})
