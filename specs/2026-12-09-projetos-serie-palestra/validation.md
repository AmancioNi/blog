# Fase 3 — Projetos, série e palestra · Validação

A fase pode ser mesclada em `main` quando todos os itens abaixo passarem.

## Automática

| Comando                     | Precisa                                                                                                              |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `npm run check`             | Terminar sem erros de tipo                                                                                           |
| `npm test`                  | Passar série, palestras (links `https://`, PDF presente), contraste do fundo escuro e os testes das fases anteriores |
| `npm run test:e2e`          | Passar projetos, série, palestra, nenhum recurso de outro domínio, e as rotas novas nos testes das fases anteriores  |
| `npm run build`             | Gerar a lista e a página do Atlas, a série e a palestra, com o PDF em `dist/palestras/`                              |
| `BASE=/blog/ npm run build` | Links internos e o link do PDF começam em `/blog/`                                                                   |
| `npx prettier --check .`    | Não apontar arquivos fora do padrão                                                                                  |

## Manual (com internet)

- [ ] `npm run conferir-trechos`: todos os trechos do Atlas são idênticos às linhas do repositório `atlas-dados`.
- [ ] `npm run conferir-links`: todos os links externos (série, fontes, repositórios) respondem; os que não responderem são listados e resolvidos.
- [ ] Capturas da lista de projetos, da página do Atlas, da série e da palestra, em 1440 px e 390 px, mostradas à Nikolly.
- [ ] O PDF abre no navegador e tem as 34 páginas.

## Texto

- [ ] A página do Atlas só cita trechos aprovados pela Nikolly (ver "Em aberto" nos requisitos).
- [ ] Nenhuma fonte tem URL inventada: toda URL veio do `SOURCES.md`, de `fontes_complementares.md` ou da Nikolly.
- [ ] A Nikolly decidiu se os slides vão ao ar antes ou depois da palestra.

## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 3 está marcada como concluída no `roadmap.md`.
- `phase-3-projetos-serie-palestra` foi mesclada em `main`.
