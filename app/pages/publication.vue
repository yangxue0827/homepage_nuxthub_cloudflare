<script setup lang="ts">
const { site } = useAppConfig()

const YearOrTag = ref<'year' | 'tag'>('year')
const selectItem = ref<string | number>('ALL')
const switchState = ref(true)
const leadOnly = ref(false)
const publishedOnly = ref(false)

const tags = useState('paperTags').value
const configuredYears = useState<(string | number)[]>('paperYears').value
const selectedTags = ref<string[]>([])
const selectedTagLabel = computed(() => selectedTags.value.length ? selectedTags.value.join('+') : 'ALL')

const { data: papers } = await useAsyncData(() =>
  queryCollection('papers')
    .order('date', 'DESC')
    .select('stem', 'year', 'title', 'meta')
    .all()
)

// Conference years can be later than the date used for sorting.
const years = computed(() => {
  const options = new Set(configuredYears.slice(1).map(Number))
  for (const paper of papers.value ?? []) {
    const year = Number(paper.year)
    if (Number.isInteger(year) && year >= (site.settings.pub_select_start_year || 2018)) options.add(year)
  }
  return ['ALL', ...Array.from(options).sort((a, b) => b - a)]
})

const isLeadAuthor = (author: string, index: number) => {
  const name = author.replace(/[*#+]+\s*$/, '').trim()
  return name === site.sidecard.name && (index === 0 || /[*#+]\s*$/.test(author))
}

const homepages = computed(() => {
  let items = papers.value ?? []
  if (leadOnly.value) {
    items = items.filter(({ meta }) => Array.isArray(meta?.authors) && meta.authors.some(isLeadAuthor))
  }
  if (publishedOnly.value) {
    items = items.filter(({ meta }) => meta?.type === 'Conference' || meta?.type === 'Journal')
  }
  if (YearOrTag.value === 'year') {
    return selectItem.value === 'ALL' ? items : items.filter(item => Number(item.year) === selectItem.value)
  }
  if (!selectedTags.value.length) return items
  return items.filter(item => {
    const tags = item.meta?.tags
    return Array.isArray(tags) && selectedTags.value.every(tag => tags.includes(tag))
  })
})

const toggleTag = (tag: string) => {
  if (tag === 'ALL') {
    selectedTags.value = []
    return
  }

  selectedTags.value = selectedTags.value.includes(tag)
    ? selectedTags.value.filter(selectedTag => selectedTag !== tag)
    : [...selectedTags.value, tag]
};

watch(switchState, (newState) => {
  selectedTags.value = []
  if (newState) {
    YearOrTag.value = 'year'
    selectItem.value = 'ALL'
  } else {
    YearOrTag.value = 'tag'
    selectItem.value = 'ALL'
  }
});
</script>

<template>
  <div class="index-content global-style m-3 flex flex-col gap-3">
    <div class="flex flex-row items-center">
      <h1 class="text-3xl font-bold mr-4">Publications</h1>
      <USwitch v-model="switchState" :label="YearOrTag==='year'? 'Sorted by Year': 'Sorted by Tag'" />
    </div>
    <div class="sec-pub-filter flex flex-wrap gap-3 justify-start">
      <template v-if="YearOrTag === 'year'">
        <UButton
          v-for="year in years"
          :key="year"
          @click="selectItem = year"
          :class="{ active: selectItem===year }"
          variant="ghost"
          class="active-tag rounded-sm px-3 text-black border-1 border-dashed border-zinc-300"
          >
          {{ year }}
        </UButton>
      </template>
      <template v-else-if="YearOrTag === 'tag'">
        <UButton
          v-for="tag in tags"
          :key="tag"
          @click="toggleTag(tag)"
          :class="{ active: tag === 'ALL' ? selectedTags.length === 0 : selectedTags.includes(tag) }"
          variant="ghost"
          class="active-tag rounded-sm px-3 text-black border-1 border-dashed border-zinc-300"
          >
          {{ tag }}
        </UButton>
      </template>
    </div>
    <div class="sec-pub-content-more flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 -mb-6">
          <span><UChip color="success" standalone inset size="md" class="pr-2" /> Equal contribution</span>
          <span><UChip color="info" standalone inset size="md" class="pr-2" /> Corresponding author</span>
          <span><UChip color="error" standalone inset size="md" class="pr-2" /> Project Leader</span>
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <USwitch
              v-model="leadOnly"
              :label="`Led by ${site.sidecard.name}`"
              title="First or co-first author, corresponding author, or project leader"
            />
            <USwitch
              v-model="publishedOnly"
              label="Published only"
              title="Conference and journal papers only"
            />
          </div>
    </div>

    <div class="sec-pub-papers flex flex-col gap-3 text-justify">
      <h2>
          <span>{{ YearOrTag === 'year' ? selectItem : selectedTagLabel }}</span>
          <span class=" text-zinc-400 font-normal"> ({{ homepages?.length }} papers)</span>
      </h2>
    </div>

    <div
      v-for="(post, index) in homepages"
      :key="post.stem"
      :style="{ animationDelay: (Math.min(index, 6) * 60) + 'ms' }"
      class="sec-pub-papers-item flex"
    >
      <!-- <div class="paper-tags min-w-16 max-w-16 mr-2 flex flex-col gap-2 p-1">
          <UBadge
              v-if="post.meta.award.toUpperCase() !== 'POSTER'"
              color="error"
              variant="subtle"
              size="sm"
              class="w-full justify-center overflow-hidden rounded-full text-red-700"
          >
              {{ post.meta.award.toUpperCase() }}
          </UBadge>
          <UBadge
              color="info"
              variant="subtle"
              size="sm"
              class="w-full justify-center overflow-hidden rounded-full text-blue-700"
          >
              {{ post.meta.short_name }}
          </UBadge>
      </div>
      <div class="paper-info text-lg">
          <div class="pub-authors inline">
              <template v-for="(author, index) in post.meta.authors" :key="index">
                  <span
                      :class="{
                          'font-bold' : author.replace(/[*#+]$/, '') === site.sidecard.name
                      }"
                  >
                    <UChip v-if="author.endsWith('*')" color="success" inset size="2xs">
                        {{ author.replace(/[*#+]$/, '') }}
                    </UChip>
                    <UChip v-else-if="author.endsWith('#')" color="info" inset size="2xs">
                        {{ author.replace(/[*#+]$/, '') }}
                    </UChip>
                    <UChip v-else-if="author.endsWith('+')" color="error" inset size="2xs">
                        {{ author.replace(/[*#+]$/, '') }}
                    </UChip>
                    <UChip v-else :show=false>
                        {{ author.replace(/[*#+]$/, '') }}
                    </UChip>
                  </span>
                  <span v-if="index !== post.meta.authors.length - 1">,&nbsp;</span>
                  <span v-else>.&nbsp;</span>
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
              <span v-if="post.meta.ggid">
                  <UButton
                      as="a"
                      to=""
                      color="error"
                      size="sm"
                      variant="soft"
                      class="rounded-md ml-1 text-black text-xs hover:font-semibold py-1 px-2"
                  >
                  Citation: 2
                  </UButton>
              </span>
          </div>
      </div> -->
      <MiddleMainPubItem :post :gid="post.meta?.ggid || undefined" />
    </div>
  </div>




  <!-- <ClientOnly>
    <BlurReveal
      :delay="0.2"
      :duration="0.75"
      class="p-8"
    >
      <span class="text-3xl font-bold tracking-tighter xl:text-6xl/none sm:text-5xl">Hey there 👋</span>
      <span class="text-pretty text-xl tracking-tighter xl:text-4xl/none sm:text-3xl">
        How is it going?
      </span>
    </BlurReveal>
  </ClientOnly> -->


</template>

<style>
@import "../assets/css/main.css";

.active-tag.active {
    @apply text-[#d94430] border-[#d94430] font-semibold
}
.active-tag{
    @apply hover:text-[#1661AB] hover:font-semibold hover:bg-[#F9F1DB] hover:border-[#1661AB]
}

.sec-pub-papers-item {
    padding: 0.75rem;
    border-bottom: 1px solid #f1f5f9;
    border-radius: 0.75rem;
    animation: publication-enter 480ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
    transition:
        transform 250ms ease,
        background-color 250ms ease,
        box-shadow 250ms ease;
}

.sec-pub-papers-item:hover {
    transform: translateY(-2px);
    background-color: rgb(240 249 255 / 65%);
    box-shadow: 0 6px 16px rgb(15 23 42 / 6%);
}

@keyframes publication-enter {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
    .sec-pub-papers-item,
    .sec-pub-papers-item:hover {
        animation: none;
        transition: none;
        transform: none;
    }
}

</style>
