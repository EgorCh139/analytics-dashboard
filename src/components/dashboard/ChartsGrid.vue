<script setup>
import { computed } from 'vue'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line, Doughnut } from 'vue-chartjs'
import { useTheme } from '../../composables/useTheme'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
)

const props = defineProps({
  analytics: { type: Object, required: true },
})

const { theme } = useTheme()

const isDark = computed(() => theme.value === 'dark')

const lineData = computed(() => ({
  labels: props.analytics.labels,
  datasets: [
    {
      label: 'Выручка (тыс. ₽)',
      data: props.analytics.revenueSeries,
      borderColor: '#C93B9B',
      backgroundColor: isDark.value ? 'rgba(201, 59, 155, 0.22)' : 'rgba(201, 59, 155, 0.12)',
      borderWidth: 2.5,
      tension: 0.35,
      fill: true,
      pointRadius: 3,
      pointHoverRadius: 6,
      yAxisID: 'y',
    },
    {
      label: 'Лиды',
      data: props.analytics.leadsSeries,
      borderColor: '#8B5CF6',
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderDash: [5, 5],
      tension: 0.35,
      pointRadius: 2.5,
      yAxisID: 'y1',
    },
  ],
}))

const lineOptions = computed(() => {
  const gridColor = isDark.value ? 'rgba(255,255,255,0.08)' : 'rgba(27,17,54,0.08)'
  const textColor = isDark.value ? 'rgba(255,255,255,0.65)' : '#6B6285'

  return {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        labels: { color: textColor, usePointStyle: true, boxWidth: 8 },
      },
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: textColor } },
      y: {
        type: 'linear',
        position: 'left',
        grid: { color: gridColor },
        ticks: { color: textColor },
      },
      y1: {
        type: 'linear',
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: textColor },
      },
    },
  }
})

const doughnutData = computed(() => ({
  labels: props.analytics.channels.map((c) => c.name),
  datasets: [
    {
      data: props.analytics.channels.map((c) => c.value),
      backgroundColor: props.analytics.channels.map((c) => c.color),
      borderWidth: 0,
      hoverOffset: 6,
    },
  ],
}))

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '72%',
  plugins: {
    legend: { display: false },
  },
}
</script>

<template>
  <section class="grid grid-cols-1 xl:grid-cols-12 gap-4">
    <div class="xl:col-span-8 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#261947] border border-[#E9E4F5] dark:border-white/10">
      <div class="flex items-center justify-between gap-2 mb-4">
        <div>
          <h2 class="text-base font-bold text-[#1B1136] dark:text-white">Динамика выручки и лидов</h2>
          <p class="text-xs text-[#6B6285] dark:text-white/60">Сравнение оплат и обращений за период</p>
        </div>
      </div>
      <div class="h-72">
        <Line :data="lineData" :options="lineOptions" />
      </div>
    </div>

    <div class="xl:col-span-4 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#261947] border border-[#E9E4F5] dark:border-white/10 flex flex-col justify-between">
      <div>
        <h2 class="text-base font-bold text-[#1B1136] dark:text-white">Источники трафика</h2>
        <p class="text-xs text-[#6B6285] dark:text-white/60">Доля каналов в привлечении</p>
      </div>

      <div class="h-48 my-4">
        <Doughnut :data="doughnutData" :options="doughnutOptions" />
      </div>

      <ul class="space-y-2.5">
        <li
          v-for="ch in analytics.channels"
          :key="ch.name"
          class="flex items-center justify-between text-xs"
        >
          <span class="flex items-center gap-2 text-[#1B1136] dark:text-white/90 font-medium">
            <span class="w-2.5 h-2.5 rounded-full" :style="{ backgroundColor: ch.color }" />
            {{ ch.name }}
          </span>
          <span class="font-semibold text-[#6B6285] dark:text-white/75">{{ ch.value }}%</span>
        </li>
      </ul>
    </div>
  </section>
</template>