<script setup lang="ts">
import { transformNav } from "../../composables/nav"
const route = useRoute()
const { site } = useAppConfig()

const items = computed(() => {
  const orinav = transformNav(site.nav, 'none')
  return Object.values(orinav)
})

</script>

<template>
  <HeaderMultiOS class="my-2">
    <template #title>
    </template>

    <UNavigationMenu
      :items="items"/>

    <template #right>

      <UTooltip text="VisionXLab" :kbds="['meta', 'G']">
        <UButton
          color="neutral"
          variant="ghost"
          to="https://github.com/orgs/VisionXLab"
          target="_blank"
          icon="i-simple-icons-github"
          aria-label="GitHub"
        />
      </UTooltip>
    </template>

    <template #content>
      <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5 my-2" />
    </template>
  </HeaderMultiOS>
</template>

