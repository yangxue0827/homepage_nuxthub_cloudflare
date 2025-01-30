// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-11-27",
  // Nuxt 4 directory structure and features
  // https://nuxt.com/docs/getting-started/upgrade#testing-nuxt-4
  future: { compatibilityVersion: 4 },
  // Nuxt Modules
  // https://nuxt.com/modules
  modules: ["@nuxt/content", "@nuxthub/core", "@nuxt/ui", "@nuxt/eslint"],
  css: ["~/assets/css/main.css"],
  hub: {
    database: false,
    kv: false,
    blob: false,
    cache: false,
  },
  ui: {
    fonts: false
  },
  nitro: {
    experimental: {
      // Enable Server API documentation within NuxtHub
      openAPI: false,
    },
  },
  // Development
  devtools: { enabled: true },
});
