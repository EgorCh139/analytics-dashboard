<script setup>
import { X } from 'lucide-vue-next'
import { statusMeta } from '../../data/analyticsData'

defineProps({
  transaction: { type: Object, default: null },
})

defineEmits(['close'])
</script>

<template>
  <Teleport to="body">
    <div v-if="transaction" class="fixed inset-0 z-50 flex justify-end">
      <div @click="$emit('close')" class="fixed inset-0 bg-black/50" />

      <aside class="relative z-10 w-full max-w-md bg-white dark:bg-[#1B1136] border-l border-[#E9E4F5] dark:border-white/10 h-full p-6 flex flex-col justify-between overflow-y-auto">
        <div class="space-y-6">
          <div class="flex items-start justify-between gap-4 pb-4 border-b border-[#E9E4F5] dark:border-white/10">
            <div>
              <p class="text-xs font-mono text-[#6B6285] dark:text-white/60">{{ transaction.id }}</p>
              <h3 class="text-xl font-bold text-[#1B1136] dark:text-white mt-1">{{ transaction.client }}</h3>
              <p class="text-sm text-[#6B6285] dark:text-white/70">{{ transaction.company }}</p>
            </div>
            <button
              type="button"
              @click="$emit('close')"
              class="p-2 rounded-lg text-[#6B6285] dark:text-white/70 hover:bg-[#F6F4FB] dark:hover:bg-white/10 cursor-pointer"
            >
              <X class="w-4 h-4" />
            </button>
          </div>

          <dl class="space-y-3.5 text-sm">
            <div class="flex justify-between gap-4">
              <dt class="text-[#6B6285] dark:text-white/60">Сумма</dt>
              <dd class="font-bold text-[#1B1136] dark:text-white">{{ transaction.amount.toLocaleString('ru-RU') }} ₽</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-[#6B6285] dark:text-white/60">Статус</dt>
              <dd class="font-medium text-[#C93B9B] dark:text-[#F472B6]">{{ statusMeta[transaction.status]?.label }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-[#6B6285] dark:text-white/60">Продукт</dt>
              <dd class="text-right text-[#1B1136] dark:text-white">{{ transaction.product }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-[#6B6285] dark:text-white/60">Канал</dt>
              <dd class="text-[#1B1136] dark:text-white">{{ transaction.channel }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-[#6B6285] dark:text-white/60">Ответственный</dt>
              <dd class="text-[#1B1136] dark:text-white">{{ transaction.manager }}</dd>
            </div>
            <div class="flex justify-between gap-4">
              <dt class="text-[#6B6285] dark:text-white/60">Дата</dt>
              <dd class="text-[#1B1136] dark:text-white">{{ transaction.date }}</dd>
            </div>
          </dl>
        </div>

        <button
          type="button"
          @click="$emit('close')"
          class="w-full py-3 rounded-full bg-[#C93B9B] hover:bg-[#B02E86] text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Закрыть карточку
        </button>
      </aside>
    </div>
  </Teleport>
</template>