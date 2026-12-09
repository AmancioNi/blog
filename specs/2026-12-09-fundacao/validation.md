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

- [ ] `npm run dev` abre `http://localhost:4321` e mostra a página mínima.
- [ ] Editar o texto de `index.astro` atualiza a página sozinho.
- [ ] `git status` fica limpo depois de instalar, gerar e testar.
- [ ] O `package.json` não tem React, Vue, Svelte nem bibliotecas de efeito.
- [ ] Seguindo só o `README.md`, dá para instalar e rodar o projeto do zero.

## Texto

- [ ] A página mínima e o README estão em português do Brasil, em tom direto.

## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 0 está marcada como concluída no `roadmap.md`.
- `phase-0-fundacao` foi mesclada em `main`.
