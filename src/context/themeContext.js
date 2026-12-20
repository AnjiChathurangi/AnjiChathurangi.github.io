import { createContext } from 'react'

export const THEME_STORAGE_KEY = 'portfolio-theme'
export const DEFAULT_THEME = 'light'

/**
 * Safely reads the stored theme from `localStorage`.
 * Any unavailable storage or invalid stored value defaults to `'light'`.
 *
 * @returns {'light' | 'dark'}
 */
export function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'dark' ? 'dark' : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME
  }
}

/**
 * Safely persists the selected theme to `localStorage`.
 *
 * @param {'light' | 'dark'} theme
 */
export function writeStoredTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Ignore storage quota or private-mode restrictions gracefully.
  }
}

/**
 * Applies the active theme class and browser `color-scheme` to `document.documentElement`.
 *
 * @param {'light' | 'dark'} theme
 */
export function applyThemeToDocument(theme) {
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  root.style.colorScheme = theme
}

export const ThemeContext = createContext(null)
