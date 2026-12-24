<script setup lang="ts">
import type { MarkdownRoot, MinimalElement, MinimalTree } from '@nuxt/content'

const { site } = useAppConfig()
const leadOnly = ref(true)
const publishedOnly = ref(false)

const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/pubs').first()
})

// Nuxt Content stores numeric ::paper props as bindings in the compact tree.
const body = content.value?.body as MarkdownRoot | MinimalTree | undefined
const settings = body?.type === 'minimal'
    ? body.value.find((node): node is MinimalElement => Array.isArray(node) && node[0] === 'paper')?.[1]
    : body?.children.filter(node => node.type === 'element').find(node => node.tag === 'paper')?.props
const defaultLimit = Number(settings?.[':top_k'] ?? settings?.top_k) || site.settings.top_k_latest_pubs
const { data: papers } = await useAsyncData('recent-works-auto', async () => {
    if (settings?.mode === 'manual') return []
    return queryCollection('papers').select('stem', 'path', 'year', 'title', 'meta')
        .order('date', 'DESC').all()
})

function matchesFilters({ meta }: { meta: Record<string, unknown> }) {
    if (publishedOnly.value && meta?.type !== 'Conference' && meta?.type !== 'Journal') return false
    if (!leadOnly.value) return true
    return Array.isArray(meta?.authors) && meta.authors.some((author: string, index: number) => {
        const name = author.replace(/[*#+]+\s*$/, '').trim()
        return name === site.sidecard.name && (index === 0 || /[*#+]\s*$/.test(author))
    })
}
provide('recentWorksFilter', matchesFilters)
const matches = computed(() => (papers.value ?? []).filter(matchesFilters))
const maximum = computed(() => matches.value.length)
const presets = [...new Set([5, 10, 15, 20, 30, 50, defaultLimit])].sort((a, b) => a - b)
const limits = computed(() => [...presets.filter(n => n < maximum.value), maximum.value])
// null keeps an explicit choice of all papers in sync with both filters.
const requested = ref<number | null>(defaultLimit)
const limit = computed({
    get: () => Math.min(requested.value ?? maximum.value, maximum.value),
    set: (n: number) => { requested.value = n === maximum.value ? null : n },
})
provide('recentWorksVisible', computed(() => matches.value.slice(0, limit.value)))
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
            <div class="flex grow flex-wrap items-center gap-x-4 gap-y-2">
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
                <label v-if="settings?.mode !== 'manual'" class="ml-auto inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700">
                    Show
                    <select
                        v-model.number="limit"
                        :disabled="maximum === 0"
                        aria-label="Maximum number of recent works"
                        title="Maximum number of recent works"
                        class="h-6 cursor-pointer bg-transparent font-medium tabular-nums focus-visible:outline-blue-500"
                    >
                        <option v-for="count in limits" :key="count" :value="count">{{ count }}</option>
                    </select>
                </label>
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
