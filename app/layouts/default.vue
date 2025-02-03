<script setup lang="ts">

</script>

<template>
  <div class="Layout h-screen w-screen min-h-full">
    <div class="w-full p-0 m-0 relative 2xl:max-w-[1536px] xl:mx-auto">
      <div class="layout-header px-2">
        <div class="default-layout-header flex justify-end">
          <UContainer class="mx-4 relative text-2xl">
            <!-- <HeaderNavbar /> -->
            <HeaderNavbarMultiOS />
          </UContainer>

        </div>
      </div>
      <div class="layout-middle relative flex flex-col -mt-16 md:flex-row px-2">
        <div class="default-layout-sider hidden w-full p-2 md:w-72 md:max-w-72 md:min-w-72 lg:w-80 lg:max-w-80 lg:min-w-80 lg:p-4 md:block static top-0 h-screen">
          <MiddleSidebar />
        </div>

        <div class="default-layout-main mt-16 w-full relative z-auto flex flex-col overflow-hidden min-h-max justify-between">
          <UContainer class="mx-4 relative">
            <slot />
          </UContainer>
          <UContainer class="default-layout-main-footer mx-4 static bottom-0">
            <div class="my-6 text-center text-xs text-gray-400">Copyright © 2017-{{ new Date().getFullYear() }} | Powered by Nuxt & Cloudflare</div>
          </UContainer>
        </div>

      </div>
    </div>
  </div>
</template>
