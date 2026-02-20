/**
 * Cor primária do tema (light e dark).
 * Persistida em cookies; aplicada em --color-primary no document.
 */

const COOKIE_LIGHT = 'temperature-monitor-primary-light'
const COOKIE_DARK = 'temperature-monitor-primary-dark'

const DEFAULT_LIGHT = '#00eeff'
const DEFAULT_DARK = '#007d94'

export const PRIMARY_PRESETS = [
  { light: '#00eeff', dark: '#007d94', label: 'Ciano' },
  { light: '#70e000', dark: '#38b000', label: 'Verde' },
  { light: '#ffdd00', dark: '#ffc300', label: 'Amarelo' },
  { light: '#da1e37', dark: '#c71f37', label: 'Vermelho' },
  { light: '#8338ec', dark: '#9d4edd', label: 'Roxo' },
] as const

export function usePrimaryColor() {
  const primaryLight = useCookie(COOKIE_LIGHT, {
    default: () => DEFAULT_LIGHT,
    maxAge: 60 * 60 * 24 * 365,
  })
  const primaryDark = useCookie(COOKIE_DARK, {
    default: () => DEFAULT_DARK,
    maxAge: 60 * 60 * 24 * 365,
  })

  const { resolvedTheme } = useTheme()

  function setPrimary(light: string, dark: string) {
    primaryLight.value = light
    primaryDark.value = dark
  }

  function applyPrimaryToDocument() {
    if (import.meta.server) return
    const root = document.documentElement
    const color = resolvedTheme.value === 'dark' ? primaryDark.value : primaryLight.value
    root.style.setProperty('--color-primary', color)
    // Notifica o plugin client-only para sincronizar com PrimeVue (Button, etc.)
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('temperature-monitor-primary-changed', { detail: { color } })
      )
    }
  }

  onMounted(() => {
    applyPrimaryToDocument()
  })

  watch([resolvedTheme, primaryLight, primaryDark], () => {
    applyPrimaryToDocument()
  })

  return {
    primaryLight: primaryLight as Ref<string>,
    primaryDark: primaryDark as Ref<string>,
    setPrimary,
  }
}
