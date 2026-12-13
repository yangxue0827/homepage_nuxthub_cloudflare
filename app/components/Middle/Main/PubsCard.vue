<script setup lang="ts">
const { site } = useAppConfig()
const leadOnly = ref(true)
const publishedOnly = ref(false)
provide('recentWorksLeadOnly', leadOnly)
provide('recentWorksPublishedOnly', publishedOnly)

const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/pubs').first()
})
</script>

<template>
    <div class="pubs-card flex flex-col justify-between">
        <div class="pubs-card-title mb-3 mt-2 flex items-center gap-3 text-2xl font-bold leading-tight text-zinc-800">
            <span class="pubs-title-flame" aria-hidden="true">🔥</span>
            <span>Recent Works</span>
            <span class="pubs-title-rule" aria-hidden="true"></span>
        </div>
        <div class="description pl-6 py-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span><UChip color="success" standalone inset size="md" class="pr-2" /> Equal contribution</span>
            <span><UChip color="info" standalone inset size="md" class="pr-2" /> Corresponding author</span>
            <span><UChip color="error" standalone inset size="md" class="pr-2" /> Project Leader</span>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
                <USwitch
                    v-model="leadOnly"
                    :label="`Led by ${site.sidecard.name}`"
                    title="First or co-first author, corresponding author, or project leader"
                />
                <USwitch
                    v-model="publishedOnly"
                    label="Published only"
                    title="Conference and journal papers only"
                />
            </div>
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

<style scoped>
.pubs-title-rule {
    height: 1px;
    flex: 1;
    background: linear-gradient(90deg, #e2e8f0, transparent);
}

.pubs-title-flame {
    display: inline-block;
    transform-origin: center bottom;
    animation: pubs-flame 2.4s ease-in-out infinite;
}

@keyframes pubs-flame {
    0%, 100% { transform: rotate(-3deg) scale(1); }
    50% { transform: rotate(3deg) scale(1.06); }
}

@media (prefers-reduced-motion: reduce) {
    .pubs-title-flame {
        animation: none;
    }
}
</style>
