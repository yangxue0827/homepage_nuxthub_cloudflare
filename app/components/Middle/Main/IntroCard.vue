<script setup lang="ts">
const { data: content } = await useAsyncData(() => { return queryCollection('index').path('/home/introduction').first()
})
</script>

<template>
    <div class="about-card flex flex-col justify-between text-neutral-900">

        <ContentRenderer class="about-card-content-render"
            v-if="content"
            :value="content"
        />

    </div>
</template>

<style>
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
