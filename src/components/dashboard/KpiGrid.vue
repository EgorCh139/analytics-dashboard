<script setup>
import { TrendingUp, TrendingDown } from 'lucide-vue-next'

defineProps({
  kpis: { type: Array, required: true },
})
</script>

<template>
  <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
    <article
      v-for="kpi in kpis"
      :key="kpi.id"
      class="p-5 rounded-2xl bg-white dark:bg-[#261947] border border-[#E9E4F5] dark:border-white/10 space-y-3"
    >
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-medium text-[#6B6285] dark:text-white/65">
          {{ kpi.label }}
        </span>
        <span
          :class="[
            'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold',
            kpi.positive
              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
              : 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
          ]"
        >
          <TrendingUp v-if="kpi.positive" class="w-3 h-3" />
          <TrendingDown v-else class="w-3 h-3" />
          {{ kpi.delta }}
        </span>
      </div>

      <p class="text-2xl font-bold text-[#1B1136] dark:text-white tracking-tight">
        {{ kpi.value }}
      </p>
    </article>
  </section>
</template>