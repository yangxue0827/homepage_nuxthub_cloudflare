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
    padding: 0.55rem 0.85rem;
    border-left: 3px solid #2563eb;
    border-bottom: 1px solid #dbeafe;
    border-radius: 0 0.45rem 0.45rem 0;
    background: linear-gradient(90deg, #eff6ff 0%, #f8fafc 72%, transparent 100%);
    color: #18181b;
    font-size: 1.4rem;
    line-height: 1.3;
}

.cv-card :deep(h1:first-child) {
    margin-top: 0.5rem;
}

.cv-card :deep(ul) {
    margin: 0.25rem 0 1.25rem;
    padding-left: 1.25rem;
    list-style-type: disc;
    list-style-position: outside;
}

.cv-card :deep(li) {
    margin: 0.5rem 0;
    padding-left: 0.2rem;
    color: #3f3f46;
    font-size: 1rem;
    line-height: 1.75;
    text-align: left;
}

.cv-card :deep(li > p) {
    margin: 0.1rem 0;
    text-align: left;
}

.cv-card :deep(li::marker) {
    color: #3b82f6;
}

.cv-card :deep(li > strong:first-child),
.cv-card :deep(li > p > strong:first-child) {
    display: inline-block;
    margin-right: 0.25rem;
    padding: 0.05rem 0.4rem;
    border-radius: 999px;
    background: #eff6ff;
    color: #1d4ed8;
    font-size: 0.9em;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
}

.cv-card :deep(ul ul) {
    margin: 0.25rem 0 0.75rem;
    padding-left: 0.85rem;
    list-style-type: circle;
}
</style>

