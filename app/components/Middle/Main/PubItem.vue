<script setup lang="ts">

const { site } = useAppConfig()

interface Props {
  post: object
  gid: string | undefined
}
const props = withDefaults(defineProps<Props>(), {
    post: undefined,
    gid: undefined
});

const citednum = ref<number | null>(null)

if (props.gid) {
    const { data: citation } = await useFetch(`/api/gs?type=paper&ggid=${encodeURIComponent(props.gid)}`)
    citednum.value = citation.value?.num_citations ?? null
}

const authorName = (author: string) => author.replace(/[*#+]+\s*$/, '').trim()
const authorMarkers = (author: string) => [...new Set(author.match(/[*#+]+$/)?.[0] ?? '')]
const authorPunctuation = (author: string, index: number, total: number) => index === total - 1 ? '. ' : ', '

const awardFontSize = (award: string) => {
    const maxCharsAtDefaultSize = 6;
    const defaultFontSize = 12;
    const minimumFontSize = 8;
    const length = String(award ?? '').length;

    if (length <= maxCharsAtDefaultSize) return undefined;
    return `${Math.max(minimumFontSize, defaultFontSize * maxCharsAtDefaultSize / length)}px`;
};

//const ggid = ref(props.post?.meta.ggid)

//const { data: citednum, status, error } = await useFetch(`/api/gs?type=paper&ggid=${ggid.value}`)
// const { data, status, error, refresh } = await useFetch('/api/gs', {
//   query: { type: "paper", ggid: props.gid },
//   cache: 'no-cache',
//   lazy: true,
//   server: false
// })

</script>


<template>
      <div class="paper-tags min-w-16 max-w-16 mr-2 flex flex-col gap-2 p-1">
          <UBadge
              v-if="post.meta.award.toUpperCase() !== 'POSTER'"
              color="error"
              variant="subtle"
              size="sm"
              class="w-full justify-center overflow-hidden rounded-full text-red-700"
          >
              <span
                  class="award-label"
                  :style="{ '--award-font-size': awardFontSize(post.meta.award) }"
              >
                  {{ post.meta.award.toUpperCase() }}
              </span>
          </UBadge>
          <UBadge
              color="info"
              variant="subtle"
              size="sm"
              class="w-full justify-center overflow-hidden rounded-full text-blue-700"
          >
              <span class="short-name-label">
                  {{ post.meta.short_name }}
              </span>
          </UBadge>
      </div>
      <div class="paper-info min-w-0 text-base sm:text-lg text-left break-words">
          <div class="pub-authors inline">
              <template v-for="(author, index) in post.meta.authors" :key="index">
                  <span :class="{ 'font-bold': authorName(author) === site.sidecard.name }">
                    {{ authorName(author) }}<sup v-if="authorMarkers(author).length" class="-ml-0.5 inline-flex align-super gap-px leading-none">
                      <span
                        v-for="marker in authorMarkers(author)"
                        :key="marker"
                        class="inline-block size-1.5 rounded-full"
                        :class="marker === '*' ? 'bg-green-500' : marker === '#' ? 'bg-blue-500' : 'bg-red-500'"
                        :title="marker === '*' ? 'Equal contribution' : marker === '#' ? 'Corresponding author' : 'Project Leader'"
                      />
                    </sup>{{ authorPunctuation(author, index, post.meta.authors.length) }}</span>
              </template>
          </div>
          <div class="pub-title inline text-[#1661AB] font-medium">
              <span>
                  {{ post.title }}
              </span>
              <span>.&nbsp;</span>
          </div>
          <div class="pub-publish inline">
              <span class="font-semibold">
                  {{ post.meta.journal_conference }}
              </span>
              <span>,&nbsp;</span>
          </div>
          <div v-if="post.meta.additional_info" class="pub-extra inline">
              <span>
                  {{ post.meta.additional_info }}
              </span>
              <span>,&nbsp;</span>
          </div>
          <div class="pub-year inline">
              <span>
                  {{ post.year }}
              </span>
              <span>.&nbsp;</span>
          </div>
          <div class="pub-links flex flex-row gap-2">
              <span v-for="item in post.meta.attachments" :key="item.text">
                <UButton
                    v-if="item.text.length > 0"
                    as="a"
                    :to="item.link"
                    target="_blank"
                    color="primary"
                    size="sm"
                    variant="outline"
                    class="rounded-md hover:text-black hover:font-semibold py-1 px-2"
                >
                    {{ item.text }}
                </UButton>
              </span>
              <span class="inline-flex ml-1">
                  <UButton
                      as="span"
                      color="primary"
                      size="sm"
                      variant="outline"
                      class="rounded-md hover:text-black hover:font-semibold py-1 px-2"
                  >
                      <UIcon name="academicons:google-scholar" class="size-4" />Citation: {{ citednum ?? '—' }}
                  </UButton>
              </span>
          </div>
      </div>
</template>



<style scoped>
.award-label {
    display: inline-block;
    white-space: nowrap;
    line-height: 1.1;
    font-size: var(--award-font-size, inherit) !important;
}

.short-name-label {
    display: block;
    width: 100%;
    white-space: normal;
    overflow-wrap: anywhere;
    text-align: center;
}
</style>
