/**
 * Sincroniza a cor primária (cookie) com o tema PrimeVue no client.
 * Usa o mesmo @primeuix/styled que o PrimeVue para garantir mesma instância do tema.
 */
import { updatePrimaryPalette, palette } from '@primeuix/styled'

export default defineNuxtPlugin((nuxtApp) => {
  const primaryStyleVersion = ref(0)

  nuxtApp.provide('primaryStyleVersion', primaryStyleVersion)

  try {
    function getCookie(name: string): string | undefined {
      const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'))
      return m ? decodeURIComponent(m[1]) : undefined
    }

    function applyPrimaryToPrimeVue(hexColor: string) {
      updatePrimaryPalette(palette(hexColor))
      // Não removemos os <style>: o bloco comum (variáveis --p-*) é compartilhado; ao re-montar
      // os botões eles injetam novos estilos que sobrescrevem. Remover tudo quebra as variáveis.
      primaryStyleVersion.value += 1
    }

    function syncFromCookies() {
      const theme = getCookie('temperature-monitor-theme')
      const resolved =
        theme === 'system' || !theme
          ? window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light'
          : theme
      const primaryLight = getCookie('temperature-monitor-primary-light') ?? '#00eeff'
      const primaryDark = getCookie('temperature-monitor-primary-dark') ?? '#007d94'
      const color = resolved === 'dark' ? primaryDark : primaryLight
      applyPrimaryToPrimeVue(color)
    }

    nuxtApp.hook('app:mounted', () => {
      syncFromCookies()
    })

    if (typeof window !== 'undefined') {
      window.addEventListener('temperature-monitor-primary-changed', ((
        e: CustomEvent<{ color: string }>
      ) => {
        applyPrimaryToPrimeVue(e.detail.color)
      }) as EventListener)
    }
  } catch {
    // evita que qualquer falha quebre a app
  }
})
