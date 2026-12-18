<script setup lang="ts">
const { site } = useAppConfig()
const isScrolling = ref(false)
let hideTimer: ReturnType<typeof setTimeout> | undefined

function onSidebarScroll() {
    isScrolling.value = true
    clearTimeout(hideTimer)
    hideTimer = setTimeout(() => { isScrolling.value = false }, 800)
}

onBeforeUnmount(() => clearTimeout(hideTimer))

</script>

<template>
    <div class="fixed top-0 bottom-0">
        <div class="sidecard-container flex flex-col gap-2 w-full h-full overflow-y-auto overscroll-contain pt-8 pb-4 border-r-1 border-gray-300"
            :class="{ 'is-scrolling': isScrolling }"
            @scroll.passive="onSidebarScroll">
            <div class="lab-brand mx-auto mt-2 flex w-full max-w-[15rem] flex-col items-center gap-2 px-3">
                <div class="lab-logo-frame group relative w-full overflow-hidden rounded-2xl border border-sky-100 bg-white p-2 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-lg">
                    <div class="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-50/80 via-transparent to-cyan-50/50" />
                    <img
                        src="/images/logos/lab-logo.png"
                        :alt="`${site.sidecard.labname} laboratory logo`"
                        class="relative block h-auto w-full rounded-xl object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        fetchpriority="high"
                    >
                </div>
                <div class="flex items-center gap-2 text-sm font-semibold tracking-[0.12em] text-sky-700">
                    <span class="h-px w-5 rounded-full bg-sky-200" />
                    <span>{{ site.sidecard.labsrc }}</span>
                    <span class="h-px w-5 rounded-full bg-sky-200" />
                </div>
                <div class="h-px w-16 bg-gradient-to-r from-transparent via-sky-300 to-transparent" />
            </div>

            <div class="flex flex-col p-4 pt-4 w-full">
                <div class="APSideCardInfo flex flex-col my-3 justify-around items-center">
                    <div class="APSideCardInfoAvatar group relative overflow-hidden rounded-full">
                        <UAvatar
                            :size="60"
                            class="size-44 text-8xl border-none"
                            :src="site.sidecard.avatar"
                            :alt="site.sidecard.name"
                        />
                        <img
                            src="/images/common/yangxue-comic.webp"
                            alt=""
                            class="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:transition-none"
                        >
                    </div>
                    <div class="APSideCardInfoName mt-4">
                        <h2 class="text-xl font-bold">
                            {{ site.sidecard.name }}
                        </h2>
                    </div>
                    <div class="APSideCardInfoTags flex flex-col items-center justify-center gap-2 m-2">
                        <template v-for="tag in site.sidecard.description" :key="tag">
                            <UBadge
                                size="lg"
                                class="w-max rounded-full border-0 bg-blue-200/50 text-blue-500"
                            >
                                {{ tag }}
                            </UBadge>
                        </template>
                    </div>
                    <div class="APSideCardInfoLine w-full">
                        <USeparator type="dashed" size="xs" class="pt-2" label="Links" />
                    </div>
                </div>
                <div class="APSideCardLinks flex flex-row mx-auto gap-2 px-4 py-2 flex-wrap mb-4 justify-start">
                    <UTooltip v-for="link in site.sidecard.links" :text="link.title" :key="link.title" :delay-duration="0">
                        <UButton :href="link.link" :aria-label="link.title" target="_blank" class="size-10 rounded-full justify-center text-black p-0 hover:bg-blue-200/50" variant="ghost">
                            <UIcon :name="link.icon" :size="link.title==='Email' ? 22 : 30"
                                :class="{
                                    'text-[#4285F4]': link.icon === 'academicons:google-scholar',
                                    'text-[#FF2442]': link.icon === 'simple-icons:xiaohongshu',
                                    'text-[#0066FF]': link.icon === 'fa6-brands:zhihu'
                                }"
                            />
                        </UButton>
                    </UTooltip>
                </div>

                <div class="APSideCardHistory flex flex-col gap-5 px-4 pb-2">
                    <section>
                        <h3 class="mb-2 flex items-center gap-2 text-sm font-bold text-gray-700">
                            <UIcon name="i-lucide-briefcase" class="text-blue-500" />
                            Work Experience
                        </h3>
                        <div class="flex flex-col gap-2">
                            <div
                                v-for="item in site.sidecard.experience"
                                :key="item.period + item.title"
                                class="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/70 px-3 py-2"
                            >
                                <img
                                    :src="item.logo"
                                    :alt="`${item.organization} logo`"
                                    class="size-10 shrink-0 rounded-md border border-gray-100 bg-white p-1 object-contain"
                                    loading="lazy"
                                >
                                <div class="min-w-0">
                                    <p class="m-0 text-[11px] font-semibold text-blue-600">{{ item.period }}</p>
                                    <p class="m-0 mt-0.5 text-sm font-semibold leading-5 text-gray-800">{{ item.title }}</p>
                                    <p class="m-0 mt-0.5 text-xs leading-4 text-gray-500">{{ item.organization }}</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h3 class="mb-2 flex items-center gap-2 text-sm font-bold text-gray-700">
                            <UIcon name="i-lucide-graduation-cap" class="text-blue-500" />
                            Education
                        </h3>
                        <div class="flex flex-col gap-2">
                            <div
                                v-for="item in site.sidecard.education"
                                :key="item.period + item.institution"
                                class="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50/70 px-3 py-2"
                            >
                                <img
                                    :src="item.logo"
                                    :alt="`${item.institution} logo`"
                                    :class="['size-10 shrink-0 rounded-md border border-gray-100 bg-white p-1 object-contain', { 'brightness-0': item.monochromeLogo }]"
                                    loading="lazy"
                                >
                                <div class="min-w-0">
                                    <p class="m-0 text-[11px] font-semibold text-blue-600">{{ item.period }}</p>
                                    <p class="m-0 mt-0.5 text-sm font-semibold leading-5 text-gray-800">{{ item.degree }}</p>
                                    <p class="m-0 mt-0.5 text-xs leading-4 text-gray-500">{{ item.institution }}</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <section class="APSideCardOthers mt-2 flex flex-col gap-2 border-t border-dashed border-gray-200 px-4 pt-4">
                    <h3 class="mb-1 flex items-center gap-2 text-sm font-bold text-gray-700">
                        <UIcon name="i-lucide-globe-2" class="text-sky-500" />
                        Visitor Map
                    </h3>
                    <div class="flex min-h-28 w-full justify-center overflow-hidden rounded-xl border border-gray-100 bg-white py-2">
                        <UtilsClusterMap />
                    </div>
                </section>
            </div>


        </div>
    </div>

</template>

<style scoped>
.sidecard-container {
    --thumb: transparent;
    scrollbar-color: var(--thumb) transparent;
    scrollbar-width: thin;
}
.sidecard-container.is-scrolling {
    --thumb: #94a3b8;
}
.sidecard-container::-webkit-scrollbar {
    width: 6px;
    background: transparent;
}
.sidecard-container::-webkit-scrollbar-thumb {
    background: var(--thumb);
    border-radius: 6px;
}
</style>
