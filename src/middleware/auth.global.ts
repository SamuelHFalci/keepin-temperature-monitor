import {
  AUTH_COOKIE_ACCESS_TOKEN,
  AUTH_COOKIE_USER_DATA,
  DEFAULT_REDIRECT_PATH,
  LOGIN_PATH,
  PATH_ACCESS_CONTROL,
  ROLE_CLIENT,
} from '~/constants/auth'
import { getAuthFromCookies } from '~/utils/auth'

export default defineNuxtRouteMiddleware((to) => {
  const accessToken = useCookie(AUTH_COOKIE_ACCESS_TOKEN).value
  const userData = useCookie<unknown>(AUTH_COOKIE_USER_DATA).value
  const { isLoggedIn, user } = getAuthFromCookies(accessToken, userData)

  if (to.meta.public) return

  if (to.meta.unauthenticatedOnly) {
    if (isLoggedIn) return navigateTo(DEFAULT_REDIRECT_PATH)
    return
  }

  if (!isLoggedIn) {
    const toPath = to.fullPath !== '/' ? to.path : undefined
    return {
      path: LOGIN_PATH,
      query: toPath ? { to: toPath } : undefined,
      replace: true,
    }
  }

  if (to.path === '/' && user?.role === ROLE_CLIENT) {
    return navigateTo(PATH_ACCESS_CONTROL)
  }
})
