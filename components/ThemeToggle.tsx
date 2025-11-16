"use client"

import { useTheme } from './ThemeProvider'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === 'dark'
  return (
    <button
      aria-label="Toggle theme"
      className="inline-flex items-center gap-2 rounded-md border border-gray-300 dark:border-gray-700 px-3 py-2"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: isDark ? '#eab308' : '#111827' }} />
      {isDark ? 'Dark' : 'Light'} mode
    </button>
  )
}
