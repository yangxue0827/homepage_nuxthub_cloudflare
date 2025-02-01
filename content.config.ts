import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    teams: defineCollection({
      type: "page",
      source: "team/*.md",
    }),
    index: defineCollection({
      type: "page",
      source: "home/*.md",
    }),
    papers: defineCollection({
      type: "page",
      source: "papers/*.{yaml,md}",
      schema: z.object({
        date: z.date(),
        year: z.any(),
      }),
    }),
    tags: defineCollection({
      type: "data",
      source: "papers/*.{yaml,md}",
      schema: z.object({
        tags: z.array(z.string()),
      }),
    })
  },
});
