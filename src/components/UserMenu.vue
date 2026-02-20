<template>
  <div ref="containerRef" class="relative">
    <button
      type="button"
      class="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary"
      aria-label="Abrir menu do usuário"
      :aria-expanded="open"
      aria-haspopup="true"
      @click="open = !open"
    >
      <span class="pi pi-user text-lg" aria-hidden="true" />
    </button>

    <Transition name="dropdown">
      <div
        v-show="open"
        class="absolute right-0 top-full z-50 mt-1 min-w-[200px] rounded-lg border border-border bg-surface py-2 shadow-lg"
        role="menu"
        aria-orientation="vertical"
      >
        <div class="border-b border-border px-4 py-2">
          <div class="flex items-center gap-2 text-sm text-foreground">
            <span class="pi pi-user text-muted" aria-hidden="true" />
            <span>{{ roleLabel }}</span>
          </div>
        </div>
        <NuxtLink
          :to="PATH_ACCESS_CONTROL"
          class="flex items-center gap-2 px-4 py-2 text-sm text-foreground hover:bg-muted/50 focus:bg-muted/50 focus:outline-none"
          role="menuitem"
          @click="open = false"
        >
          <span class="pi pi-users text-muted" aria-hidden="true" />
          Gestão de clientes
        </NuxtLink>
        <div class="mt-1 border-t border-border pt-1">
          <button
            type="button"
            class="flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-error hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-error focus:ring-offset-2 focus:ring-offset-surface"
            role="menuitem"
            @click="onLogout"
          >
            <span>Logout</span>
            <span class="pi pi-sign-out" aria-hidden="true" />
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import {
  AUTH_COOKIE_ACCESS_TOKEN,
  AUTH_COOKIE_USER_DATA,
  AUTH_COOKIE_USER_ABILITY_RULES,
  LOGIN_PATH,
  PATH_ACCESS_CONTROL,
  ROLE_ADMIN,
  ROLE_CLIENT,
} from '~/constants/auth'
import { onClickOutside } from '@vueuse/core'

const auth = useAuth()
const open = ref(false)
const containerRef = ref<HTMLElement | null>(null)

const roleLabel = computed(() => {
  const role = auth.value.user?.role
  if (role === ROLE_CLIENT) return 'Cliente'
  if (role === ROLE_ADMIN) return 'Admin'
  return role ?? 'Usuário'
})

const tokenCookie = useCookie(AUTH_COOKIE_ACCESS_TOKEN)
const userDataCookie = useCookie(AUTH_COOKIE_USER_DATA)
const abilityCookie = useCookie(AUTH_COOKIE_USER_ABILITY_RULES)

function onLogout() {
  tokenCookie.value = null
  userDataCookie.value = null
  abilityCookie.value = null
  open.value = false
  navigateTo(LOGIN_PATH)
}

onClickOutside(containerRef, () => {
  open.value = false
})
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
