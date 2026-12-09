# Fase 1 — Identidade e casca · Plano

Cada grupo pode ser concluído e conferido antes de passar ao seguinte.

## 1. Branch

1.1. A partir de `main`, criar a branch `phase-1-identidade`.
1.2. Commit desta spec: "Spec da Fase 1".

## 2. Tokens, fontes e CSS base

2.1. Instalar as fontes pelo `@fontsource` (Caveat, Instrument Serif, Manrope e JetBrains Mono), conferindo no npm o nome de cada pacote antes de instalar.
2.2. `src/styles/tokens.css`: cores da tech stack e as variáveis `--mao`, `--serif`, `--sans` e `--mono`.
2.3. `src/styles/base.css`: reset curto, corpo do texto, títulos, links, código, `:focus-visible`, `::selection` e `prefers-reduced-motion`.
2.4. `tests/unit/contraste.test.ts`: lê `tokens.css`, calcula o contraste WCAG e exige 4,5:1 nos pares de texto e 3:1 no `--rosa` de títulos grandes.
2.5. Commit: "Tokens, fontes e CSS base da identidade namancio".

## 3. Layout e componentes

3.1. `src/components/Cabecalho.astro`: assinatura em Caveat, menu com `aria-current` e botão "Menu" para o celular (script pequeno; sem JavaScript, o menu fica aberto).
3.2. `src/components/Rodape.astro`: redes, link para `specs/` e ano.
3.3. `src/layouts/Base.astro`: recebe `titulo` e `descricao`, monta o `<head>` (favicon, descrição, Open Graph básico), o link "Pular para o conteúdo", o cabeçalho, o `<main id="conteudo">` e o rodapé.
3.4. Todos os links internos passam pela `base` do site (`import.meta.env.BASE_URL`), num helper `src/lib/url.ts` com teste no Vitest.
3.5. Commit: "Layout base, cabeçalho e rodapé".

## 4. Rotas

4.1. Reescrever `src/pages/index.astro` com o layout base: nome, frase e chamadas.
4.2. Criar `posts/`, `projetos/`, `serie/`, `palestras/` e `sobre/` (cada uma com `index.astro`) e `404.astro`.
4.3. Commit: "Rotas da casca".

## 5. Testes de ponta a ponta

5.1. `tests/e2e/rotas.spec.ts`: cada rota responde, tem um só `<h1>`, o título no formato certo e nenhum erro no console.
5.2. `tests/e2e/navegacao.spec.ts`: o primeiro Tab foca "Pular para o conteúdo"; o foco é visível; o menu tem os 6 links e marca a página atual.
5.3. `tests/e2e/celular.spec.ts`: em 390 px não há rolagem horizontal em nenhuma rota e o botão "Menu" abre e fecha o menu, atualizando `aria-expanded`.
5.4. `tests/e2e/fontes.spec.ts`: nenhuma requisição para `fonts.googleapis.com` ou `fonts.gstatic.com`.
5.5. Ajustar `inicio.spec.ts` ao novo início, se precisar.
5.6. Commit: "Testes da casca".

## 6. Validação

6.1. Rodar tudo de [`validation.md`](validation.md), incluindo as capturas de tela para a Nikolly revisar.
6.2. Marcar a Fase 1 como concluída no `roadmap.md` e mesclar em `main`.
