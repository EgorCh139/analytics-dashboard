<script setup>
import { Menu, Search, Download } from 'lucide-vue-next'

defineProps({
  title: { type: String, required: true },
  period: { type: String, required: true },
  periodOptions: { type: Array, required: true },
  searchQuery: { type: String, required: true },
})

defineEmits(['update:period', 'update:searchQuery', 'export-csv', 'open-mobile'])
</script>

<template>
  <header class="sticky top-0 z-30 bg-white/90 dark:bg-[#1B1136]/90 backdrop-blur border-b border-[#E9E4F5] dark:border-white/10">
    <div class="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
      <div class="flex items-center gap-3 min-w-0">
        <button
          type="button"
          @click="$emit('open-mobile')"
          class="lg:hidden p-2 rounded-lg text-[#1B1136] dark:text-white hover:bg-[#F6F4FB] dark:hover:bg-white/10 cursor-pointer"
        >
          <Menu class="w-5 h-5" />
        </button>
        <h1 class="text-lg sm:text-xl font-bold text-[#1B1136] dark:text-white truncate">
          {{ title }}
        </h1>
      </div>

      <div class="flex items-center gap-2.5 sm:gap-3">
        <div class="relative hidden md:block w-60">
          <Search class="w-4 h-4 text-[#6B6285] dark:text-white/50 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            :value="searchQuery"
            @input="$emit('update:searchQuery', $event.target.value)"
            type="text"
            placeholder="Поиск по клиенту или ID..."
            class="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-[#F6F4FB] dark:bg-[#261947] text-[#1B1136] dark:text-white border border-[#E9E4F5] dark:border-white/10 focus:outline-none focus:border-[#C93B9B]"
          />
        </div>

        <div class="flex items-center p-1 rounded-full bg-[#F6F4FB] dark:bg-[#261947] border border-[#E9E4F5] dark:border-white/10">
          <button
            v-for="opt in periodOptions"
            :key="opt.id"
            type="button"
            @click="$emit('update:period', opt.id)"
            :class="[
              'px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer',
              period === opt.id
                ? 'bg-[#1B1136] text-white dark:bg-[#C93B9B]'
                : 'text-[#5A5273] dark:text-white/70 hover:text-[#1B1136] dark:hover:text-white',
            ]"
          >
            {{ opt.label }}
          </button>
        </div>

        <button
          type="button"
          @click="$emit('export-csv')"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C93B9B] hover:bg-[#B02E86] text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          <Download class="w-3.5 h-3.5" />
          <span class="hidden sm:inline">CSV</span>
        </button>
      </div>
    </div>
  </header>
</template>