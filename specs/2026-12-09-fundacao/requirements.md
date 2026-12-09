# Fase 0 — Fundação · Requisitos

Fase 0 do [roadmap](../roadmap.md). Cria o projeto vazio, com as ferramentas de teste e publicação funcionando, antes de qualquer visual ou conteúdo.

Branch: `phase-0-fundacao`.

## Inclui

| Item          | Detalhe                                                                                                           |
| ------------- | ----------------------------------------------------------------------------------------------------------------- |
| Projeto Astro | TypeScript `strict`, Node fixado em `.nvmrc`                                                                      |
| Página mínima | `src/pages/index.astro` com `<title>Nikolly Amancio</title>`, um `<h1>` com o nome e o aviso "blog em construção" |
| Testes        | Vitest com um teste de exemplo; Playwright com um teste da página inicial                                         |
| Formatação    | Prettier, com `.prettierrc`                                                                                       |
| Publicação    | `.github/workflows/pages.yml`: `npm ci` → `npm test` → `npm run build` → GitHub Pages                             |
| Documentação  | `README.md` com pré-requisitos, comandos e o link para `specs/`                                                   |

## Não inclui

- Tokens, fontes, menu e layout (Fase 1)
- Posts, projetos e demais páginas (Fases 2 e 3)
- Criar o repositório no GitHub ou ativar o Pages: é a Nikolly quem faz (Fase 5)

## Decisões

| Decisão        | Escolha                          | Por quê                                                                         |
| -------------- | -------------------------------- | ------------------------------------------------------------------------------- |
| Gerador        | Astro                            | Markdown tipado e HTML estático; ver [tech stack](../tech-stack.md)             |
| Porta          | 4321, padrão do Astro            | Não conflita com o Atlas (8765)                                                 |
| `base` do site | Lida da variável `BASE` no build | Funciona tanto em `amancioni.github.io` quanto em `amancioni.github.io/<repo>/` |

## Em aberto

- Onde o projeto vai morar. Proposta: fora do OneDrive (por exemplo, no WSL, como o Atlas), porque a sincronização do `node_modules` deixa o OneDrive lento. Os arquivos de `specs/` podem ser criados aqui e movidos depois.
