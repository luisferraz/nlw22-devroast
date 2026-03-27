<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Regras do Projeto

- Framework: Next.js (sempre usar a versao mais recente disponivel no bootstrap).
- Estrutura: manter codigo de aplicacao no diretorio `src/`.
- Roteamento: App Router (`src/app`).
- Estilizacao: Tailwind CSS.
- Lint/Format: Biome como ferramenta unica.
- Identacao: 2 espacos (`indentStyle: space`, `indentWidth: 2`).
- Integracao Tailwind/Biome: manter suporte a diretivas CSS do Tailwind (PostCSS), evitando alertas de `at-rules` desconhecidas.
- Home: `src/app/page.tsx` deve permanecer totalmente em branco (sem conteudo renderizado).
- Componentes UI genericos: implementar em `src/components/ui` para reuso entre paginas.
- Variantes de componentes: usar `tailwind-variants` quando houver variacoes reais de estilo/estado.
- Merge de classes utilitarias: usar `tailwind-merge` (via utilitario `cn`).
- Tipagem de componentes: sempre estender propriedades nativas dos elementos HTML no TypeScript.
- Exports: usar apenas named exports, nunca default exports.
- Blocos UI adicionais aprovados: manter componentes reutilizaveis para `CodeBlock`, `DiffLine`, `Navbar`, `ScoreRing` e `TableRow` em `src/components/ui`.
- Componentes com comportamento devem usar primitivos do Base UI quando aplicavel (ex.: `Toggle`).
- `CodeBlock` deve usar `shiki` no servidor com tema `vesper` (server component).
- Padronizacao futura: para novos componentes com comportamento, priorizar primitivos Base UI (ex.: `Switch`, `Popover`, `Tooltip`, `Dialog`, `Select`).
- Design tokens: nao usar variaveis CSS diretamente nos componentes; usar classes do Tailwind baseadas em tokens de `@theme`.
- Classes CSS: nao usar interpolacao de string para unir classes; usar sempre `tailwind-merge` via utilitario `cn`.
- Manutencao deste arquivo: registrar aqui novas regras/instrucoes de desenvolvimento sempre que forem definidas.
