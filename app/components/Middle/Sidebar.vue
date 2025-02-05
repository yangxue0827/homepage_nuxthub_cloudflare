<script setup lang="ts">
const { site } = useAppConfig()

</script>

<template>
    <div class="fixed top-0 bottom-0">
        <div class="sidecard-container flex flex-col gap-2 w-full h-full pt-8 border-r-1 border-gray-300">
            <div class="site-name text-center text-4xl font-bold text-amber-800 mt-6">
                {{ site.sidecard.labname }}
            </div>
            <div class="site-name text-center text-2xl font-bold text-amber-800">
                {{ site.sidecard.labsrc }}
            </div>

            <div class="flex flex-col p-4 pt-8 w-full">
                <div class="APSideCardInfo flex flex-col my-4 justify-around items-center">
                    <div class="APSideCardInfoAvatar">
                        <UAvatar
                            :size="60"
                            class="size-44 text-8xl border-none"
                            :src="site.sidecard.avatar"
                            :alt="site.sidecard.name"
                        />
                    </div>
                    <div class="APSideCardInfoName mt-6">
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
                        <UButton :href="link.link" target="_blank" class="size-10 rounded-full justify-center text-black p-0 hover:bg-blue-200/50" variant="ghost">
                            <UIcon :name="link.icon" :size="link.title==='Email' ? 22 : 30" />
                        </UButton>
                    </UTooltip>
                </div>
                <div class="APSideCardOthers hidden">
                    <!-- <UtilsClusterMap /> -->
                </div>
            </div>


        </div>
    </div>

</template>

<style>

</style>
