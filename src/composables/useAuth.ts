/**
 * Composable de autenticação: estado reativo (isLoggedIn, user) a partir dos cookies.
 * Use em layouts e componentes; em middleware/plugin use getAuthFromCookies() direto.
 */
import { AUTH_COOKIE_ACCESS_TOKEN, AUTH_COOKIE_USER_DATA } from '~/constants/auth'
import { getAuthFromCookies } from '~/utils/auth'

export function useAuth() {
  const accessToken = useCookie(AUTH_COOKIE_ACCESS_TOKEN)
  const userData = useCookie<unknown>(AUTH_COOKIE_USER_DATA)

  return computed(() => {
    const state = getAuthFromCookies(accessToken.value, userData.value)
    return {
      isLoggedIn: state.isLoggedIn,
      user: state.user,
    }
  })
}
