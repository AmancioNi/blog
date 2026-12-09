# Fase 0 — Fundação · Validação

A fase pode ser mesclada em `main` quando todos os itens abaixo passarem.

## Automática

| Comando                     | Precisa                                                                                            |
| --------------------------- | -------------------------------------------------------------------------------------------------- |
| `npm ci`                    | Instalar tudo a partir do `package-lock.json`, sem erros                                           |
| `npm run check`             | Terminar sem erros de tipo                                                                         |
| `npm test`                  | Passar o teste de tempo de leitura (texto vazio → 1 min; 400 palavras → 2 min; 401 → 3 min)        |
| `npm run test:e2e`          | Passar o teste da página inicial: título "Nikolly Amancio", `<h1>` visível, nenhum erro no console |
| `npm run build`             | Gerar `dist/` sem erros                                                                            |
| `BASE=/blog/ npm run build` | Gerar `dist/` com os links da página começando em `/blog/`                                         |
| `npx prettier --check .`    | Não apontar arquivos fora do padrão                                                                |

## Manual

- [x] `npm run dev` abre `http://localhost:4321` e mostra a página mínima.
- [x] Editar o texto de `index.astro` atualiza a página sozinho. (Conferido por requisição HTTP com o servidor no ar; o recarregamento visual no navegador não foi observado.)
- [x] `git status` fica limpo depois de instalar, gerar e testar.
- [x] O `package.json` não tem React, Vue, Svelte nem bibliotecas de efeito.
- [x] Seguindo só o `README.md`, dá para instalar e rodar o projeto do zero. (Clone limpo: `npm ci`, `npm test` e `npm run build` passaram.)

## Texto

- [x] A página mínima e o README estão em português do Brasil, em tom direto.

## Registro

- 09/12/2026: a identidade visual estava errada. A spec tinha tirado as cores do repositório `Portfolio`, um portfólio antigo de front-end em roxo. A identidade certa é a **namancio**, do portfólio de Cloud Solution Engineer, em rosa antigo e ameixa. O `tech-stack.md` e o roadmap foram corrigidos, e o favicon passou a ser o monograma "n." do portfólio.

## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 0 está marcada como concluída no `roadmap.md`.
- `phase-0-fundacao` foi mesclada em `main`.
