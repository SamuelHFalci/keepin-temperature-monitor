module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  globals: {
    ref: 'readonly',
    computed: 'readonly',
    watch: 'readonly',
    onMounted: 'readonly',
    useCookie: 'readonly',
    useTheme: 'readonly',
    defineNuxtPlugin: 'readonly',
    definePageMeta: 'readonly',
    navigateTo: 'readonly',
    useRoute: 'readonly',
    useAuth: 'readonly',
    getResponseStatus: 'readonly',
  },
  extends: [
    'eslint:recommended',
    'plugin:vue/vue3-recommended',
    'plugin:@typescript-eslint/recommended',
    'prettier',
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    parser: require.resolve('@typescript-eslint/parser'),
    extraFileExtensions: ['.vue'],
  },
  plugins: ['vue', '@typescript-eslint'],
  overrides: [
    {
      files: ['*.vue'],
      parser: 'vue-eslint-parser',
      parserOptions: {
        parser: '@typescript-eslint/parser',
      },
    },
    {
      files: [
        'src/error.vue',
        'src/layouts/*.vue',
        'src/pages/**/*.vue',
        'src/components/ThemeSwitcher.vue',
      ],
      rules: { 'vue/multi-word-component-names': 'off' },
    },
  ],
  rules: {
    'vue/multi-word-component-names': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    '@typescript-eslint/no-explicit-any': 'warn',
  },
  ignorePatterns: ['legacy/', 'node_modules/', '.nuxt/', 'dist/', '.output/'],
}
