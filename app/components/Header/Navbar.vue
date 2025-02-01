<script setup lang="ts">
import BlurReveal from '../Utils/BlurReveal.vue';
const {site} = useAppConfig()

</script>

<template>
<div class="navbar w-full h-16 bg-center bg-contain border-0">
    <header class="w-full bg-zinc-800/750 border-0 border-[var(--ui-border)] -mb-px sticky top-0 z-50 text-zinc-900 font-bold">
        <div class="navbar-container max-w-[var(--ui-container)] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-end gap-3 h-16">
            <div class="navbar-icon text-2xl py-3 hidden">
                {{ site.title }}
            </div>
            <div class="navbar-navitems hidden sm:flex gap-10 text-lg">
                <NuxtLink
                    v-for="item in site.nav"
                    :to="item.href"
                    :external="item.external"
                    prefetch
                    class="navbar-navitem hover:text-[var(--ui-primary)] py-1 border-b-2 border-transparent transition-colors duration-200"
                    active-class="nav-active"
                >
                    {{ item.title }}
                </NuxtLink>
            </div>
        </div>
    </header>

</div>

</template>

<style>
@import "../../assets/css/main.css";
.nav-active {
    @apply text-[var(--ui-primary)] border-0 border-[var(--ui-primary)] transition-colors duration-200;
}

</style>
