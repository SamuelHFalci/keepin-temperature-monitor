/**
 * Fallback: garante redirect para login quando não autenticado.
 * Roda no client e aplica o guard no router (caso o middleware global não seja aplicado).
 */
import {
  AUTH_COOKIE_ACCESS_TOKEN,
  AUTH_COOKIE_USER_DATA,
  DEFAULT_REDIRECT_PATH,
  LOGIN_PATH,
  PATH_ACCESS_CONTROL,
  ROLE_CLIENT,
} from '~/constants/auth'
import { getAuthFromCookies } from '~/utils/auth'

function checkAuth(to: { path: string; fullPath: string; meta: Record<string, unknown> }) {
  const accessToken = useCookie(AUTH_COOKIE_ACCESS_TOKEN).value
  const userData = useCookie<unknown>(AUTH_COOKIE_USER_DATA).value
  const { isLoggedIn, user } = getAuthFromCookies(accessToken, userData)

  if (to.meta.public) return null
  if (to.meta.unauthenticatedOnly) {
    if (isLoggedIn) return { path: DEFAULT_REDIRECT_PATH, replace: true }
    return null
  }
  if (!isLoggedIn) {
    const toPath = to.fullPath !== '/' ? to.path : undefined
    return { path: LOGIN_PATH, query: toPath ? { to: toPath } : undefined, replace: true }
  }
  if (to.path === '/' && user?.role === ROLE_CLIENT) {
    return { path: PATH_ACCESS_CONTROL, replace: true }
  }
  return null
}

export default defineNuxtPlugin(() => {
  const router = useRouter()
  router.beforeEach((to) => {
    const redirect = checkAuth(to)
    if (redirect) return redirect
  })
  const redirect = checkAuth(
    router.currentRoute.value as unknown as {
      path: string
      fullPath: string
      meta: Record<string, unknown>
    }
  )
  if (redirect) {
    navigateTo(redirect.path, { query: redirect.query, replace: true })
  }
})
