<script setup lang="ts">
const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/pubs').first()
})
</script>

<template>
    <div class="pubs-card flex flex-col justify-between">
        <div class="pubs-card-title text-2xl font-bold my-4 rounded-lg max-w-max text-zinc-800">
            🔥 Recent Works
        </div>
        <div class="description pl-6 py-2 flex gap-4">
            <span><UChip color="success" standalone inset size="md" class="pr-2" /> Equal contribution</span>
            <span><UChip color="info" standalone inset size="md" class="pr-2" /> Corresponding author</span>
            <span><UChip color="error" standalone inset size="md" class="pr-2" /> Project Leader</span>
        </div>
        <div class="pubs-card-content flex">
            <USeparator
                orientation="vertical"
                class="pubs-card-content-seperato hidden sm:block sm:ml-3 sm:mr-2 sm:w-2 sm:h-auto"
            />
            <ContentRenderer class="pubs-card-content-render"
                v-if="content"
                :value="content"
            />
        </div>

    </div>
</template>

<style>

</style>
