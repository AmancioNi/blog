# Fase 1 — Identidade e casca · Validação

A fase pode ser mesclada em `main` quando todos os itens abaixo passarem.

## Automática

| Comando                     | Precisa                                                                              |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `npm run check`             | Terminar sem erros de tipo                                                           |
| `npm test`                  | Passar contraste (pares da tabela dos requisitos), URL com `base` e tempo de leitura |
| `npm run test:e2e`          | Passar rotas, navegação por teclado, celular em 390 px e fontes locais               |
| `npm run build`             | Gerar as 7 páginas (6 rotas e a 404) sem erros                                       |
| `BASE=/blog/ npm run build` | Todos os links internos, o favicon e as fontes começam em `/blog/`                   |
| `npx prettier --check .`    | Não apontar arquivos fora do padrão                                                  |

## Manual

- [ ] Capturas de tela do início e de uma página interna, em 1440 px e em 390 px, mostradas à Nikolly.
- [ ] A Nikolly reconhece a identidade do portfólio namancio nas capturas.
- [ ] A assinatura "namancio" aparece em Caveat, não na fonte de reserva.
- [ ] Navegar só com o teclado por todas as rotas: dá para chegar a todos os links e ver onde está o foco.
- [ ] Com "reduzir movimento" ligado no sistema, nada se move ao passar o mouse.
- [ ] O `package.json` continua sem React, Vue, Svelte e bibliotecas de efeito.

## Texto

- [ ] Nenhuma página traz conteúdo inventado: as seções futuras dizem o que vem e quando.
- [ ] A frase do início foi aprovada pela Nikolly.

## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 1 está marcada como concluída no `roadmap.md`.
- `phase-1-identidade` foi mesclada em `main`.
