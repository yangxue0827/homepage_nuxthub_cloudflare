<script setup lang="ts">
defineProps(['type'])
</script>

<template>

    <div class="news-item relative flex items-start gap-4 rounded-lg border-b border-slate-100 px-3 py-2.5 last:border-b-0 transition duration-300 ease-out hover:translate-x-0.5 hover:bg-sky-50/70 hover:shadow-sm motion-reduce:transition-none">
        <div class="news-date w-20 min-w-20 shrink-0 pt-0.5 text-sm font-semibold tabular-nums text-slate-500 transition-colors duration-300">
          <slot name="date" />
        </div>
        <UIcon v-if="type==='top'" name="stash:pin-thumbtack-solid" class="size-4 bg-red-600 -mb-0.5 -ml-4"/>
        <div class="news-text min-w-0 flex-1 font-normal text-slate-700">
          <slot name="news" />
        </div>
    </div>
</template>

<style scoped>
.news-item::before {
    content: "";
    position: absolute;
    top: 1rem;
    left: -1rem;
    width: 0.5rem;
    height: 0.5rem;
    border: 2px solid white;
    border-radius: 9999px;
    background: #60a5fa;
    transition: background-color 250ms ease, box-shadow 250ms ease, transform 250ms ease;
}

.news-item {
    animation: news-enter 480ms cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
}

.news-item:nth-child(2) { animation-delay: 60ms; }
.news-item:nth-child(3) { animation-delay: 120ms; }
.news-item:nth-child(4) { animation-delay: 180ms; }
.news-item:nth-child(5) { animation-delay: 240ms; }

@keyframes news-enter {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
}

.news-item:hover::before {
    transform: scale(1.25);
    background: #2563eb;
    box-shadow: 0 0 0 4px rgb(59 130 246 / 14%);
}

.news-item:hover .news-date {
    color: #2563eb;
}

.news-date :deep(p),
.news-text :deep(p) {
    margin: 0;
    text-align: left;
}

.news-date :deep(p) {
    font-size: 0.95rem;
    line-height: 1.5;
    white-space: nowrap;
}

.news-text :deep(p) {
    color: #334155;
    font-size: 1.05rem;
    line-height: 1.65;
}

.news-text :deep(a) {
    color: #1d4ed8;
    font-weight: 600;
    text-decoration: none;
}

.news-text :deep(a:hover) {
    text-decoration: underline;
}

.news-text :deep(.news-link-group) {
    display: inline-block;
    white-space: nowrap;
}

.news-text :deep(.news-link-group img) {
    display: inline-block;
    height: 1.05em;
    margin-left: 0.15em;
    vertical-align: -0.12em;
}

@media (max-width: 639px) {
    .news-item::before {
        display: none;
    }
}

@media (prefers-reduced-motion: reduce) {
    .news-item,
    .news-item::before {
        animation: none;
        transition: none;
        transform: none;
    }

    .news-item:hover {
        transform: none;
    }
}
</style>
