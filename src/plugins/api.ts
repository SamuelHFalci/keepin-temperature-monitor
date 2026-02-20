import {
  AUTH_COOKIE_ACCESS_TOKEN,
  LOGIN_PATH,
} from '~/constants/auth'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const baseURL = (config.public.apiBase as string) || ''
  const accessTokenCookie = useCookie(AUTH_COOKIE_ACCESS_TOKEN)

  const api = $fetch.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
    onRequest({ options }) {
      const token = accessTokenCookie.value
      if (token) {
        const headers = (options.headers || {}) as Record<string, string>
        headers.Authorization = `Bearer ${token}`
        options.headers = headers
      }
    },
    onResponseError({ response }) {
      if (response.status === 401) {
        accessTokenCookie.value = null
        if (import.meta.client) {
          navigateTo(LOGIN_PATH)
        }
      }
    },
  })

  return {
    provide: {
      api,
    },
  }
})
