<script setup lang="ts">
const { site } = useAppConfig()

const YearOrTag = ref<'year' | 'tag'>('year')
const selectItem = ref('ALL')
const switchState = ref(true)

const tags = useState('paperTags').value
const years = useState('paperYears').value

const selectYear = ref(years.slice(1))
const selectTag = ref(tags.slice(1))


const { data: homepages } = await useAsyncData(
  () => {
    let q = queryCollection('papers');

    // 根据 YearOrTag 的值决定使用的 where 条件
    if (YearOrTag.value === 'year') {
      q = q.where('year', 'in', selectYear.value);
      return q
        .order('date', 'DESC')
        .select('stem', 'year', 'title', 'meta')
        .all();
    } else {
      //q = q.where('tags', 'in', selectTag.value);
      return q
        .order('date', 'DESC')
        .select('stem', 'year', 'title', 'meta')
        .all()
        .then((alllist) => {
          if (!alllist || alllist.length === 0) {
            return alllist;
          } else {
            const filteredContent = alllist.filter(item => item.meta.tags.some(tag => selectTag.value.includes(tag)));
            return filteredContent;
          }
        });
    }
  },
  {
    // 当下列任意一个 ref/computed 改变时，触发重新获取数据
    watch: [YearOrTag, selectYear, selectTag]
  }
);


// watch(selectItem, (newValue) => {
//   if (YearOrTag.value === 'year') {
//     selectYear.value = newValue === 'ALL' ? years.slice(1) : [newValue]
//   } else if (YearOrTag.value === 'tag') {
//     selectTag.value = newValue === 'ALL' ? tags.slice(1) : [newValue]
//   }
// })

watch([YearOrTag, selectItem], ([newMode, newValue]) => {
  if (newMode === 'year') {
    // 如果选择的是 "ALL" 年份，就把 years 中除去第一个 'ALL' 的其余年份都放进 selectYear
    selectYear.value = (newValue === 'ALL')
      ? years.slice(1)  // 把 years 中去掉第0个 'ALL'
      : [newValue]      // 单选某个具体年份
    // 同时可以清空或重置 selectTag.value，以免下次切回时产生干扰
    selectTag.value = tags.slice(1)
  }
  else if (newMode === 'tag') {
    // 如果选择的是 "ALL" 标签，就把 tags 中除去第一个 'ALL' 的其余标签都放进 selectTag
    selectTag.value = (newValue === 'ALL')
      ? tags.slice(1)
      : [newValue]
    // 同理可以重置 selectYear.value
    selectYear.value = years.slice(1)
  }
});

watch(switchState, (newState) => {
  if (newState){
    YearOrTag.value = 'year'
    selectItem.value = 'ALL'
  } else {
    YearOrTag.value = 'tag'
    selectItem.value = 'ALL'
  }
})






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
          @click="selectItem = tag"
          :class="{ active: selectItem===tag }"
          variant="ghost"
          class="active-tag rounded-sm px-3 text-black border-1 border-dashed border-zinc-300"
          >
          {{ tag }}
        </UButton>
      </template>
    </div>
    <div class="sec-pub-content-more flex flex-row justify-start gap-6 mt-2 -mb-6">
          <span><UChip color="success" standalone inset size="md" class="pr-2" /> Equal contribution</span>
          <span><UChip color="info" standalone inset size="md" class="pr-2" /> Corresponding author</span>
          <span><UChip color="error" standalone inset size="md" class="pr-2" /> Project Leader</span>
    </div>

    <div class="sec-pub-papers flex flex-col gap-3 text-justify">
      <h2>
          <span>{{ selectItem }}</span>
          <span class=" text-zinc-400 font-normal"> ({{ homepages?.length }} papers)</span>
      </h2>
    </div>

    <div
      v-for="(post, index) in homepages"
      :key="post.meta.title"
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
