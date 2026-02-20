# Temperature Monitor

Projeto Nuxt 3 com TypeScript, Tailwind CSS e [PrimeVue](https://primevue.org/) (biblioteca de componentes). Use os componentes PrimeVue (ex.: `<Button>`, `<Card>`) conforme [documentação](https://primevue.org/nuxt). Padrões definidos na [Constitution](.specify/memory/constitution.md).

## Requisitos

- Node.js 18+ (LTS recomendado)
- **npm** (gerenciador de pacotes do projeto)

## Setup

```bash
# Instalar dependências
npm install

# Copiar variáveis de ambiente (opcional)
cp .env.example .env

# Para login funcionar, defina no .env a base URL da API (ex.: NUXT_PUBLIC_API_BASE=https://sua-api.com/api)
```

## Desenvolvimento

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Se aparecer erro de `#app-manifest` ou build quebrado, limpe o cache e gere de novo o `.nuxt`:

```bash
rm -rf .nuxt node_modules/.cache node_modules/.vite
npm run postinstall
npm run dev
```

## Build e preview

```bash
npm run build
npm run preview
```

## Qualidade

```bash
npm run lint
npm run format
```

## Estrutura

Código da aplicação em `src/`:

- `src/app.vue` — raiz da aplicação
- `src/layouts/` — layouts (ex.: default)
- `src/pages/` — rotas (file-based)
- `src/components/` — componentes Vue (auto-import)
- `src/composables/` — lógica reutilizável
- `src/assets/` — CSS e assets processados
- `src/plugins/` — plugins Vue
- `public/` — arquivos estáticos (raiz)
- `specs/` — especificações e tarefas (Specify Kit)
- `docs/design-tokens.md` — paleta, tema e cores de alarme
