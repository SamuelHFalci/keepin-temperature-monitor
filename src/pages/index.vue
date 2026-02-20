<template>
  <div class="space-y-6">
    <h2 class="text-2xl font-medium">Bem-vindo</h2>
    <p class="text-muted max-w-prose">
      Configuração inicial do projeto. Layout padrão, Tailwind e PrimeVue ativos.
    </p>
    <ClientOnly :key="primaryKey">
      <div class="flex gap-2">
        <Button label="Início" severity="primary" />
        <Button label="Secundário" severity="secondary" />
      </div>
      <template #fallback>
        <div class="flex gap-2 h-10" aria-hidden="true" />
      </template>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import type { Ref } from 'vue'
import { computed, inject, ref } from 'vue'
import { usePrimaryColor } from '~/composables/usePrimaryColor'

// Key muda quando a cor primária muda para os botões PrimeVue re-injetarem estilos
const { primaryLight, primaryDark } = usePrimaryColor()
const primaryStyleVersion = inject<Ref<number>>('primaryStyleVersion', ref(0))
const primaryKey = computed(() => `${primaryLight.value}-${primaryDark.value}-${primaryStyleVersion?.value ?? 0}`)
</script>
