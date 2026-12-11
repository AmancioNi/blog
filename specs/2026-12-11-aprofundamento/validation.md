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

- [ ] `npm run conferir-links`: todos respondem, exceto os que pedem login ou verificação anti-robô (registrados).
- [ ] `npm run conferir-trechos`: todos os trechos idênticos ao GitHub (depois do `push`).
- [ ] Cada post lido no navegador em 1440 px e 390 px, sem texto cortado nem tabela empurrando a página.

## Texto

- [ ] Toda afirmação de terceiro confere com as notas de origem.
- [ ] Nenhuma experiência pessoal da Nikolly foi inventada.
- [ ] A Nikolly revisou e aprovou os sete posts.

## Registro

## Definição de pronto

- Todos os itens acima marcados, ou registrados com motivo.
- A Fase 6 marcada como concluída no `roadmap.md`.
- `phase-6-aprofundamento` mesclada em `main` pela Nikolly.
