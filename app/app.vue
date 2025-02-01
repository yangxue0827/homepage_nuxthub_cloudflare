<script setup lang="ts">
import generateYearsArray from './composables/year';
import generateTagsArray from './composables/tag';
const { site } = useAppConfig()

const { data: alltags } = await useAsyncData('tags-list', () => {
  return queryCollection('tags')
    .all()
})


const paperTags = useState('paperTags')
const paperYears = useState('paperYears')

await callOnce(async () => {
  paperYears.value = generateYearsArray(site.settings.pub_select_start_year || 2018)
  paperTags.value = generateTagsArray(alltags.value)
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
