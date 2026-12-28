import { ref, watch } from 'vue'

const THEME_KEY = 'metricpulse_theme_v1'

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // Игнорируем недоступность localStorage
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const theme = ref(getInitialTheme())

const applyTheme = (value) => {
  const root = document.documentElement
  root.classList.toggle('dark', value === 'dark')
  try {
    localStorage.setItem(THEME_KEY, value)
  } catch {
    // Игнорируем недоступность localStorage
  }
}

applyTheme(theme.value)
watch(theme, applyTheme)

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, toggleTheme }
}