/**
 * Skin do layout: Padrão (sem bordas) ou Em borda.
 * Persistido em cookie; classe aplicada em document.body.
 */

export type SkinPreference = 'default' | 'bordered'

const COOKIE_NAME = 'temperature-monitor-skin'
const BODY_CLASS_PREFIX = 'skin--'

export function useSkin() {
  const skin = useCookie<SkinPreference>(COOKIE_NAME, {
    default: () => 'default',
    maxAge: 60 * 60 * 24 * 365,
  })

  function setSkin(value: SkinPreference) {
    skin.value = value
  }

  function applySkinToDocument() {
    if (import.meta.server) return
    const body = document.body
    const allSkinClasses = ['skin--default', 'skin--bordered']
    allSkinClasses.forEach((c) => body.classList.remove(c))
    body.classList.add(`${BODY_CLASS_PREFIX}${skin.value}`)
  }

  onMounted(() => {
    applySkinToDocument()
  })

  watch(skin, () => {
    applySkinToDocument()
  })

  return {
    skin: skin as Ref<SkinPreference>,
    setSkin,
  }
}
