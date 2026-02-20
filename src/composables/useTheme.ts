import { usePreferredColorScheme } from '@vueuse/core'

export type ThemePreference = 'light' | 'dark' | 'system'

const COOKIE_NAME = 'temperature-monitor-theme'

/**
 * Composable para tema (light/dark/system).
 * Preferência persistida em cookie; classe `dark` aplicada no <html> apenas no client
 * para evitar flash no SSR. System usa prefers-color-scheme (apenas no client).
 */
export function useTheme() {
  const theme = useCookie<ThemePreference>(COOKIE_NAME, {
    default: () => 'system',
    maxAge: 60 * 60 * 24 * 365,
  })

  // No SSR não há matchMedia; evita 500 usando ref default no server
  const preferredColorScheme =
    typeof window !== 'undefined'
      ? usePreferredColorScheme()
      : (ref<'dark' | 'light' | 'no-preference'>('no-preference') as ReturnType<
          typeof usePreferredColorScheme
        >)

  const resolvedTheme = computed<'light' | 'dark'>(() => {
    if (theme.value === 'system') {
      const scheme = preferredColorScheme.value
      if (scheme === 'dark') return 'dark'
      return 'light'
    }
    return theme.value
  })

  function setTheme(value: ThemePreference) {
    theme.value = value
  }

  function applyThemeToDocument() {
    if (import.meta.server) return
    const root = document.documentElement
    if (resolvedTheme.value === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  onMounted(() => {
    applyThemeToDocument()
  })

  watch(resolvedTheme, () => {
    applyThemeToDocument()
  })

  return {
    theme: theme as Ref<ThemePreference>,
    resolvedTheme,
    setTheme,
  }
}
