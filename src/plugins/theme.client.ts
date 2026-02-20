/**
 * Aplica classe `dark`, cor primária e skin no client o mais cedo possível.
 */
function getCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined
  const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'))
  return m ? decodeURIComponent(m[1]) : undefined
}

export default defineNuxtPlugin(() => {
  try {
    const theme = getCookie('temperature-monitor-theme')
    const resolved =
      theme === 'system' || !theme
        ? typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
        : theme
    const effectiveTheme = !theme ? 'dark' : resolved
    document.documentElement.classList.toggle('dark', effectiveTheme === 'dark')

    const primaryLight = getCookie('temperature-monitor-primary-light') ?? '#00eeff'
    const primaryDark = getCookie('temperature-monitor-primary-dark') ?? '#007d94'
    document.documentElement.style.setProperty(
      '--color-primary',
      effectiveTheme === 'dark' ? primaryDark : primaryLight
    )

    const skin = getCookie('temperature-monitor-skin') ?? 'default'
    ;['skin--default', 'skin--bordered'].forEach((c) => document.body.classList.remove(c))
    document.body.classList.add('skin--' + skin)
  } catch {
    // evita que qualquer falha quebre a app
  }
})
