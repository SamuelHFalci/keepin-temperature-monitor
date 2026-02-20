<template>
  <div ref="containerRef" class="relative">
    <button
      type="button"
      class="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary"
      aria-label="Abrir configurações de aparência"
      @click="open = true"
    >
      <span class="pi pi-cog text-lg" aria-hidden="true" />
    </button>

    <dialog
      ref="dialogRef"
      class="theme-dialog"
      aria-labelledby="customizer-title"
      @close="open = false"
    >
      <div
        class="fixed inset-0 z-40 bg-black/40"
        aria-hidden="true"
        @click="dialogRef?.close()"
      />
      <div
        class="fixed right-0 top-0 z-50 flex h-full w-full max-w-[360px] flex-col border-l border-border bg-surface shadow-xl"
      >
        <div class="flex items-center justify-end border-b border-border px-4 py-3">
          <h2 id="customizer-title" class="sr-only">Configurações de aparência</h2>
          <button
            type="button"
            class="flex h-9 w-9 items-center justify-center rounded-lg text-foreground hover:bg-primary/10 focus:outline-none focus:ring-2 focus:ring-primary"
            aria-label="Fechar"
            @click="dialogRef?.close()"
          >
            <span class="pi pi-times text-lg" aria-hidden="true" />
          </button>
        </div>

        <div class="flex-1 overflow-y-auto px-4 py-4">
          <!-- Cor Primária -->
          <section class="mb-6">
            <h3 class="mb-3 text-sm font-semibold text-foreground">Cor Primária</h3>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="preset in PRIMARY_PRESETS"
                :key="preset.light"
                type="button"
                class="flex h-9 w-9 items-center justify-center rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface"
                :class="
                  isPrimarySelected(preset)
                    ? 'border-primary'
                    : 'border-border hover:border-foreground/30'
                "
                :style="{ backgroundColor: resolvedTheme === 'dark' ? preset.dark : preset.light }"
                :title="preset.label"
                :aria-pressed="isPrimarySelected(preset)"
                @click="selectPreset(preset)"
              >
                <span
                  v-if="isPrimarySelected(preset)"
                  class="pi pi-check text-white text-xs"
                  aria-hidden="true"
                />
              </button>
              <div class="relative">
                <button
                  type="button"
                  class="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-border bg-muted/30 hover:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface"
                  :class="isCustomPrimarySelected ? 'border-primary' : ''"
                  title="Cor personalizada"
                  :aria-expanded="showColorPicker"
                  aria-haspopup="dialog"
                  @click="showColorPicker = !showColorPicker"
                >
                  <span class="pi pi-pencil text-foreground text-sm" aria-hidden="true" />
                </button>
                <div
                  v-show="showColorPicker"
                  class="absolute right-0 top-full z-10 mt-1 rounded-lg border border-border bg-surface p-2 shadow-lg"
                >
                  <input
                    v-model="customPrimaryHex"
                    type="color"
                    class="h-10 w-10 cursor-pointer border-0 bg-transparent p-0"
                    @change="applyCustomPrimary"
                  />
                </div>
              </div>
            </div>
          </section>

          <!-- Tema -->
          <section class="mb-6">
            <h3 id="theme-legend" class="mb-3 text-sm font-semibold text-foreground">Tema</h3>
            <div class="grid grid-cols-3 gap-2" role="radiogroup" aria-labelledby="theme-legend">
              <label
                v-for="opt in themeOptions"
                :key="opt.value"
                class="flex cursor-pointer flex-col items-center gap-1 rounded-lg border-2 px-3 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-surface"
                :class="
                  theme === opt.value
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:bg-muted/20'
                "
              >
                <input
                  type="radio"
                  name="theme"
                  :value="opt.value"
                  :checked="theme === opt.value"
                  class="sr-only"
                  @change="setTheme(opt.value)"
                />
                <span :class="opt.icon" class="text-lg text-foreground" aria-hidden="true" />
                <span>{{ opt.label }}</span>
              </label>
            </div>
          </section>

          <!-- Skins -->
          <section>
            <h3 id="skin-legend" class="mb-3 text-sm font-semibold text-foreground">Skins</h3>
            <div class="grid grid-cols-2 gap-2" role="radiogroup" aria-labelledby="skin-legend">
              <label
                v-for="s in skinOptions"
                :key="s.value"
                class="flex cursor-pointer flex-col items-center gap-1 rounded-lg border-2 px-3 py-3 text-sm transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-surface"
                :class="
                  skin === s.value
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:bg-muted/20'
                "
              >
                <input
                  type="radio"
                  name="skin"
                  :value="s.value"
                  :checked="skin === s.value"
                  class="sr-only"
                  @change="setSkin(s.value)"
                />
                <span :class="s.icon" class="text-lg text-foreground" aria-hidden="true" />
                <span>{{ s.label }}</span>
              </label>
            </div>
          </section>
        </div>
      </div>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
import type { ThemePreference } from '~/composables/useTheme'
import type { SkinPreference } from '~/composables/useSkin'
import { PRIMARY_PRESETS, usePrimaryColor } from '~/composables/usePrimaryColor'
import { useSkin } from '~/composables/useSkin'

const open = ref(false)
const containerRef = ref<HTMLElement | null>(null)
const dialogRef = ref<HTMLDialogElement | null>(null)
const showColorPicker = ref(false)

watch(open, (isOpen) => {
  if (!dialogRef.value) return
  if (isOpen) {
    dialogRef.value.showModal()
  } else {
    dialogRef.value.close()
  }
})

const { theme, setTheme, resolvedTheme } = useTheme()
const { primaryLight, primaryDark, setPrimary } = usePrimaryColor()
const { skin, setSkin } = useSkin()
const currentPrimaryHex = computed(() =>
  resolvedTheme.value === 'dark' ? primaryDark.value : primaryLight.value
)
const customPrimaryHex = ref(currentPrimaryHex.value)

const themeOptions: { value: ThemePreference; label: string; icon: string }[] = [
  { value: 'light', label: 'Claro', icon: 'pi pi-sun' },
  { value: 'dark', label: 'Escuro', icon: 'pi pi-moon' },
  { value: 'system', label: 'Sistema', icon: 'pi pi-desktop' },
]

const skinOptions: { value: SkinPreference; label: string; icon: string }[] = [
  { value: 'default', label: 'Padrão', icon: 'pi pi-th-large' },
  { value: 'bordered', label: 'Em borda', icon: 'pi pi-box' },
]

function isPrimarySelected(preset: (typeof PRIMARY_PRESETS)[number]) {
  const current = resolvedTheme.value === 'dark' ? primaryDark.value : primaryLight.value
  return current === (resolvedTheme.value === 'dark' ? preset.dark : preset.light)
}

const isCustomPrimarySelected = computed(() => {
  const presets: string[] = PRIMARY_PRESETS.map((p) =>
    resolvedTheme.value === 'dark' ? p.dark : p.light
  )
  const current = resolvedTheme.value === 'dark' ? primaryDark.value : primaryLight.value
  return !presets.includes(current)
})

function selectPreset(preset: (typeof PRIMARY_PRESETS)[number]) {
  setPrimary(preset.light, preset.dark)
}

function applyCustomPrimary() {
  setPrimary(customPrimaryHex.value, customPrimaryHex.value)
}

watch(currentPrimaryHex, (v) => {
  if (isCustomPrimarySelected.value) customPrimaryHex.value = v
})

onClickOutside(containerRef, () => {
  open.value = false
  showColorPicker.value = false
})
</script>

<style scoped>
.theme-dialog {
  margin: 0;
  border: none;
  padding: 0;
  max-width: none;
  width: 100%;
  height: 100%;
  background: transparent;
}
.theme-dialog::backdrop {
  background: transparent;
}
</style>
