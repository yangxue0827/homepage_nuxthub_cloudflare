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

<style scoped>
.cv-card :deep(h1) {
    margin: 2rem 0 0.85rem;
    padding-bottom: 0.45rem;
    border-bottom: 1px solid #e4e4e7;
    color: #18181b;
    font-size: 1.55rem;
    line-height: 1.3;
}

.cv-card :deep(h1:first-child) {
    margin-top: 0.5rem;
}

.cv-card :deep(ul) {
    margin: 0.25rem 0 1.25rem;
    padding-left: 1.25rem;
}

.cv-card :deep(li) {
    margin: 0.5rem 0;
    color: #3f3f46;
    font-size: 1rem;
    line-height: 1.75;
    text-align: left;
}

.cv-card :deep(ul ul) {
    margin: 0.25rem 0 0.75rem;
}
</style>

