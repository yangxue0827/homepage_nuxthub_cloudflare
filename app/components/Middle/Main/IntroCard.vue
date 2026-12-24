<script setup lang="ts">
const { site } = useAppConfig()
const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/introduction').first()
})

const { stats, failed } = useNuxtApp().$scholar
const scholar = `https://scholar.google.com/citations?user=${encodeURIComponent(site.settings.scholar_id)}`
const history = computed(() => {
    if (!stats.value) return []
    return Object.entries(stats.value.cites_per_year)
        .filter(([year, n]) => /^\d{4}$/.test(year) && Number.isSafeInteger(n) && n >= 0)
        .sort(([a], [b]) => Number(b) - Number(a))
        .map(([year, count]) => ({ year, count, label: count.toLocaleString('en-US') }))
})
const viewport = ref<HTMLDivElement | null>(null)
const activeYear = ref('')
const active = computed(() => history.value.find(item => item.year === activeYear.value))
const step = computed(() => {
    const raw = Math.max(3, ...history.value.map(item => item.count)) / 3
    const unit = 10 ** Math.floor(Math.log10(raw))
    return Math.ceil(raw / unit) * unit
})
// Keep the historical scroll position when the shared data gains a year.
watch(() => history.value.length, async () => {
    const plot = viewport.value
    if (!plot || plot.scrollLeft >= -1) return
    const previousWidth = plot.scrollWidth
    const previousLeft = plot.scrollLeft
    await nextTick()
    plot.scrollLeft = previousLeft + previousWidth - plot.scrollWidth
})
</script>

<template>
    <div class="about-card text-neutral-900">
      <div class="intro-layout with-citations">

        <ContentRenderer class="about-card-content-render"
            v-if="content"
            :value="content"
        />
        <figure v-if="content" class="cite-chart" aria-label="Google Scholar citations by year">
            <figcaption>
                <a :href="scholar" target="_blank" rel="noopener noreferrer">Citations by year</a>
                <span v-if="stats">{{ active ? `${active.year}: ${active.label}` : stats.updated.slice(0, 10) }}</span>
            </figcaption>
            <div v-if="!stats" role="status">{{ failed ? 'Data unavailable' : 'Loading...' }}</div>
            <template v-else>
            <dl class="cite-metrics">
                <div><dt>Citations</dt><dd>{{ stats.citedby.toLocaleString('en-US') }}</dd></div>
                <div><dt>h-index</dt><dd>{{ stats.hindex }}</dd></div>
                <div><dt>i10-index</dt><dd>{{ stats.i10index }}</dd></div>
            </dl>
            <div class="cite-plot" @mouseleave="activeYear = ''">
                <div v-for="i in [0, 1, 2, 3]" :key="i" class="cite-rule" :style="{ bottom: `${i * 100 / 3}%` }" aria-hidden="true">
                    <span>{{ (i * step).toLocaleString('en-US') }}</span>
                </div>
                <div ref="viewport" class="cite-scroll" dir="rtl">
                <div v-for="item in history" :key="item.year" class="cite-column" dir="ltr" tabindex="0"
                    role="img" :aria-label="`${item.year}: ${item.label} citations`"
                    @mouseenter="activeYear = item.year" @focus="activeYear = item.year"
                    @click="activeYear = item.year" @blur="activeYear = ''">
                    <i :style="{ height: `${item.count / (3 * step) * 100}%` }" />
                    <span>{{ item.year }}</span>
                </div>
                </div>
            </div>
            </template>
        </figure>
      </div>

    </div>
</template>

<style>
.about-card { container-type: inline-size; }
/* The five contact headings precede the first divider in 1.introduction.md. */
.intro-layout.with-citations { display: grid; grid-template-columns: minmax(0, 1fr); }
.with-citations > .about-card-content-render { display: contents; }
.with-citations > .about-card-content-render > * { grid-column: 1 / -1; min-width: 0; }
.cite-chart {
    grid-row: 6;
    grid-column: 1;
    align-self: center;
    width: min(100%, 16rem);
    justify-self: center;
    margin: 0.5rem 0;
    font: 10px/1.3 Arial, sans-serif;
    font-variant-numeric: tabular-nums;
    color: #64748b;
    container-type: inline-size;
}
.cite-chart figcaption { display: flex; align-items: baseline; justify-content: space-between; gap: 4px; white-space: nowrap; }
.global-style .cite-chart figcaption a { color: #334155; font-size: 11px; font-weight: 600; }
.cite-metrics { display: grid; grid-template-columns: 1.2fr 1fr 1fr; margin: 9px 0 0; text-align: center; }
.cite-metrics > div + div { border-left: 1px solid #e5e7eb; }
.cite-metrics dd { margin: 1px 0 0; font-size: 15px; font-weight: 600; color: #374151; }
.cite-plot { --plot-height: 84px; position: relative; height: var(--plot-height); margin: 13px 36px 29px 0; }
/* Start at the newest five bars without scripting the browser's scrolling. */
.cite-scroll {
    display: flex;
    height: calc(100% + 29px);
    overflow-x: auto;
    overflow-y: hidden;
    overscroll-behavior-x: contain;
    scrollbar-width: thin;
    scrollbar-color: #c5c8cd #f5f6f7;
}
.cite-scroll::-webkit-scrollbar { height: 6px; }
.cite-scroll::-webkit-scrollbar-thumb { background: #c5c8cd; border-radius: 6px; }
.cite-scroll::-webkit-scrollbar-track { background: #f5f6f7; }
.cite-rule { position: absolute; inset-inline: 0; border-top: 1px solid #e2e8f0; pointer-events: none; }
.cite-rule:first-child { border-color: #94a3b8; }
.cite-rule span { position: absolute; left: calc(100% + 6px); transform: translateY(-50%); }
.cite-column { flex: 1 0 20%; height: var(--plot-height); position: relative; display: flex; align-items: end; justify-content: center; cursor: pointer; }
.cite-column i { width: 66%; background: #c8cbd0; border-radius: 2px 2px 0 0; }
.cite-column:is(:hover, :focus) i { background: #848b95; }
.cite-column span { position: absolute; top: calc(100% + 6px); }
@container (max-width: 180px) {
    .cite-column:nth-child(even) span { visibility: hidden; }
    .cite-chart figcaption { flex-wrap: wrap; }
}
@container (min-width: 54rem) {
    .intro-layout.with-citations { grid-template-columns: minmax(0, 1fr) clamp(11.5rem, 19.33%, 16rem); column-gap: 1.25rem; }
    .with-citations > .about-card-content-render > :nth-child(-n+5) { grid-column: 1; }
    .cite-chart { grid-column: 2; grid-row: 1 / 6; align-self: end; margin: 0 0 1.1rem; }
}
.about-card-content-render h1 {
    margin: 0 0 1.1rem;
    color: #0f172a;
    font-size: clamp(2.6rem, 3.5vw, 3.3rem);
    line-height: 1.15;
    letter-spacing: -0.035em;
}

.about-card-content-render h1 + h3 {
    margin-top: 0;
    color: #475569;
    font-size: 1rem;
    font-weight: 600;
    line-height: 1.55;
    margin-bottom: 0.45rem;
}

.about-card-content-render h1 + h3 + h3 {
    margin-top: 0.45rem;
    color: #334155;
    font-size: 1.05rem;
    font-weight: 500;
    line-height: 1.6;
}

.about-card-content-render h1 + h3 + h3 + h3 {
    margin-top: 0.3rem;
    color: #64748b;
    font-size: 0.95rem;
    font-weight: 400;
    line-height: 1.6;
}

.about-card-content-render h4 {
    margin: 0.7rem 0 1.1rem;
    color: #1d4ed8;
    font-size: clamp(0.94rem, 1.1vw, 1rem);
    font-weight: 500;
    line-height: 1.8;
    overflow-wrap: anywhere;
}

.about-card-content-render h4 a {
    color: #1d4ed8;
    font-weight: 600;
    text-decoration: none;
    transition: color 180ms ease;
}

.about-card-content-render h4 a:hover {
    color: #1e40af;
    text-decoration: underline;
}

.about-card-content-render hr {
    margin: 1rem 0 1.25rem;
    border-color: #e2e8f0;
}

.about-card-content-render h2 {
    margin-top: 1.75rem;
    margin-bottom: 0.75rem;
    color: #0f172a;
    font-size: 1.65rem;
}

.about-card-content-render h2 ~ p {
    color: #334155;
    line-height: 1.8;
    text-align: left;
}

@media (max-width: 640px) {
    .about-card-content-render h1 + h3 + h3,
    .about-card-content-render h1 + h3 + h3 + h3 {
        font-size: 0.95rem;
    }
}
@media (prefers-reduced-motion: reduce) {
    .about-card-content-render h4 a { transition: none; }
}
</style>
