# Fase 6 — Aprofundamento · Validação

A fase pode ser mesclada em `main` quando todos os itens abaixo passarem e a Nikolly aprovar os textos.

## Automática

| Comando                     | Precisa                                                                                       |
| --------------------------- | --------------------------------------------------------------------------------------------- |
| `npm run check`             | Terminar sem erros de tipo                                                                    |
| `npm test`                  | Passar os testes anteriores, a demo (4/5 e 5/5) e todos os trechos dos posts novos            |
| `npm run test:e2e`          | Passar todos, com o início mostrando três posts e as rotas novas nos testes de rota e espaços |
| `npm run build`             | Gerar as páginas dos sete posts novos e continuar sem gerar o rascunho do Atlas               |
| `BASE=/blog/ npm run build` | Todo link interno começa com `/blog/`                                                         |
| `npx prettier --check .`    | Não apontar arquivos fora do padrão                                                           |

## Manual

- [ ] `npm run conferir-links`: todos respondem, exceto os que pedem login ou verificação anti-robô (registrados). _(Todas as fontes externas responderam 200. Faltam os arquivos novos do próprio repositório `blog`, que só existem no GitHub depois do `push`, e SSRN e LinkedIn, abertos pela Nikolly.)_
- [ ] `npm run conferir-trechos`: todos os trechos idênticos ao GitHub (depois do `push`).
- [x] Cada post lido no navegador em 1440 px e 390 px, sem texto cortado nem tabela empurrando a página. _(Nenhuma das 11 rotas novas ou alteradas passa de 390 px de largura.)_

## Texto

- [x] Toda afirmação de terceiro confere com as notas de origem. _(Conferida pela IA contra as notas de `analise/fontes/` e o dossiê; a leitura da Nikolly é o item abaixo.)_
- [x] Nenhuma experiência pessoal da Nikolly foi inventada. _(As histórias deste blog vêm dos registros das validações; a página Sobre usa só a trajetória do portfólio.)_
- [ ] A Nikolly revisou e aprovou os sete posts.

## Registro

**11/12/2026 — feita pela IA, com autorização da Nikolly para ajustar o necessário**

- `astro check` 0 erros; Vitest 103/103; Playwright 119/119 (118 + 1 corrigido, abaixo); Prettier limpo; `npm run build` e `BASE=/blog/ npm run build` gerando os oito posts, sem nenhum link interno fora de `/blog/`.
- **Prettier mexia nos trechos dos posts novos.** Ao formatar o Markdown, ele reformata o código dentro dos blocos (aspas, tabelas) e seis trechos deixaram de bater com os arquivos. O teste de trechos pegou; os blocos afetados ganharam `<!-- prettier-ignore -->` e voltaram ao texto exato.
- **Espaço antes dos links na página Sobre.** O teste de espaços apontou "estão no|repositório" e "leia|a palestra em texto": o mesmo apagamento de quebra de linha da Fase 3. Corrigido com `{' '}`.
- **Uma afirmação saiu antes do commit.** O rascunho do post das Fases 2 a 5 contava um defeito no menu do portfólio que não tem registro em nenhuma validação. O parágrafo foi retirado.
- Os sete posts têm a mesma data; a hora no `data` só ordena a lista (a data mostrada é 11/12/2026).

## Definição de pronto

- Todos os itens acima marcados, ou registrados com motivo.
- A Fase 6 marcada como concluída no `roadmap.md`.
- `phase-6-aprofundamento` mesclada em `main` pela Nikolly.
