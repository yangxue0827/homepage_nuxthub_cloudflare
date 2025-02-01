// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-07-30",
  // Nuxt 4 directory structure and features
  // https://nuxt.com/docs/getting-started/upgrade#testing-nuxt-4
  future: { compatibilityVersion: 4 },
  // Nuxt Modules
  // https://nuxt.com/modules
  modules: [
    "@nuxthub/core",
    "@nuxt/eslint",
    "@nuxt/content",
    "@nuxt/ui",
    "@nuxt/image",
  ],
  css: ["~/assets/css/main.css"],
  hub: {
    database: true,
  },
  ui: {
    fonts: false,
  },
  mdc: {
    components: {
      map: {
        a: "UtilsLinkPreview",
      },
    },
  },
  content: {
    renderer: {
      anchorLinks: false,
    },
  },
  image: {
    domains: ["image-cdn-of-yx.pages.dev"],
    ipx: {
      sharpOptions: {
        limitInputPixels: 2684026890000,
      },
    },
  },
  nitro: {
    experimental: {
      // Enable Server API documentation within NuxtHub
      openAPI: true,
    },
  },
  // Development
  devtools: { enabled: true },
});
