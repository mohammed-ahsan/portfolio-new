import { ComputerDesktopIcon, MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import { useSyncExternalStore } from 'react'

type Theme = 'system' | 'light' | 'dark'

const themes: Theme[] = ['system', 'light', 'dark']

function getThemeSnapshot(): Theme {
  const theme = document.documentElement.dataset.theme
  return theme === 'light' || theme === 'dark' ? theme : 'system'
}

function getServerThemeSnapshot(): Theme {
  return 'system'
}

function subscribeToTheme(listener: () => void) {
  window.addEventListener('portfolio-theme-change', listener)
  return () => window.removeEventListener('portfolio-theme-change', listener)
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot)

  const cycleTheme = () => {
    const nextTheme = themes[(themes.indexOf(theme) + 1) % themes.length]

    if (nextTheme === 'system') {
      delete document.documentElement.dataset.theme
      try {
        window.localStorage.removeItem('portfolio-theme')
      } catch (error) {
        console.error('Unable to clear the saved color theme.', error)
      }
      window.dispatchEvent(new Event('portfolio-theme-change'))
      return
    }

    document.documentElement.dataset.theme = nextTheme
    try {
      window.localStorage.setItem('portfolio-theme', nextTheme)
    } catch (error) {
      console.error('Unable to save the selected color theme.', error)
    }
    window.dispatchEvent(new Event('portfolio-theme-change'))
  }

  const Icon = theme === 'system'
    ? ComputerDesktopIcon
    : theme === 'dark'
      ? MoonIcon
      : SunIcon

  return (
    <button
      type="button"
      onClick={cycleTheme}
      className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
      aria-label={`Color theme: ${theme}. Activate to change theme.`}
      title={`Color theme: ${theme}`}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  )
}
