# Temperature Monitor

Projeto Nuxt 3 com TypeScript, Tailwind CSS e [PrimeVue](https://primevue.org/) (biblioteca de componentes). Use os componentes PrimeVue (ex.: `<Button>`, `<Card>`) conforme [documentação](https://primevue.org/nuxt). Padrões definidos na [Constitution](.specify/memory/constitution.md).

## Requisitos

- Node.js 18+ (LTS recomendado)
- npm (ou pnpm/yarn)

## Setup

```bash
# Instalar dependências
npm install

# Copiar variáveis de ambiente (opcional)
cp .env.example .env
```

## Desenvolvimento

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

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
