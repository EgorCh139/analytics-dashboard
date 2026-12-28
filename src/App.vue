<script setup>
import { ref, computed } from 'vue'
import { periodOptions } from './data/analyticsData'
import { useDashboardState } from './composables/useDashboardState'
import AppSidebar from './components/layout/AppSidebar.vue'
import TopBar from './components/layout/TopBar.vue'
import KpiGrid from './components/dashboard/KpiGrid.vue'
import ChartsGrid from './components/dashboard/ChartsGrid.vue'
import TransactionsTable from './components/transactions/TransactionsTable.vue'
import TransactionDrawer from './components/transactions/TransactionDrawer.vue'

const mobileMenuOpen = ref(false)

const {
  activeNav,
  period,
  searchQuery,
  statusFilter,
  sortBy,
  sortDir,
  selectedTransaction,
  currentAnalytics,
  filteredTransactions,
  toggleSort,
  exportCsv,
} = useDashboardState()

const pageTitle = computed(() => {
  const map = {
    overview: 'Обзор аналитики',
    leads: 'Заявки и сделки',
    channels: 'Каналы трафика',
    settings: 'Настройки рабочего пространства',
  }
  return map[activeNav.value] || 'MetricPulse'
})
</script>

<template>
  <div class="min-h-screen flex bg-[#F6F4FB] dark:bg-[#1B1136] text-[#1B1136] dark:text-white">
    <AppSidebar
      v-model:active-nav="activeNav"
      :mobile-open="mobileMenuOpen"
      @close-mobile="mobileMenuOpen = false"
    />

    <div class="flex-1 min-w-0 flex flex-col">
      <TopBar
        :title="pageTitle"
        :period="period"
        :period-options="periodOptions"
        :search-query="searchQuery"
        @update:period="period = $event"
        @update:search-query="searchQuery = $event"
        @export-csv="exportCsv"
        @open-mobile="mobileMenuOpen = true"
      />

      <main class="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1440px] w-full mx-auto">
        <template v-if="activeNav === 'overview'">
          <KpiGrid :kpis="currentAnalytics.kpis" />
          <ChartsGrid :analytics="currentAnalytics" />
          <TransactionsTable
            :transactions="filteredTransactions"
            :search-query="searchQuery"
            :status-filter="statusFilter"
            :sort-by="sortBy"
            :sort-dir="sortDir"
            @update:search-query="searchQuery = $event"
            @update:status-filter="statusFilter = $event"
            @sort="toggleSort"
            @select="selectedTransaction = $event"
          />
        </template>

        <template v-else-if="activeNav === 'leads'">
          <TransactionsTable
            :transactions="filteredTransactions"
            :search-query="searchQuery"
            :status-filter="statusFilter"
            :sort-by="sortBy"
            :sort-dir="sortDir"
            @update:search-query="searchQuery = $event"
            @update:status-filter="statusFilter = $event"
            @sort="toggleSort"
            @select="selectedTransaction = $event"
          />
        </template>

        <template v-else-if="activeNav === 'channels'">
          <ChartsGrid :analytics="currentAnalytics" />
        </template>

        <template v-else>
          <section class="p-6 rounded-2xl bg-white dark:bg-[#261947] border border-[#E9E4F5] dark:border-white/10 space-y-2 max-w-2xl">
            <h2 class="text-lg font-bold">Рабочее пространство MetricPulse</h2>
            <p class="text-sm text-[#6B6285] dark:text-white/70">
              Тема сохраняется в localStorage, выгрузка CSV формируется с учётом активных фильтров и периода.
            </p>
          </section>
        </template>
      </main>
    </div>

    <TransactionDrawer
      :transaction="selectedTransaction"
      @close="selectedTransaction = null"
    />
  </div>
</template>
