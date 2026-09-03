<script setup lang="ts">
const { site } = useAppConfig()
const { data: teams } = await useAsyncData(() => queryCollection('teams').select('meta').all())

interface Student {
  meta: {
    name: string
    type: string
    date: string
    avatar: string
    homepage?: string
    publication?: string
    publication1?: string
    intern?: string
    degree?: string
    award?: string
    grade?: string
    time?: string
    destinations?: string
    work?: string
  }
}

const datas = ref<Student[]>(teams.value)

const processedData = computed(() => {
    // 1. 将 type 转换为大写并分组
    const groupedData = datas.value.reduce((acc, student) => {
        const upperType = student.meta.type.toUpperCase()
        if (!acc[upperType]) {
        acc[upperType] = []
        }
        acc[upperType].push(student.meta)
        return acc
    }, {} as Record<string, Student[]>)

  // 2 & 3. 排序并添加 grade 字段
    const processedGroups = Object.entries(groupedData).reduce((acc, [type, students]) => {
        const processedStudent: Student[] = students
        .map(student => {
            const [year, month] = student.date.split('-')
            const semester = month === '09' ? 'Fall' : 'Spring'
            return {
            ...student,
            type: type, // 使用大写的 type
            grade: `${year} ${semester}`
            }
        })
        .sort((a, b) => {
            const [yearA, monthA] = a.date.split('-').map(Number)
            const [yearB, monthB] = b.date.split('-').map(Number)
            if (yearA !== yearB) {
                return yearA - yearB
            }
            return monthA - monthB
        })
        acc[type] = processedStudent
        return acc
    }, {} as Record<string, Student[]>)

    return processedGroups
})

</script>

<template>
  <div class="index-content global-style team-page m-3 flex flex-col gap-3">
      <div v-if="processedData.FACULTY" class="team-faculty flex flex-col">
        <div class="w-full">
          <h1>
            🧑‍🎓 Faculty
          </h1>
        </div>
        <div class="mx-auto mt-3 grid max-w-2xl grid-cols-2 gap-8 text-center sm:grid-cols-3 md:grid-cols-4 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          <div v-for="person in processedData.FACULTY" :key="person.name" class="flex flex-col gap-1 items-center group">
            <NuxtImg class="h-28 w-28 border border-solid border-stone-200 rounded-full object-scale-down" :src="site.settings.image_root+person.avatar" alt="avatar" />
            <a :href="person.homepage" class="no-underline mt-3 text-lg font-semibold leading-7 tracking-tight text-gray-900 mb-0 group-hover:bg-[#F9F1DB] group-hover:rounded-xl group-hover:px-2 group-hover:py-1 group-hover:text-xl duration-150 ease-in-out block">{{ person.name }}</a>
            <p v-if="person.award" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.award }}</p>
            <p v-if="person.publication" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication }}</p>
            <p v-if="person.work" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.work }}</p>
          </div>
        </div>
      </div>
      <div v-if="processedData.PHD" class="team-phd flex flex-col">
        <div class="w-full">
          <h1>
            🧑‍🎓 PhD Students
          </h1>
        </div>
        <div class="mx-auto mt-3 grid max-w-2xl grid-cols-2 gap-8 text-center sm:grid-cols-3 md:grid-cols-4 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          <div v-for="person in processedData.PHD" :key="person.name" class="flex flex-col gap-1 items-center group">
            <NuxtImg class="h-28 w-28 border border-solid border-stone-200 rounded-full object-scale-down" :src="site.settings.image_root+person.avatar" alt="avatar" />
            <a :href="person.homepage" class="no-underline mt-3 text-lg font-semibold leading-7 tracking-tight text-gray-900 mb-0 group-hover:bg-[#F9F1DB] group-hover:rounded-xl group-hover:px-2 group-hover:py-1 group-hover:text-xl duration-150 ease-in-out block">{{ person.name }}</a>
            <p v-if="person.time" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.time }}</p>
            <p v-if="person.publication" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication }}</p>
            <p v-if="person.publication1" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication1 }}</p>
            <p v-if="person.award" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.award }}</p>
            <p v-if="person.intern" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.intern }}</p>
            <p v-if="person.work" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.work }}</p>
          </div>
        </div>
      </div>
      <div v-if="processedData.MASTER" class="team-master flex flex-col">
        <div class="w-full">
          <h1>
            🧑‍🎓 Master Students
          </h1>
        </div>
        <div class="mx-auto mt-3 grid max-w-2xl grid-cols-2 gap-8 text-center sm:grid-cols-3 md:grid-cols-4 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          <div v-for="person in processedData.MASTER" :key="person.name" class="flex flex-col gap-1 items-center group">
            <NuxtImg class="h-28 w-28 border border-solid border-stone-200 rounded-full object-scale-down" :src="site.settings.image_root+person.avatar" alt="avatar" />
            <a :href="person.homepage" class="no-underline mt-3 text-lg font-semibold leading-7 tracking-tight text-gray-900 mb-0 group-hover:bg-[#F9F1DB] group-hover:rounded-xl group-hover:px-2 group-hover:py-1 group-hover:text-xl duration-150 ease-in-out block">{{ person.name }}</a>
            <p v-if="person.time" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.time }}</p>
            <p v-if="person.publication" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication }}</p>
            <p v-if="person.publication1" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication1 }}</p>
            <p v-if="person.award" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.award }}</p>
            <p v-if="person.degree" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.degree }}</p>
            <p v-if="person.intern" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.intern }}</p>
            <p v-if="person.work" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.work }}</p>
          </div>
        </div>
      </div>
      <div v-if="processedData.UNDERGRADUATE" class="team-undergraduate flex flex-col">
        <div class="w-full">
          <h1>
            🧑‍🎓 Undergraduate
          </h1>
        </div>
        <div class="mx-auto mt-3 grid max-w-2xl grid-cols-2 gap-8 text-center sm:grid-cols-3 md:grid-cols-4 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          <div v-for="person in processedData.UNDERGRADUATE" :key="person.name" class="flex flex-col gap-1 items-center group">
            <NuxtImg class="h-28 w-28 border border-solid border-stone-200 rounded-full object-scale-down" :src="site.settings.image_root+person.avatar" alt="avatar" />
            <a :href="person.homepage" class="no-underline mt-3 text-lg font-semibold leading-7 tracking-tight text-gray-900 mb-0 group-hover:bg-[#F9F1DB] group-hover:rounded-xl group-hover:px-2 group-hover:py-1 group-hover:text-xl duration-150 ease-in-out block">{{ person.name }}</a>
            <p v-if="person.time" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.time }}</p>
            <p v-if="person.publication" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication }}</p>
            <p v-if="person.publication1" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication1 }}</p>
            <p v-if="person.award" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.award }}</p>
            <p v-if="person.degree" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.degree }}</p>
            <p v-if="person.intern" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.intern }}</p>
            <p v-if="person.work" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.work }}</p>
          </div>
        </div>
      </div>
      <div v-if="processedData.INTERN" class="team-intern flex flex-col">
        <div class="w-full">
          <h1>
            🧑‍🎓 Intern
          </h1>
        </div>
        <div class="mx-auto mt-3 grid max-w-2xl grid-cols-2 gap-8 text-center sm:grid-cols-3 md:grid-cols-4 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          <div v-for="person in processedData.INTERN" :key="person.name" class="flex flex-col gap-1 items-center group">
            <NuxtImg class="h-28 w-28 border border-solid border-stone-200 rounded-full object-scale-down" :src="site.settings.image_root+person.avatar" alt="avatar" />
            <a :href="person.homepage" class="no-underline mt-3 text-lg font-semibold leading-7 tracking-tight text-gray-900 mb-0 group-hover:bg-[#F9F1DB] group-hover:rounded-xl group-hover:px-2 group-hover:py-1 group-hover:text-xl duration-150 ease-in-out block">{{ person.name }}</a>
            <p v-if="person.publication" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication }}</p>
            <p v-if="person.publication1" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication1 }}</p>
            <p v-if="person.award" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.award }}</p>
            <p v-if="person.degree" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.degree }}</p>
            <p v-if="person.intern" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.intern }}</p>
            <p v-if="person.work" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.work }}</p>
          </div>
        </div>
      </div>
      <div v-if="processedData.COAUTHOR" class="team-coauthor flex flex-col">
        <div class="w-full">
          <h1>
            🧑‍🎓 Collaborators
          </h1>
        </div>
        <div class="mx-auto mt-3 grid max-w-2xl grid-cols-2 gap-8 text-center sm:grid-cols-3 md:grid-cols-4 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          <div v-for="person in processedData.COAUTHOR" :key="person.name" class="flex flex-col grow-0 gap-1 items-center group">
            <NuxtImg class="h-28 w-28 border border-solid border-stone-200 rounded-full object-scale-down" :src="site.settings.image_root+person.avatar" alt="avatar" />
            <a :href="person.homepage" class="no-underline mt-3 text-lg font-semibold leading-7 tracking-tight text-gray-900 mb-0 group-hover:bg-[#F9F1DB] group-hover:rounded-xl group-hover:px-2 group-hover:py-1 group-hover:text-xl duration-150 ease-in-out block">{{ person.name }}</a>
            <p v-if="person.publication" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication }}</p>
            <p v-if="person.publication1" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication1 }}</p>
            <p v-if="person.award" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.award }}</p>
            <p v-if="person.degree" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.degree }}</p>
            <p v-if="person.work" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.work }}</p>
          </div>
        </div>
      </div>
      <div v-if="processedData.ALUMNI" class="team-alumni flex flex-col">
        <div class="w-full">
          <h1>
            🧑‍🎓 Alumni
          </h1>
        </div>
        <div class="mx-auto mt-3 grid max-w-2xl grid-cols-2 gap-8 text-center sm:grid-cols-3 md:grid-cols-4 lg:mx-0 lg:max-w-none lg:grid-cols-5">
          <div v-for="person in processedData.ALUMNI" :key="person.name" class="flex flex-col grow-0 gap-1 items-center group">
            <NuxtImg class="h-28 w-28 border border-solid border-stone-200 rounded-full object-scale-down" :src="site.settings.image_root+person.avatar" alt="avatar" />
            <a :href="person.homepage" class="no-underline mt-3 text-lg font-semibold leading-7 tracking-tight text-gray-900 mb-0 group-hover:bg-[#F9F1DB] group-hover:rounded-xl group-hover:px-2 group-hover:py-1 group-hover:text-xl duration-150 ease-in-out block">{{ person.name }}</a>
            <p v-if="person.time" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.time }}</p>
            <p v-if="person.publication" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication }}</p>
            <p v-if="person.publication1" class="text-sm text-gray-600 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.publication1 }}</p>
            <p v-if="person.award" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.award }}</p>
            <p v-if="person.degree" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.degree }}</p>
            <p v-if="person.destinations" class="text-sm text-gray-400 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.destinations }}</p>
            <p v-if="person.work" class="text-sm text-gray-500 my-0" style="font-size: 15px !important; margin-top: -3px; margin-bottom: -3px;">{{ person.work }}</p>
          </div>
        </div>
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

</style>
