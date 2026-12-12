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
        <div class="news-card-title mb-3 mt-2 flex items-center gap-3 text-2xl font-bold leading-tight text-zinc-800">
            <span class="news-title-flame" aria-hidden="true">🔥</span>
            <span>Latest News</span>
            <span class="news-title-rule" aria-hidden="true"></span>
        </div>
        <div class="news-card-content flex items-stretch">
            <USeparator
                orientation="vertical"
                type="dashed"
                class="news-card-content-seperato hidden shrink-0 sm:ml-3 sm:mr-2 sm:block sm:w-2 sm:h-auto"
            />
            <ContentRenderer class="news-card-content-render min-w-0 flex-1"
                v-if="datanew"
                :value="datanew"
            />
        </div>

    </div>
</template>

<style>
.news-title-rule {
    height: 1px;
    flex: 1;
    background: linear-gradient(90deg, #e2e8f0, transparent);
}

.news-title-flame {
    display: inline-block;
    transform-origin: center bottom;
    animation: news-flame 2.4s ease-in-out infinite;
}

@keyframes news-flame {
    0%, 100% { transform: rotate(-3deg) scale(1); }
    50% { transform: rotate(3deg) scale(1.06); }
}

@media (prefers-reduced-motion: reduce) {
    .news-title-flame {
        animation: none;
    }
}
</style>
