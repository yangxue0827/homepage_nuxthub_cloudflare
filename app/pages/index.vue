<script setup lang="ts">
const { site } = useAppConfig()

// Exact venue keys keep Findings, workshops and congresses separate.
const venues = [
  'TPAMI', 'IJCV', 'JMLR', 'TIP', 'CVPR', 'ICCV', 'ECCV', 'NeurIPS', 
  'ICML', 'ICLR', 'AAAI', 'IJCAI', 'ACL', 'EMNLP', 'KDD', 'ACM MM', 
  'IJCAI', 'GRSM', 'ISPRS', 'TGRS', 'SCIS'
]
const venueKey = (name: string) => name.toUpperCase().replace(/[\s-]/g, '')

function isFirstOrCorresponding(author: string, index: number) {
  const entry = author.trim()
  const name = entry.replace(/[*#+]+$/, '').trim()
  return name === site.sidecard.name && (index === 0 || /[*#][*#+]*$/.test(entry))
}

const { data: stats, status, refresh } = await useAsyncData('home-venue-stats', async () => {
  const papers = await queryCollection('papers')
    .select('stem', 'path', 'year', 'title', 'meta')
    .order('date', 'DESC').all()
  const counts = new Map(venues.map(name => [venueKey(name), {
    name, total: 0, lead: 0, highlights: 0,
  }]))

  for (const { meta } of papers) {
    if (meta?.type !== 'Conference' && meta?.type !== 'Journal') continue
    const row = counts.get(venueKey(String(meta.short_name ?? '')))
    if (!row) continue
    row.total++
    if (Array.isArray(meta.authors) && meta.authors.some(isFirstOrCorresponding)) row.lead++
    // The publication list uses Poster as the default, including for journals.
    const award = String(meta.award ?? '').trim()
    if (award && !/^(poster|none|n\/a|-)$/i.test(award)) row.highlights++
  }
  const columns = [...counts.values()].filter(row => row.total > 0)
  const summary = { name: 'Total', total: 0, lead: 0, highlights: 0 }
  for (const column of columns) {
    summary.total += column.total
    summary.lead += column.lead
    summary.highlights += column.highlights
  }
  if (columns.length) columns.push(summary)
  return columns
})

onMounted(() => {
  if (status.value === 'error') void refresh()
})
</script>

<template>
  <div class="index-content global-style m-3 flex flex-col gap-8">
    <MiddleMainIntroCard />

    <MiddleMainNewsCard />

    <MiddleMainPubsCard />

    <section v-if="stats?.length || status !== 'success'" class="min-w-0 mb-4" aria-labelledby="venue-title">
      <h2 id="venue-title" class="flex items-center gap-3 leading-tight text-zinc-800">
        <UIcon name="i-lucide-chart-column" class="shrink-0 text-blue-700" aria-hidden="true" />
        Selected Venues
        <span class="h-px grow bg-linear-to-r from-slate-200 to-transparent" />
      </h2>
      <div v-if="status === 'error'" role="alert" class="text-sm text-zinc-600">
        Publication statistics unavailable.
        <button type="button" class="text-blue-700 underline" @click="refresh()">Retry</button>
      </div>
      <div v-else-if="!stats?.length" role="status">Loading statistics...</div>
      <div v-else class="overflow-x-auto rounded-lg border border-zinc-200" tabindex="0" role="region" aria-labelledby="venue-title">
        <table class="venue-stats" aria-labelledby="venue-title" aria-describedby="venue-note">
          <thead>
            <tr>
              <th scope="col">Venue</th>
              <th v-for="v in stats" :key="v.name" scope="col">{{ v.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Papers</th>
              <td v-for="v in stats" :key="v.name">
                {{ v.total }} <span class="text-blue-700">({{ v.lead }})</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Highlights</th>
              <td v-for="v in stats" :key="v.name" :class="v.highlights ? 'text-rose-700' : 'text-zinc-400'">
                {{ v.highlights }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="stats?.length" id="venue-note" class="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-zinc-600">
        <span>Total <span class="text-blue-700">(first or corresponding author)</span></span>
        <span><span class="text-rose-700">Highlights:</span> Best Paper, Oral, Spotlight, ESI Highly Cited and other distinctions</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.venue-stats {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  white-space: nowrap;
  text-align: center;
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  color: #27272a;
}
.venue-stats :is(th, td) {
  padding: 0.65rem 0.5rem;
  font-weight: 500;
}
.venue-stats th {
  font-weight: 600;
  background: #f8fafc;
}
.venue-stats th:first-child {
  position: sticky;
  left: 0;
  text-align: left;
  padding-inline: 0.8rem;
  border-right: 1px solid #e4e4e7;
}
.venue-stats tbody :is(th, td) {
  border-top: 1px solid #e4e4e7;
}
.venue-stats :is(th, td):last-child {
  position: sticky;
  right: 0;
  border-left: 1px solid #dbeafe;
  background: #eff6ff;
  font-weight: 700;
}
</style>
