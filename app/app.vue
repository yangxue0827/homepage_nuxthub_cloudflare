<script setup lang="ts">
import generateYearsArray from './composables/year'
import generateTagsArray from './composables/tag'
import { generateScholarIds, BatchFetch } from './composables/citation'

const { site } = useAppConfig()

const chinaVisits = useState<number | null>('china-visits', () => null)

const { data: alltags } = await useAsyncData('tags-list', () => {
  return queryCollection('tags').all()
})

const paperTags = useState('paperTags')
const paperYears = useState('paperYears')
const paperCitation = useState('paperCitation')

await callOnce(async () => {
  paperYears.value = generateYearsArray(site.settings.pub_select_start_year || 2018)
  paperTags.value = generateTagsArray(alltags.value)

  paperCitation.value = '0'
})

onMounted(async () => {
  try {
    const storageKey = 'visitor-fallback-recorded-v1'

    if (!sessionStorage.getItem(storageKey)) {
      const result = await $fetch<{
        country: string
        visits: number
      }>('/api/visitor', {
        method: 'POST'
      })

      sessionStorage.setItem(storageKey, '1')
      chinaVisits.value = result.visits
    } else {
      chinaVisits.value = await $fetch<number>('/api/visitor')
    }
  } catch (error) {
    console.error('Failed to record visitor:', error)
  }
})

useHead({
  link: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      href: '/favicon.ico?v=2'
    },
    {
      rel: 'shortcut icon',
      href: '/favicon.ico?v=2'
    }
  ],
  script: [
    {
      src: 'https://udify.app/embed.min.js',
      id: 'nnylurF3LKHbTzOi',
      tagPosition: 'bodyClose',
      defer: true
    },
    {
      innerHTML:
        'window.difyChatbotConfig = {token: \'nnylurF3LKHbTzOi\'}',
      tagPosition: 'bodyClose'
    }
  ]
})
</script>

<template>
  <UApp class="u-app">
    <NuxtLoadingIndicator color="#14b8a6" :height="3" />

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<style>
#dify-chatbot-bubble-button {
  background-color: #1C64F2 !important;
}

#dify-chatbot-bubble-window {
  width: 24rem !important;
  height: 40rem !important;
}
</style>