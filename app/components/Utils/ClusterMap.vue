
<template>
  <div>
    <div id="clustrmaps"></div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  const script = document.createElement('script')
  script.src = '//cdn.clustrmaps.com/map_v2.js?cl=111010&w=200&t=tt&d=1ylkU03zMJkKac7MzDvAmVgXDxRa2QeOC8jGlAKhqhM&co=ffffff&ct=808080&cmo=3acc3a&cmn=ff5353'  // 外部 JS 文件链接
  script.async = true
  script.id = 'clustrmaps'
  script.type = 'text/javascript'

  // 将 script 插入到 id="visitor-count" 的 div 内
  const targetElement = document.getElementById('clustrmaps')
  if (targetElement) {
    targetElement.appendChild(script)
  } else {
    console.error('Element with ID "visitor-count" not found.')
  }
})
</script>
