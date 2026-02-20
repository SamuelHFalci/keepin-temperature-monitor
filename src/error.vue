<template>
  <div
    class="min-h-screen flex flex-col items-center justify-center gap-4 p-4 bg-background text-foreground"
  >
    <h1 class="text-2xl font-semibold">Algo deu errado</h1>
    <p class="text-muted text-center max-w-sm">
      Ocorreu um erro. Tente recarregar a página ou voltar ao início.
    </p>
    <NuxtLink
      to="/"
      class="rounded-lg border border-border bg-foreground px-4 py-2 text-background hover:opacity-90"
    >
      Voltar ao início
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  error: { message?: string; statusCode?: number }
}>()
</script>
