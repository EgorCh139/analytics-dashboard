<script setup>
import { ArrowUpDown, Search } from 'lucide-vue-next'
import { statusMeta } from '../../data/analyticsData'

defineProps({
  transactions: { type: Array, required: true },
  searchQuery: { type: String, required: true },
  statusFilter: { type: String, required: true },
  sortBy: { type: String, required: true },
  sortDir: { type: String, required: true },
})

defineEmits(['update:searchQuery', 'update:statusFilter', 'sort', 'select'])

const filters = [
  { id: 'all', label: 'Все' },
  { id: 'paid', label: 'Оплачено' },
  { id: 'pending', label: 'В работе' },
  { id: 'rejected', label: 'Отказ' },
]

const badgeClass = (tone) => {
  if (tone === 'emerald') return 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
  if (tone === 'amber') return 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
  return 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
}

const formatRub = (val) => `${val.toLocaleString('ru-RU')} ₽`
</script>

<template>
  <section class="rounded-2xl bg-white dark:bg-[#261947] border border-[#E9E4F5] dark:border-white/10 overflow-hidden">
    <div class="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E9E4F5] dark:border-white/10">
      <div>
        <h2 class="text-base font-bold text-[#1B1136] dark:text-white">Заявки и оплаты</h2>
        <p class="text-xs text-[#6B6285] dark:text-white/60">Клик по строке откроет карточку сделки</p>
      </div>

      <div class="flex flex-wrap items-center gap-2.5">
        <div class="relative w-full sm:w-56">
          <Search class="w-4 h-4 text-[#6B6285] dark:text-white/50 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            :value="searchQuery"
            @input="$emit('update:searchQuery', $event.target.value)"
            type="text"
            placeholder="Клиент, компания, ID..."
            class="w-full pl-9 pr-3 py-2 text-xs rounded-full bg-[#F6F4FB] dark:bg-[#1B1136] text-[#1B1136] dark:text-white border border-[#E9E4F5] dark:border-white/10 focus:outline-none focus:border-[#C93B9B]"
          />
        </div>

        <div class="flex items-center p-1 rounded-full bg-[#F6F4FB] dark:bg-[#1B1136] border border-[#E9E4F5] dark:border-white/10">
          <button
            v-for="f in filters"
            :key="f.id"
            type="button"
            @click="$emit('update:statusFilter', f.id)"
            :class="[
              'px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer',
              statusFilter === f.id
                ? 'bg-[#C93B9B] text-white'
                : 'text-[#6B6285] dark:text-white/70 hover:text-[#1B1136] dark:hover:text-white',
            ]"
          >
            {{ f.label }}
          </button>
        </div>
      </div>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-[#E9E4F5] dark:border-white/10 text-[11px] uppercase tracking-wider text-[#6B6285] dark:text-white/60">
            <th class="py-3.5 px-5">ID</th>
            <th class="py-3.5 px-5">Клиент</th>
            <th class="py-3.5 px-5">Канал</th>
            <th class="py-3.5 px-5">Статус</th>
            <th class="py-3.5 px-5">
              <button
                type="button"
                @click="$emit('sort', 'amount')"
                class="inline-flex items-center gap-1 hover:text-[#C93B9B] cursor-pointer"
              >
                <span>Сумма</span>
                <ArrowUpDown class="w-3.5 h-3.5" />
              </button>
            </th>
            <th class="py-3.5 px-5">
              <button
                type="button"
                @click="$emit('sort', 'date')"
                class="inline-flex items-center gap-1 hover:text-[#C93B9B] cursor-pointer"
              >
                <span>Дата</span>
                <ArrowUpDown class="w-3.5 h-3.5" />
              </button>
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-[#E9E4F5] dark:divide-white/10 text-sm">
          <tr
            v-for="item in transactions"
            :key="item.id"
            @click="$emit('select', item)"
            class="hover:bg-[#F6F4FB] dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <td class="py-3.5 px-5 font-mono text-xs text-[#6B6285] dark:text-white/70">{{ item.id }}</td>
            <td class="py-3.5 px-5">
              <p class="font-medium text-[#1B1136] dark:text-white">{{ item.client }}</p>
              <p class="text-xs text-[#6B6285] dark:text-white/60">{{ item.company }}</p>
            </td>
            <td class="py-3.5 px-5 text-xs text-[#1B1136] dark:text-white/85">{{ item.channel }}</td>
            <td class="py-3.5 px-5">
              <span
                :class="[
                  'inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium',
                  badgeClass(statusMeta[item.status]?.tone),
                ]"
              >
                {{ statusMeta[item.status]?.label }}
              </span>
            </td>
            <td class="py-3.5 px-5 font-semibold text-[#1B1136] dark:text-white whitespace-nowrap">
              {{ formatRub(item.amount) }}
            </td>
            <td class="py-3.5 px-5 text-xs text-[#6B6285] dark:text-white/70 whitespace-nowrap">
              {{ item.date }}
            </td>
          </tr>

          <tr v-if="transactions.length === 0">
            <td colspan="6" class="py-10 text-center text-sm text-[#6B6285] dark:text-white/60">
              По текущим фильтрам заявок не найдено.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>