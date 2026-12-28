import { ref, computed } from 'vue'
import { analyticsByPeriod, initialTransactions } from '../data/analyticsData'

export function useDashboardState() {
  const activeNav = ref('overview') // overview | leads | channels | settings
  const period = ref('30d')
  const searchQuery = ref('')
  const statusFilter = ref('all') // all | paid | pending | rejected
  const sortBy = ref('date') // date | amount
  const sortDir = ref('desc') // asc | desc
  const selectedTransaction = ref(null)

  const currentAnalytics = computed(
    () => analyticsByPeriod[period.value] || analyticsByPeriod['30d']
  )

  const filteredTransactions = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    const list = initialTransactions.filter((item) => {
      const matchesStatus = statusFilter.value === 'all' || item.status === statusFilter.value
      const matchesQuery =
        !q ||
        item.client.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.channel.toLowerCase().includes(q)
      return matchesStatus && matchesQuery
    })

    return [...list].sort((a, b) => {
      const factor = sortDir.value === 'asc' ? 1 : -1
      if (sortBy.value === 'amount') return (a.amount - b.amount) * factor
      return a.date.localeCompare(b.date) * factor
    })
  })

  const toggleSort = (field) => {
    if (sortBy.value === field) {
      sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
    } else {
      sortBy.value = field
      sortDir.value = 'desc'
    }
  }

  const exportCsv = () => {
    const headers = ['ID', 'Клиент', 'Компания', 'Канал', 'Продукт', 'Сумма (RUB)', 'Статус', 'Дата']
    const rows = filteredTransactions.value.map((t) => [
      t.id,
      t.client,
      t.company,
      t.channel,
      t.product,
      t.amount,
      t.status,
      t.date,
    ])
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(';'))
      .join('\n')

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `metricpulse-${period.value}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return {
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
  }
}