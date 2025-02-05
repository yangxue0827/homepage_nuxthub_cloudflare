<script setup lang="ts">
import generateYearsArray from './composables/year';
import generateTagsArray from './composables/tag';
import generateScholarIds from './composables/citation';
import { useBatchFetch, transformID } from './composables/citation';
const { site } = useAppConfig()

const { data: alltags } = await useAsyncData('tags-list', () => {
  return queryCollection('tags')
    .all()
})


const paperTags = useState('paperTags')
const paperYears = useState('paperYears')
const paperCitation = useState('paperCitation')
const paperIds = ref(['none'])

await callOnce(async () => {
  paperYears.value = generateYearsArray(site.settings.pub_select_start_year || 2018)
  paperTags.value = generateTagsArray(alltags.value)
  paperIds.value = generateScholarIds(alltags.value)

  const { allData } = useBatchFetch('/api/gs', paperIds)
  const formattedData = computed(() => {
    return allData.value
      .filter(item => item !== null) // 过滤掉 null
      .reduce((acc, item) => {
        if (item && item.gid && item.num_citations !== undefined) {
          acc[item.gid] = item.num_citations
        }
        return acc
      }, {} as Record<string, number>) // 指定返回对象的类型
  })
  paperCitation.value = formattedData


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
