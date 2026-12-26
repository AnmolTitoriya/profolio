import { useSyncExternalStore } from 'react'
import { MoonIcon, SunIcon } from './Icons'

// index.html sets data-theme before the first paint (saved choice, else the device setting), so there is no flash.
const currentTheme = () => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

function onThemeChange(notify) {
  window.addEventListener('themechange', notify)
  return () => window.removeEventListener('themechange', notify)
}

export default function ThemeToggle({ className }) {
  // Two toggles exist (hero and the now-playing bar); both follow the same event. The prerendered HTML assumes dark.
  const theme = useSyncExternalStore(onThemeChange, currentTheme, () => 'dark')

  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // private mode: the choice lasts for this visit only
    }
    window.dispatchEvent(new Event('themechange'))
  }

  const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
  return (
    <button type="button" className={className} onClick={toggle} aria-label={label} title={label}>
      {theme === 'light' ? <MoonIcon /> : <SunIcon />}
    </button>
  )
}
