<template>
  <div class="flex min-h-28 w-full flex-col items-center justify-center">
    <div
      ref="mapContainer"
      class="flex min-h-28 w-full items-center justify-center"
      aria-label="Visitor map"
    />

    <a
      v-if="showFallback"
      href="https://mapmyvisitors.com/web/1ca0s"
      title="Visitor map"
      target="_blank"
      rel="noopener noreferrer"
      class="flex w-full justify-center"
    >
      <img
        src="https://mapmyvisitors.com/map.png?d=DEmOqcj3Z9zOGsgIL4rRJCXoaNG7q8GxJgXoL2aLYvE&cl=0c0c0c"
        width="280"
        height="140"
        alt="Map of recent visitors"
        class="h-auto max-w-full"
      >
    </a>

    <p
      v-if="chinaVisits !== null"
      class="m-0 text-center text-[10px] leading-4 text-gray-400"
    >
      China backup: {{ chinaVisits }}
    </p>
  </div>
</template>

<script setup lang="ts">
const mapContainer = ref<HTMLDivElement | null>(null)
const chinaVisits = useState<number | null>('china-visits', () => null)
const showFallback = ref(false)

let fallbackTimer: ReturnType<typeof setTimeout> | undefined

function enableFallback() {
  showFallback.value = true
}

onMounted(async () => {
  const container = mapContainer.value

  if (container && !document.getElementById('mapmyvisitors')) {
    const script = document.createElement('script')

    script.type = 'text/javascript'
    script.id = 'mapmyvisitors'
    script.src =
      'https://mapmyvisitors.com/map.js?cl=0c0c0c&w=a&t=tt&d=DEmOqcj3Z9zOGsgIL4rRJCXoaNG7q8GxJgXoL2aLYvE&co=ffffff&ct=000000'
    script.async = true

    script.onerror = () => {
      console.warn('MapMyVisitors could not be loaded')
      enableFallback()
    }

    script.onload = () => {
      fallbackTimer = setTimeout(() => {
        if (!document.getElementById('mapmyvisitors-widget')) {
          enableFallback()
        }
      }, 3000)
    }

    container.appendChild(script)

    fallbackTimer = setTimeout(() => {
      if (!document.getElementById('mapmyvisitors-widget')) {
        enableFallback()
      }
    }, 8000)
  } else if (!document.getElementById('mapmyvisitors-widget')) {
    enableFallback()
  }

  if (chinaVisits.value === null) {
    try {
      chinaVisits.value = await $fetch<number>('/api/visitor')
    } catch (error) {
      console.error('Failed to load China visitor count:', error)
    }
  }
})

onBeforeUnmount(() => {
  if (fallbackTimer) {
    clearTimeout(fallbackTimer)
  }
})
</script>