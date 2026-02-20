<script setup lang="ts">
import { LOGIN_PATH } from '~/constants/auth'

const auth = useAuth()

onMounted(() => {
  if (!auth.value.isLoggedIn) {
    navigateTo(LOGIN_PATH, { replace: true })
  }
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-background text-foreground">
    <header class="border-b border-border px-4 py-3">
      <div class="container mx-auto flex items-center justify-between">
        <h1 class="text-xl font-semibold">Temperature Monitor</h1>
        <div class="flex items-center gap-2">
          <ClientOnly>
            <ThemeSwitcher />
            <template #fallback>
              <div class="h-9 w-9" aria-hidden="true" />
            </template>
          </ClientOnly>
          <ClientOnly>
            <UserMenu />
            <template #fallback>
              <div class="h-9 w-9" aria-hidden="true" />
            </template>
          </ClientOnly>
        </div>
      </div>
    </header>
    <main class="flex-1 container mx-auto px-4 py-6">
      <slot />
    </main>
    <footer class="border-t border-border px-4 py-3 text-sm text-muted">
      <div class="container mx-auto">Temperature Monitor</div>
    </footer>
  </div>
</template>
