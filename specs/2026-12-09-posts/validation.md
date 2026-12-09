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

- [x] Em `npm run dev`, o rascunho aparece na lista com o selo "Rascunho". (Conferido por requisição ao servidor de desenvolvimento: lista com o selo, página do rascunho com status 200, início sem o rascunho.)
- [x] Capturas da lista e do post de exemplo, em 1440 px e em 390 px, mostradas à Nikolly.
- [x] O bloco de código é legível no celular, sem empurrar a página. (Trechos em prosa quebram a linha; a tabela rola por dentro. Coberto pelo `posts.spec.ts`.)
- [ ] Os links dos trechos de spec abrem o arquivo e as linhas certas no GitHub. Até o repositório existir, só a URL gerada foi conferida (testes de unidade e de ponta a ponta). Fica para a Fase 5.

## Texto

- [x] O post de exemplo só afirma o que está nas specs e no histórico do Git deste repositório. As duas frases de experiência pessoal ("eu tenho mais de um" portfólio e "só percebi quando vi o favicon") foram confirmadas pela Nikolly.
- [x] A Nikolly revisou o texto do post de exemplo, que fala em primeira pessoa. (Aprovado em 09/12/2026.)

## Registro

- 09/12/2026: o tempo de leitura conta 4 min para o post de exemplo, sem os blocos de código.
- 09/12/2026: um post sem `data` faz o build falhar com `InvalidContentEntryDataError`, apontando o arquivo e o campo.
- 09/12/2026: as capturas mostraram trechos de spec em prosa cortados à direita, obrigando a rolar de lado para ler uma frase. O transformer passou a marcar trechos sem tabela com a classe `quebrar`, que quebra a linha; tabelas continuam rolando para manter as colunas alinhadas.
- 09/12/2026: o cache de conteúdo do Astro (`.astro/` e `node_modules/.astro/`) guarda o Markdown já renderizado e não percebe mudança no transformer do Shiki. Depois de mexer em `astro.config.mjs` ou em `src/lib/trecho-spec.ts`, apagar as duas pastas antes do build. O CI não é afetado, porque começa sem cache.
- 09/12/2026: além do que a spec pedia, `trechos-dos-posts.test.ts` confere que cada trecho citado num post é idêntico às linhas do arquivo de verdade. Conferido alterando um número do post de propósito: o teste falhou no trecho certo.
- 09/12/2026: dentro de um post, o item "Posts" do menu fica marcado com `aria-current="true"` (seção atual); a página exata continua com `aria-current="page"`.

## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 2 está marcada como concluída no `roadmap.md`.
- `phase-2-posts` foi mesclada em `main`.
