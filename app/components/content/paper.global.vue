<template>
    <div class="flex flex-col gap-6">
        <div
            v-for="(paper, idx) in showList"
            :key="paper.stem"
            :style="{ animationDelay: (Math.min(idx, 6) * 60) + 'ms' }"
            class="pub-item flex flex-col sm:flex-row w-full min-h-40 h-max items-center rounded-xl border border-slate-100 bg-white/80 px-3 py-4"
        >
            <MiddleMainPubItemCard :paper />
            <!-- <div class="pub-item-image relative bg-slate-0 rounded-2xl h-full flex-none overflow-hidden">
                <div class="pub-item-tags absolute top-3 left-0 w-max z-1 flex flex-col gap-1">
                    <UtilsTag
                        :bordered="false"
                        :round="false"
                        class="text-white bg-blue-500 text-xs font-semibold rounded-r-md hover:bg-blue-600/80 hover:text-black z-20"
                    >
                        {{ paper.meta?.short_name }}
                    </UtilsTag>
                    <UtilsTag
                        v-if="paper.meta?.award !== 'Poster'"
                        :bordered="false"
                        :round="false"
                        class="text-white bg-red-600/75 text-xs font-semibold rounded-r-md hover:bg-lime-600/50 hover:text-black z-20"
                    >
                        {{ paper.meta?.award }}
                    </UtilsTag>
                </div>

                <NuxtImg
                    :src="paper.meta?.image || '/imgseg.png'"
                    alt="Image"
                    fit="scale-down"
                    class="ease-out overflow-clip duration-300 w-64 h-40 hover:ease-in-out hover:duration-300 hover:scale-110"
                    placeholder
                    loading="lazy"
                />
            </div> -->

            <!-- <div class="pub-item-content pl-6 grow flex flex-col justify-between gap-2 h-full">
                <div class="pub-item-content-details">
                    <div class="pub-item-content-title text-lg font-medium">
                        {{ paper.title }} <span class=" text-black-500">({{ paper.meta.short_name }}, {{ paper.meta.year }})</span>
                        <span v-if="paper.meta.ggid">
                            <UButton
                                as="a"
                                to=""
                                color="error"
                                size="sm"
                                variant="soft"
                                class="ml-1 text-black text-xs hover:font-semibold rounded-lg py-1 px-2"
                            >
                            Citation: {{ githubDataList[idx] }}

                            </UButton>
                        </span>
                    </div>
                    <div class="pub-item-content-tags flex flex-wrap gap-2 my-1">

                            <UBadge v-for="tag in paper.meta.tags" :key="tag" color="success" size="sm" variant="subtle" class="rounded-full text-green-700">
                                <span>{{ tag }}</span>
                            </UBadge>

                    </div>
                    <div class="pub-item-content-author mt-1.5 text-base text-zinc-500">
                        <template v-for="(author, index) in paper.meta.authors" :key="index">
                            <span
                                :class="{
                                    addBold: author.replace(/[*#+]$/, '') === site.sidecard.name
                                }"
                            >
                                <UChip v-if="author.endsWith('*')" color="success" inset size="2xs">
                                    {{ author.replace(/[*#+]$/, '') }}
                                </UChip>
                                <UChip v-else-if="author.endsWith('#')" color="info" inset size="2xs">
                                    {{ author.replace(/[*#+]$/, '') }}
                                </UChip>
                                <UChip v-else-if="author.endsWith('+')" color="error" inset size="2xs">
                                    {{ author.replace(/[*#+]$/, '') }}
                                </UChip>
                                <UChip v-else :show=false>
                                    {{ author.replace(/[*#+]$/, '') }}
                                </UChip>
                            </span>
                            <span v-if="index !== paper.meta.authors.length - 1">, </span>
                        </template>
                    </div>
                </div>
                <div class="pub-item-content-links flex flex-wrap gap-2">
                    <span class="hidden">
                        <slot />
                    </span>
                    <span v-for="item in paper.meta.attachments" :key="item.text">
                        <UButton
                            v-if="item.text.length > 0"
                            as="a"
                            :to="item.link"
                            target="_blank"
                            color="primary"
                            size="sm"
                            variant="outline"
                            class="hover:text-black hover:font-semibold rounded-lg py-1 px-2"
                        >
                            {{ item.text }}
                        </UButton>
                    </span>

                </div>
            </div> -->
        </div>
    </div>
</template>

<style scoped>
.pub-item {
    animation: pub-enter 480ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
    transition:
        transform 250ms ease,
        border-color 250ms ease,
        background-color 250ms ease,
        box-shadow 250ms ease;
}

.pub-item:hover {
    transform: translateY(-2px);
    border-color: #bae6fd;
    background-color: rgb(240 249 255 / 72%);
    box-shadow: 0 8px 18px rgb(15 23 42 / 6%);
}

@keyframes pub-enter {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
    .pub-item,
    .pub-item:hover {
        animation: none;
        transition: none;
        transform: none;
    }
}
</style>

<script setup lang="ts">


const { site } = useAppConfig()
interface Props {
    mode?: string;
    paperId?: string[];
    top_k?: number;
}

const props = withDefaults(defineProps<Props>(), {
    mode: "auto", //auto or manual
    paperId: ['2024_arXiv_FLoRA', '2024_NeurIPS_PIIP'],
});

const leadOnly = inject('recentWorksLeadOnly', ref(false))
const publishedOnly = inject('recentWorksPublishedOnly', ref(false))
const display = inject<{ limit: Ref<number>, max: number }>('recentWorksLimit')
const isLeadAuthor = (author: string, index: number) => {
    const name = author.replace(/[*#+]+\s*$/, '').trim()
    return name === site.sidecard.name && (index === 0 || /[*#+]\s*$/.test(author))
}

const { data: lists } = await useAsyncData(async () => {
    const auto = props.mode === 'auto'
    const query = queryCollection('papers').select('stem', 'path', 'year', 'title', 'meta')
    const papers = auto
        ? await query.order('date', 'DESC').all()
        : await query.where('stem', 'in', props.paperId.map(item => `papers/${item}`)).all()

    // Cache enough matches per filter for the largest selectable count.
    const limit = auto ? (display?.max || props.top_k || site.settings.top_k_latest_pubs) : papers.length
    const getLists = (items: typeof papers) => ({
        latest: items.slice(0, limit),
        led: items.filter(({ meta }) => Array.isArray(meta?.authors) && meta.authors.some(isLeadAuthor)).slice(0, limit)
    })
    const published = papers.filter(({ meta }) => meta?.type === 'Conference' || meta?.type === 'Journal')
    return { all: getLists(papers), published: getLists(published) }
})

const showList = computed(() => {
    const group = publishedOnly.value ? lists.value?.published : lists.value?.all
    const matches = leadOnly.value ? group?.led : group?.latest
    return display && props.mode === 'auto' ? matches?.slice(0, display.limit.value) : matches
})

</script>
