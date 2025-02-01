<script setup lang="ts">
const { site } = useAppConfig()

interface Props {
    type?: string,
    owner?: string,
    repo?: string
}

const props = withDefaults(defineProps<Props>(), {
    type: "gh", //auto or manual
    owner: "open-mmlab",
    repo: "mmrotate"
});

const { data, status, error } = await useFetch(`/api/gs?type=meta&user_id=${site.settings.scholar_id}`)


</script>
<template>
    <span class="inline-block">
        <UBadge v-if="props.type === 'gs'" icon="academicons:google-scholar" size="sm" color="info" variant="outline">Citations: {{ status === 'pending'? 'Loading...' : data[0].citedby }}</UBadge>
        <NuxtImg
            v-else-if="props.type==='gh'"
            :src="'https://img.shields.io/github/stars/'+owner+'/'+repo+'?style=social'"
            class="h-4"
        />
    </span>
</template>
