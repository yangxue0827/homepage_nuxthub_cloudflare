// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-07-30",
  // Nuxt 4 directory structure and features
  // https://nuxt.com/docs/getting-started/upgrade#testing-nuxt-4
  future: { compatibilityVersion: 4 },
  // Nuxt Modules
  // https://nuxt.com/modules
  modules: [
    "@nuxt/eslint",
    "@nuxt/content",
    "@nuxt/ui",
    "@nuxt/image",
  ],
  app: {
    pageTransition: true
  },
  css: ["~/assets/css/main.css"],
  ui: {
    fonts: false,
    colorMode: false
  },
  content: {
    renderer: {
      anchorLinks: false,
    },
  },
  image: {
    domains: ["images.yangxue.site"],
    ipx: {
      sharpOptions: {
        limitInputPixels: 2684026890000,
      },
    },
  },
  nitro: {
    preset: "cloudflare-pages",
    experimental: {
      openAPI: true,
    },
  },
  // Development
  devtools: { enabled: true },
});
