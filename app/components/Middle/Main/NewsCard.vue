<script setup lang="ts">
const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/news').first()
})

const datanew = ref({
    type: content.value?.body.type,
    value: content.value?.body.value.slice(0, content.value?.meta.keep_num),
})

</script>

<template>
    <div class="news-card flex flex-col gap-2 justify-between">
        <div class="news-card-title text-2xl font-bold my-4 rounded-lg max-w-max text-zinc-800">
            🔥 Latest News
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
</template>

<style>

</style>
