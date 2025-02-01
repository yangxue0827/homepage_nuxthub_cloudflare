<script setup lang="ts">
const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/news').first()
})

const datanew = ref({
    type: content.value?.body.type,
    value: content.value?.body.value,
})

</script>

<template>
  <div class="news-content global-style m-3 flex flex-col gap-8">
    <div class="news-card flex flex-col gap-2 justify-between">
        <div class="news-card-title text-3xl font-bold my-4 rounded-lg max-w-max text-zinc-800">
            All News
        </div>
        <div class="news-card-content flex">
            <USeparator
                orientation="vertical"
                type="dashed"
                class="news-card-content-seperato hidden sm:block sm:ml-3 sm:mr-2 sm:w-2 sm:h-auto"
            />
            <ContentRenderer class="news-card-content-render"
                v-if="datanew"
                :value="datanew"
            />
        </div>

    </div>
  </div>
</template>
