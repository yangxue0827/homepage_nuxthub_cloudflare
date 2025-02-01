<script setup lang="ts">
const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/introduction').first()
})
</script>

<template>
    <div class="about-card flex flex-col justify-between text-neutral-900">

        <ContentRenderer class="about-card-content-render"
            v-if="content"
            :value="content"
        />

    </div>
</template>

<style>
</style>
