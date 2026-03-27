<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Regras do Projeto

## Stack Principal
- Framework: Next.js (sempre usar a versão mais recente disponível no bootstrap)
- Estrutura: manter código de aplicação no diretório `src/`
- Roteamento: App Router (`src/app`)
- Estilização: Tailwind CSS v4 com tokens via `@theme`
- Lint/Format: Biome como ferramenta única
- Identação: 2 espaços (`indentStyle: space`, `indentWidth: 2`)

## Componentes UI
- Local: implementar em `src/components/ui` para reuso entre páginas
- Variantes: usar `tailwind-variants` quando houver variações reais de estilo/estado
- Merge de classes: usar `tailwind-merge` via utilitário `cn` (com clsx)
- Tipagem: sempre estender propriedades nativas dos elementos HTML no TypeScript
- Exports: usar apenas named exports, nunca default exports

## Componentes de Exibição vs Input
- **CodeBlock**: componente server-side para exibição de código estático usando Shiki (tema vesper)
- **CodeInput**: componente client-side para input/edição de código com highlight em tempo real usando PrismJS
- Usar CodeBlock para exibir snippets, resultados de análise, exemplos
- Usar CodeInput para áreas onde o usuário digita código

## Componentes Comportamentais
- Componentes com comportamento (Toggle, Switch, Popover, Dialog, etc.) devem usar primitivos do Base UI (`@base-ui/react`)
- Padronização: priorizar primitivos Base UI para novos componentes interativos

## Design Tokens
- Não usar variáveis CSS diretamente nos componentes
- Usar classes do Tailwind baseadas em tokens de `@theme` (ex: `bg-bg-base`, `text-fg-primary`, `border-border-default`, `accent-green`, status colors)
- Tokens definidos em `src/app/globals.css` na diretiva `@theme`

## Classes CSS
- Não usar interpolação de string para unir classes
- Usar sempre `tailwind-merge` via utilitário `cn`

## Integrations
- Tailwind/Biome: manter suporte a diretivas CSS do Tailwind (PostCSS), evitando alertas de `at-rules` desconhecidas

## Manutenção
- Este arquivo deve ser atualizado sempre que novas regras/instruções de desenvolvimento forem definidas
- Documentar decisões de design e padrões adoptados