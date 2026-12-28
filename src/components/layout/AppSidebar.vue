<script setup>
import { LayoutDashboard, Users, Share2, Settings, Sun, Moon, X } from 'lucide-vue-next'
import { useTheme } from '../../composables/useTheme'

defineProps({
  activeNav: { type: String, required: true },
  mobileOpen: { type: Boolean, default: false },
})

defineEmits(['update:activeNav', 'close-mobile'])

const { theme, toggleTheme } = useTheme()

const navItems = [
  { id: 'overview', label: 'Обзор', icon: LayoutDashboard },
  { id: 'leads', label: 'Заявки', icon: Users },
  { id: 'channels', label: 'Каналы', icon: Share2 },
  { id: 'settings', label: 'Настройки', icon: Settings },
]
</script>

<template>
  <div
    v-if="mobileOpen"
    @click="$emit('close-mobile')"
    class="fixed inset-0 z-40 bg-black/50 lg:hidden"
  />

  <aside
    :class="[
      'fixed lg:static inset-y-0 left-0 z-50 w-64 shrink-0 flex flex-col justify-between',
      'bg-white dark:bg-[#1B1136] border-r border-[#E9E4F5] dark:border-white/10 transition-transform duration-200',
      mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
    ]"
  >
    <div class="p-5 space-y-6">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-[#C93B9B] text-white font-bold flex items-center justify-center">
            M
          </div>
          <div>
            <p class="text-sm font-bold text-[#1B1136] dark:text-white leading-none">MetricPulse</p>
            <p class="text-[11px] text-[#6B6285] dark:text-white/60 mt-1">Analytics SaaS</p>
          </div>
        </div>

        <button
          type="button"
          @click="$emit('close-mobile')"
          class="lg:hidden p-1.5 rounded-lg text-[#6B6285] dark:text-white/70 hover:bg-[#F6F4FB] dark:hover:bg-white/10 cursor-pointer"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <nav class="space-y-1">
        <button
          v-for="item in navItems"
          :key="item.id"
          type="button"
          @click="$emit('update:activeNav', item.id); $emit('close-mobile')"
          :class="[
            'w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer',
            activeNav === item.id
              ? 'bg-[#C93B9B]/12 text-[#C93B9B] dark:bg-[#C93B9B]/20 dark:text-[#F472B6]'
              : 'text-[#5A5273] dark:text-white/70 hover:bg-[#F6F4FB] dark:hover:bg-white/5',
          ]"
        >
          <component :is="item.icon" class="w-4 h-4" />
          <span>{{ item.label }}</span>
        </button>
      </nav>
    </div>

    <div class="p-4 border-t border-[#E9E4F5] dark:border-white/10 space-y-3">
      <button
        type="button"
        @click="toggleTheme"
        class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium bg-[#F6F4FB] dark:bg-[#261947] text-[#1B1136] dark:text-white border border-[#E9E4F5] dark:border-white/10 cursor-pointer"
      >
        <span class="flex items-center gap-2">
          <Moon v-if="theme === 'dark'" class="w-4 h-4 text-[#F472B6]" />
          <Sun v-else class="w-4 h-4 text-[#C93B9B]" />
          <span>{{ theme === 'dark' ? 'Тёмная тема' : 'Светлая тема' }}</span>
        </span>
        <span class="text-[11px] opacity-70">Переключить</span>
      </button>

      <div class="flex items-center gap-3 px-2">
        <div class="w-9 h-9 rounded-full bg-[#7C3AED] text-white text-xs font-semibold flex items-center justify-center">
          ЕЧ
        </div>
        <div class="min-w-0">
          <p class="text-xs font-semibold text-[#1B1136] dark:text-white truncate">Егор</p>
          <p class="text-[11px] text-[#6B6285] dark:text-white/60 truncate">Pro Workspace</p>
        </div>
      </div>
    </div>
  </aside>
</template>