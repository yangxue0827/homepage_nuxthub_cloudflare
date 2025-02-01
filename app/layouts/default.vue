<script setup lang="ts">

</script>

<template>
  <div class="Layout h-screen w-screen min-h-full">
    <div class="w-full p-0 m-0 relative 2xl:max-w-[1536px] xl:mx-auto">
      <div class="layout-header fixed top-0 right-0 left-0">
        <div class="default-layout-header">
          <HeaderNavbar />
        </div>
      </div>
      <div class="layout-middle flex flex-col md:flex-row px-2">
        <div class="default-layout-sider w-full p-2 md:w-72 md:max-w-72 md:min-w-72 lg:w-80 lg:max-w-80 lg:min-w-80 lg:p-4 relative h-screen">
          <MiddleSidebar />
        </div>

        <div class="default-layout-main mt-16 w-full relative z-auto flex-auto overflow-hidden h-full">
          <UContainer class="mx-4 relative">
            <slot />
          </UContainer>
        </div>
      </div>
    </div>
  </div>
</template>
