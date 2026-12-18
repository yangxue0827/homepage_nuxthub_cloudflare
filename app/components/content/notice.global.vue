<template>
    <section class="notice-card my-5 overflow-hidden rounded-xl border border-slate-200 border-l-4 border-l-red-500 bg-slate-50/70">
        <div class="notice-copy grid grid-cols-1 divide-y divide-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <slot />
        </div>
    </section>
</template>

<style scoped>
.notice-card .notice-copy :deep(p) {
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

.notice-card .notice-copy :deep(a) {
    color: #dc2626;
    font-weight: 600;
    text-decoration: none;
}

.notice-card .notice-copy :deep(a:hover) {
    text-decoration: underline;
}
</style>
