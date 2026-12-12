<template>
    <section class="notice-card my-5 overflow-hidden rounded-xl border border-slate-200 border-l-4 border-l-sky-500 bg-slate-50/70">
        <div class="notice-copy grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <slot />
        </div>
    </section>
</template>

<style scoped>
.notice-copy :deep(p) {
    min-width: 0;
    margin: 0;
    padding: 1.1rem 1.35rem;
    color: #475569;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.75;
    text-align: left;
    overflow-wrap: anywhere;
}

.notice-copy :deep(a) {
    color: #1d4ed8;
    font-weight: 600;
    text-decoration: none;
}

.notice-copy :deep(a:hover) {
    text-decoration: underline;
}
</style>
