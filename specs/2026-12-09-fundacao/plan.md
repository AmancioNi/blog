# Fase 0 — Fundação · Plano

Cada grupo pode ser concluído e conferido antes de passar ao seguinte.

## 1. Repositório local

1.1. `git init` na pasta do projeto, com `main` como branch principal.
1.2. `.gitignore` com `node_modules/`, `dist/`, `.astro/`, `test-results/` e `playwright-report/`.
1.3. Primeiro commit só com `specs/`: "Specs iniciais do blog".
1.4. Criar a branch `phase-0-fundacao`.

## 2. Projeto Astro

2.1. Criar `package.json` com `"type": "module"` e os scripts `dev`, `build`, `preview`, `check`, `test`, `test:e2e` e `format`.
2.2. Instalar `astro`, `@astrojs/check`, `typescript` e `prettier` como dependências de desenvolvimento.
2.3. `astro.config.mjs` com `site` e `base` lidos do ambiente (`BASE`, padrão `/`).
2.4. `tsconfig.json` estendendo `astro/tsconfigs/strict`.
2.5. `.nvmrc` com a versão LTS do Node em uso.
2.6. Estrutura de pastas da tech stack, com `.gitkeep` nas vazias.
2.7. `src/pages/index.astro` com a página mínima.
2.8. Commit: "Cria o projeto Astro".

## 3. Testes

3.1. Instalar `vitest`; criar `src/lib/tempo-de-leitura.ts` e `tests/unit/tempo-de-leitura.test.ts` (palavras ÷ 200, arredondado para cima, mínimo 1 minuto).
3.2. Instalar `@playwright/test` e o Chromium; `playwright.config.ts` subindo `npm run preview`.
3.3. `tests/e2e/inicio.spec.ts`: título "Nikolly Amancio", `<h1>` visível e nenhum erro no console.
3.4. Commit: "Configura Vitest e Playwright".

## 4. Publicação e documentação

4.1. `.github/workflows/pages.yml`, no mesmo formato do Atlas.
4.2. `README.md`: o que é o blog, pré-requisitos, comandos e "antes de mexer no código, leia `specs/`".
4.3. `npm run format`; commit: "Workflow do Pages e README".

## 5. Validação

5.1. Rodar tudo de [`validation.md`](validation.md).
5.2. Marcar a Fase 0 como concluída no `roadmap.md` e mesclar em `main`.
