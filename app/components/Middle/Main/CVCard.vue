<script setup lang="ts">
const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/cv').first()
})
</script>

<template>
    <div class="cv-card flex flex-col justify-between text-neutral-900">

        <ContentRenderer class="cv-card-content-render"
            v-if="content"
            :value="content"
        />

    </div>
</template>

