import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: [
    './src/components/**/*.{js,vue,ts}',
    './src/layouts/**/*.vue',
    './src/pages/**/*.vue',
    './src/plugins/**/*.{js,ts}',
    './src/app.vue',
    './src/error.vue',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        background: 'var(--color-background)',
        surface: 'var(--color-surface)',
        foreground: 'var(--color-foreground)',
        muted: 'var(--color-muted)',
        border: 'var(--color-border)',
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        error: 'var(--color-error)',
        info: 'var(--color-info)',
        'alarm-ok': 'var(--color-alarm-ok)',
        'alarm-danger': 'var(--color-alarm-danger)',
        'alarm-warning': 'var(--color-alarm-warning)',
        'alarm-off-5': 'var(--color-alarm-off-5)',
        'alarm-off-30': 'var(--color-alarm-off-30)',
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
      },
      spacing: {
        container: 'var(--spacing-container, 1rem)',
      },
      borderRadius: {
        DEFAULT: 'var(--radius, 0.375rem)',
      },
    },
  },
  plugins: [],
} satisfies Config
