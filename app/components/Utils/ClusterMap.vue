<template>
  <div
    ref="mapContainer"
    class="flex min-h-28 w-full items-center justify-center"
    aria-label="Visitor map"
  />
</template>

<script setup lang="ts">
const mapContainer = ref<HTMLDivElement | null>(null)

onMounted(() => {
  const container = mapContainer.value
  if (!container || document.getElementById('mapmyvisitors')) return

  const script = document.createElement('script')
  script.type = 'text/javascript'
  script.id = 'mapmyvisitors'
  script.src = 'https://mapmyvisitors.com/map.js?cl=0c0c0c&w=a&t=tt&d=DEmOqcj3Z9zOGsgIL4rRJCXoaNG7q8GxJgXoL2aLYvE&co=ffffff&ct=000000'
  script.async = true
  container.appendChild(script)
})
</script>
