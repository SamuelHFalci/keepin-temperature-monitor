<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-lg">
      <h1 class="mb-1 text-2xl font-semibold text-foreground">
        Login
        <span v-if="integrador" class="text-primary"> Integrador</span>
      </h1>
      <p class="mb-6 text-sm text-muted">Temperature Monitor</p>

      <form class="space-y-4" @submit.prevent="onSubmit">
        <label class="block">
          <span class="mb-1 block text-sm font-medium text-foreground">E-mail</span>
          <input
            v-model="credentials.email"
            type="email"
            autocomplete="email"
            class="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="seu@email.com"
          />
          <p v-if="errors.email?.length" class="mt-1 text-sm text-error">
            {{ errors.email[0] }}
          </p>
        </label>

        <label class="block">
          <span class="mb-1 block text-sm font-medium text-foreground">Senha</span>
          <input
            v-model="credentials.password"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            class="w-full rounded-lg border border-border bg-background px-3 py-2 text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="············"
          />
          <p v-if="errors.password?.length" class="mt-1 text-sm text-error">
            {{ errors.password[0] }}
          </p>
        </label>

        <label class="flex items-center gap-2">
          <input v-model="integrador" type="checkbox" class="rounded border-border text-primary focus:ring-primary" />
          <span class="text-sm text-foreground">Login como integrador</span>
        </label>

        <button
          type="submit"
          class="w-full rounded-lg bg-primary px-4 py-2.5 font-medium text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface disabled:opacity-50"
          :disabled="loading"
        >
          {{ loading ? 'Entrando...' : 'Entrar' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  AUTH_COOKIE_ACCESS_TOKEN,
  AUTH_COOKIE_USER_DATA,
  AUTH_COOKIE_USER_ABILITY_RULES,
  DEFAULT_USER_ROLE,
  INVALID_CREDENTIALS_ERROR,
} from '~/constants/auth'
import { loginUsuario, loginIntegrador } from '~/api/auth'

definePageMeta({
  layout: 'blank',
  unauthenticatedOnly: true,
})

const route = useRoute()
const credentials = ref({ email: '', password: '' })
const integrador = ref(false)
const showPassword = ref(false)
const loading = ref(false)
const errors = ref<{ email?: string[]; password?: string[] }>({})

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(): boolean {
  errors.value = {}
  if (!credentials.value.email?.trim()) {
    errors.value.email = ['E-mail é obrigatório']
    return false
  }
  if (!emailRegex.test(credentials.value.email)) {
    errors.value.email = ['E-mail inválido']
    return false
  }
  if (!credentials.value.password) {
    errors.value.password = ['Senha é obrigatória']
    return false
  }
  return true
}

async function onSubmit() {
  if (!validate()) return
  loading.value = true
  errors.value = {}
  try {
    const res = integrador.value
      ? await loginIntegrador(credentials.value.email, credentials.value.password)
      : await loginUsuario(credentials.value.email, credentials.value.password)

    const token = res?.token
    if (!token) {
      errors.value = INVALID_CREDENTIALS_ERROR
      return
    }

    const userData = res?.userData ?? { role: DEFAULT_USER_ROLE }
    const userAbilityRules = res?.userAbilityRules ?? []

    useCookie(AUTH_COOKIE_ACCESS_TOKEN).value = token
    useCookie(AUTH_COOKIE_USER_DATA).value = JSON.stringify(userData)
    useCookie(AUTH_COOKIE_USER_ABILITY_RULES).value = JSON.stringify(userAbilityRules)

    const redirectTo = (route.query.to as string) || '/'
    await navigateTo(redirectTo)
  } catch (err: unknown) {
    const status = getResponseStatus(err)
    if (status === 401) {
      errors.value = INVALID_CREDENTIALS_ERROR
    } else {
      errors.value = { email: ['Erro ao fazer login. Tente novamente.'] }
    }
  } finally {
    loading.value = false
  }
}
</script>
