/**
 * Suprime avisos conhecidos do Vue/Nuxt que não podemos corrigir no código:
 * - Suspense experimental (usado internamente pelo Nuxt)
 * - Hydration mismatch (já mitigado com ClientOnly; suprime residual)
 * - Atributos não-props em root fragment (Vue DevTools overlay)
 */
export default defineNuxtPlugin((nuxtApp) => {
  const vueApp = nuxtApp.vueApp
  const originalWarn = vueApp.config.warnHandler
  vueApp.config.warnHandler = (msg, instance, trace) => {
    if (
      msg.includes('Suspense') && msg.includes('experimental')
      || msg.includes('Hydration')
      || (msg.includes('Extraneous non-props attributes') && msg.includes('style'))
    ) {
      return
    }
    originalWarn?.(msg, instance, trace)
  }
})
