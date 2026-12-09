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

- [x] Capturas de tela do início e de uma página interna, em 1440 px e em 390 px, mostradas à Nikolly.
- [x] A Nikolly reconhece a identidade do portfólio namancio nas capturas. (Aprovada em 09/12/2026.)
- [x] A assinatura "namancio" aparece em Caveat, não na fonte de reserva. (Nas capturas e no `fontes.spec.ts`.)
- [x] Navegar só com o teclado por todas as rotas: dá para chegar a todos os links e ver onde está o foco. (Coberto pelo `navegacao.spec.ts`; não foi feito à mão.)
- [x] Com "reduzir movimento" ligado no sistema, nada se move ao passar o mouse. (Conferido no `movimento.spec.ts`, que simula a preferência no navegador.)
- [x] O `package.json` continua sem React, Vue, Svelte e bibliotecas de efeito.

## Texto

- [x] Nenhuma página traz conteúdo inventado: as seções futuras dizem o que vem e quando.
- [x] A frase do início foi aprovada pela Nikolly, junto com as capturas em que ela aparece. Pode ser trocada a qualquer momento em `src/pages/index.astro` e `src/pages/sobre/index.astro`.

## Registro

- 09/12/2026: as capturas mostraram palavras grudadas no rodapé ("SDD.Veja", "2026Nikolly"). O Astro descarta a quebra de linha entre um texto e uma tag e entre duas expressões. Corrigido com `{' '}` explícito, e o `espacos.spec.ts` passou a procurar esse defeito em todas as rotas.
- 09/12/2026: `BASE=/blog/` conferido no build: os 79 caminhos internos (links, favicon e as 12 URLs de fonte) começam em `/blog/`.

## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 1 está marcada como concluída no `roadmap.md`.
- `phase-1-identidade` foi mesclada em `main`.
