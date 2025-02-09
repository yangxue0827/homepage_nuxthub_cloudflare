<script setup lang="ts">
defineProps(['type'])
</script>

<template>

    <div class="news-item flex gap-4 my-3">
        
        <div class="font-medium text-neutral-500 min-w-20 w-20">
          <slot name="date" class="text-justify" />
        </div>
        <UIcon v-if="type==='top'" name="stash:pin-thumbtack-solid" class="size-4 bg-red-600 -mb-0.5 -ml-4"/>
        <div class="font-normal">
          <slot name="news" />
        </div>
    </div>
</template>

<!-- <style>
@import "../../assets/css/main.css";
/* .news-item a{
    @apply inline-block text-blue-600 font-semibold rounded-2xl hover:underline hover:decoration-2 hover:decoration-dashed hover:underline-offset-4 hover:decoration-pink-500;
} */
.news-item a {
    @apply flex-1 text-blue-600 font-semibold rounded-2xl hover:underline hover:decoration-2 hover:decoration-dashed hover:underline-offset-4 hover:decoration-pink-500;
    word-wrap: break-word; /* 处理长单词 */
    white-space: normal; /* 允许文本自动换行 */
}
</style> -->