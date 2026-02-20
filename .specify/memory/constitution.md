<!--
  Sync Impact Report (initial creation)
  Version change: (none) → 1.0.0
  Modified principles: N/A (initial)
  Added sections: Core Principles, Stack Tecnológica, Workflow, Governance
  Removed sections: N/A
  Templates: plan-template.md ✅ updated (Constitution Check gates)
  Follow-up: Nenhum
-->

# Temperature Monitor Constitution

## Core Principles

### I. Clean Code (NON-NEGOTIABLE)

O código MUST ser legível, expressivo e fácil de evoluir. Nomes devem revelar intenção; funções e módulos devem fazer uma coisa só. Comentários só quando justificados (complexidade de negócio ou workaround documentado). Código morto e duplicação MUST ser removidos. Refatoração contínua é esperada; débito técnico deve ser explícito e priorizado.

**Rationale**: Manutenibilidade e onboarding dependem de código que se lê como prosa.

### II. Object Calisthenics

As regras de Object Calisthenics (Jeff Bay) MUST ser seguidas como guia de design:

1. **Um nível de indentação por método** — métodos fazem uma coisa; extrair para reduzir aninhamento.
2. **Não usar ELSE** — preferir early return e guard clauses para fluxos alternativos.
3. **Encapsular primitivos e strings** — tipos de domínio em vez de primitivos soltos quando fizer sentido.
4. **Coleções de primeira classe** — coleções encapsuladas em tipos/objetos com comportamento, não expostas como arrays genéricos.
5. **Um ponto por linha** — respeitar Lei de Demeter; evitar encadeamento longo (e.g. `a.b().c().d()`).
6. **Não abreviar** — nomes completos e claros; exceção apenas para siglas de domínio consagradas.
7. **Entidades pequenas** — classes/objetos ~50 linhas; funções/métodos ~10 linhas; acima disso, decompor.
8. **No máximo duas variáveis de instância por classe** — mais que isso indica necessidade de extrair agregados ou value objects.
9. **Sem getters/setters que exponham implementação** — preferir comportamento (métodos que fazem algo) em vez de expor estado cru.

Violações pontuais devem ser justificadas em comentário ou em Complexity Tracking no plan.

**Rationale**: Calisthenics força composição, responsabilidade única e baixo acoplamento, alinhado a padrões de mercado.

### III. Nuxt.js, Tailwind CSS e Biblioteca de Componentes

- **Nuxt.js** é o framework de aplicação. Estrutura MUST seguir convenções oficiais (pages/, components/, composables/, layouts/, server/ quando aplicável). SSR/SSG/SPA conforme definido por feature; uso de composables para lógica reutilizável.
- **Tailwind CSS** é o utilitário de estilo. Estilos customizados MUST ser via utilitários Tailwind ou @apply em componentes; CSS global mínimo e justificado. Design tokens (cores, espaçamentos) centralizados em tailwind.config.
- **Biblioteca de componentes**: usar um pacote **gratuito** e mantido (ex.: Nuxt UI v3, PrimeVue, ou equivalente aprovado). Componentes da lib MUST ser a base; customizações via props/slots/theme, não reimplementação. Novos componentes de UI devem compor a lib ou seguir o mesmo padrão visual e acessível.

**Rationale**: Stack estável, documentada e alinhada ao ecossistema Vue/Nuxt e padrões de mercado.

### IV. Componentização Total

Toda UI e toda lógica reutilizável MUST ser componentizada. Páginas são composições de componentes; não deve haver blocos grandes de markup ou lógica em arquivos de página. Componentes MUST ter responsabilidade única, props tipadas (TypeScript) e slots quando a composição for necessária. Componentes de apresentação vs. containers (smart/dumb) podem ser usados quando clarificarem a separação. Naming: PascalCase, nomes que descrevem o papel (não a implementação).

**Rationale**: Reuso, testes e manutenção dependem de fronteiras claras e componentes pequenos e focados.

### V. Padrões de Mercado e Qualidade

- **TypeScript** MUST ser usado em todo código aplicação; tipos explícitos em APIs públicas e composables.
- **Acessibilidade**: componentes MUST seguir boas práticas (semântica, ARIA quando necessário, contraste, foco). Preferir biblioteca de componentes acessível (e.g. Reka UI / Nuxt UI).
- **Performance**: lazy-load de rotas e componentes pesados quando apropriado; dados mínimos por request; evitar re-renders desnecessários.
- **Testes**: estratégia definida por feature (unitários para lógica, e2e para fluxos críticos); specs e plans podem exigir testes como requisito.
- **Versionamento e dependências**: semver; dependências atualizadas com cuidado; breaking changes documentados.

**Rationale**: Consistência com práticas da indústria reduz risco e facilita colaboração e contratação.

### VI. Simplicidade e YAGNI

Começar simples; evitar over-engineering. Abstrações e camadas adicionais só quando houver necessidade comprovada (duplicação real, contrato estável, múltiplos consumidores). Complexidade extra MUST ser justificada no plan (Complexity Tracking) e na constitution (exceções documentadas).

**Rationale**: Projeto permanece navegável e entregável; Object Calisthenics e Clean Code já incentivam simplicidade.

## Stack Tecnológica

| Área           | Escolha obrigatória | Observações                                      |
| -------------- | ------------------- | ------------------------------------------------ |
| Framework      | Nuxt.js (3.x)       | Convenções oficiais; composables para lógica     |
| Estilo         | Tailwind CSS        | Utilitários + design tokens no config            |
| Componentes UI | Pacote gratuito     | Nuxt UI v3 ou PrimeVue (ou aprovado equivalente) |
| Linguagem      | TypeScript          | Tipagem explícita em APIs e composables          |
| Qualidade      | ESLint + Prettier   | Regras alinhadas a Clean Code e Calisthenics     |

Outras dependências (HTTP, state, etc.) devem ser justificadas no plan da feature e alinhadas a esta constitution.

## Workflow e Qualidade

- **Specs**: features descritas em spec (user scenarios, requisitos, critérios de sucesso); sem detalhes de implementação na spec.
- **Plans**: cada feature tem plan técnico com Constitution Check (gates abaixo). Violações de princípios devem constar em Complexity Tracking com justificativa.
- **Constitution Check (gates)**:
  1. Stack: Nuxt + Tailwind + lib de componentes gratuita respeitada.
  2. Clean Code: nomes claros, funções/módulos com responsabilidade única, sem código morto relevante.
  3. Object Calisthenics: aderência às 9 regras; exceções listadas e justificadas.
  4. Componentização: UI e lógica reutilizável em componentes; páginas como composição.
  5. TypeScript e acessibilidade considerados no design.
- **Reviews**: PRs devem verificar conformidade com esta constitution; dúvidas resolvidas com referência ao documento.

## Governance

- Esta constitution prevalece sobre práticas locais não documentadas. Em conflito, a constitution vence.
- **Alterações**: exigem proposta, impacto nos templates (spec, plan, tasks) e data de última alteração. Versão segue semver:
  - **MAJOR**: remoção ou redefinição incompatível de princípios ou regras.
  - **MINOR**: novo princípio, nova seção ou expansão relevante.
  - **PATCH**: clarificações, correções de texto, refinamentos não semânticos.
- **Conformidade**: todo PR e review devem verificar conformidade; complexidade adicional deve ser justificada (Complexity Tracking no plan ou comentário aprovado).
- **Guias de runtime**: usar README e docs do repositório para quickstart e convenções de desenvolvimento; referenciar esta constitution onde aplicável.

**Version**: 1.0.0 | **Ratified**: 2025-02-20 | **Last Amended**: 2025-02-20
