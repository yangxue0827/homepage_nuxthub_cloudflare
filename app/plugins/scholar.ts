const source = 'https://raw.githubusercontent.com/yangxue0827/yangxue0827.github.io/google-scholar-stats/gs_data.json'

interface ScholarData {
    scholar_id: string
    updated: string
    citedby: number
    hindex: number
    i10index: number
    cites_per_year: Record<string, number>
    publications: Record<string, { num_citations?: number }>
}

const validCount = (n: unknown): n is number => typeof n === 'number' && Number.isSafeInteger(n) && n >= 0

export default defineNuxtPlugin((app) => {
    const { site } = useAppConfig()
    const stats = shallowRef<ScholarData | null>(null)
    const failed = ref(false)
    let request: AbortController | undefined

    function count(gid?: string) {
        const n = gid ? stats.value?.publications[gid.trim()]?.num_citations : undefined
        return validCount(n) ? n : null
    }

    async function refresh() {
        if (request || document.hidden) return
        const controller = new AbortController()
        request = controller
        const timeout = window.setTimeout(() => controller.abort(), 10000)
        try {
            const response = await fetch(source, { cache: 'no-store', signal: controller.signal })
            if (!response.ok) throw new Error(`Scholar HTTP ${response.status}`)
            const data: ScholarData = await response.json()
            if (data.scholar_id !== site.settings.scholar_id || !Number.isFinite(Date.parse(data.updated))
                || ![data.citedby, data.hindex, data.i10index].every(validCount)
                || !Object.entries(data.cites_per_year).some(([year, n]) => /^\d{4}$/.test(year) && validCount(n))
                || !Object.entries(data.publications).some(([id, paper]) => id.startsWith(`${data.scholar_id}:`) && validCount(paper?.num_citations))) {
                throw new Error('Invalid Scholar data')
            }
            // Publish one complete response to all views, never an older cached copy.
            if (!stats.value || Date.parse(data.updated) >= Date.parse(stats.value.updated)) stats.value = data
            failed.value = false
        } catch {
            failed.value = true
        } finally {
            window.clearTimeout(timeout)
            request = undefined
        }
    }

    app.hook('app:mounted', () => {
        void refresh()
        const timer = window.setInterval(refresh, 5 * 60 * 1000)
        document.addEventListener('visibilitychange', refresh)
        app.vueApp.onUnmount(() => {
            window.clearInterval(timer)
            document.removeEventListener('visibilitychange', refresh)
            request?.abort()
        })
    })
    return { provide: { scholar: { stats, failed, count } } }
})
