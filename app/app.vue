<script setup lang="ts">
import generateYearsArray from './composables/year';
import generateTagsArray from './composables/tag';
import { generateScholarIds, BatchFetch } from './composables/citation';
const { site } = useAppConfig()

const { data: alltags } = await useAsyncData('tags-list', () => {
  return queryCollection('tags')
    .all()
})



const paperTags = useState('paperTags')
const paperYears = useState('paperYears')
const paperCitation = useState('paperCitation')




await callOnce(async () => {
  paperYears.value = generateYearsArray(site.settings.pub_select_start_year || 2018)
  paperTags.value = generateTagsArray(alltags.value)


  // const formattedData = computed(() => {
  //   const paperIds = ref(['none'])
  //   paperIds.value = generateScholarIds(alltags.value)
  //   const { allData } = BatchFetch('/api/gs', paperIds)

  //   return allData.value
  //     .filter(item => item !== null) // 过滤掉 null
  //     .reduce((acc, item) => {
  //       if (item && item.gid && item.num_citations !== undefined) {
  //         acc[item.gid] = item.num_citations
  //       }
  //       return acc
  //     }, {} as Record<string, number>) // 指定返回对象的类型
  // })
  paperCitation.value = '0' //formattedData
})

useHead({
  script: [
    {
      src: 'https://udify.app/embed.min.js',
      // id: "ul7V4zpZTlTe3thZ",
      id: "nnylurF3LKHbTzOi",
      // valid options are: 'head' | 'bodyClose' | 'bodyOpen'
      tagPosition: 'bodyClose',
      defer: true
    },
    // { innerHTML: 'window.difyChatbotConfig = {token: \'ul7V4zpZTlTe3thZ\'}', tagPosition: 'bodyClose' }
    { innerHTML: 'window.difyChatbotConfig = {token: \'nnylurF3LKHbTzOi\'}', tagPosition: 'bodyClose' }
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
