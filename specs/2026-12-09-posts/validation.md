# Fase 2 — Posts · Validação

A fase pode ser mesclada em `main` quando todos os itens abaixo passarem.

## Automática

| Comando                     | Precisa                                                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `npm run check`             | Terminar sem erros de tipo                                                                                          |
| `npm test`                  | Passar datas, tempo de leitura sem código, ordenação, rascunhos, contraste do tema de código e trecho de spec       |
| `npm run test:e2e`          | Passar lista, página do post, trecho de spec, início com o post mais recente, e as rotas novas nos testes da Fase 1 |
| `npm run build`             | Gerar a página do post de exemplo e **não** gerar a do rascunho                                                     |
| `BASE=/blog/ npm run build` | Links da lista, do post e do início começam em `/blog/`; links do trecho de spec continuam apontando para o GitHub  |
| `npx prettier --check .`    | Não apontar arquivos fora do padrão                                                                                 |
| Post com campo faltando     | Um post temporário sem `data` faz o build falhar com mensagem clara (conferido e desfeito, não fica no repositório) |

## Manual

- [ ] Em `npm run dev`, o rascunho aparece na lista com o selo "Rascunho".
- [ ] Capturas da lista e do post de exemplo, em 1440 px e em 390 px, mostradas à Nikolly.
- [ ] O bloco de código é legível no celular: rola na horizontal dentro do bloco, sem empurrar a página.
- [ ] Os links dos trechos de spec abrem o arquivo e as linhas certas no GitHub (depois que o repositório existir; até lá, conferir a URL gerada).

## Texto

- [ ] O post de exemplo só afirma o que está nas specs e no histórico do Git deste repositório.
- [ ] A Nikolly revisou o texto do post de exemplo, que fala em primeira pessoa.

## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 2 está marcada como concluída no `roadmap.md`.
- `phase-2-posts` foi mesclada em `main`.
