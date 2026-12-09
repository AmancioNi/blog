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

- [x] `npm run conferir-trechos`: todos os trechos do Atlas são idênticos às linhas do repositório `atlas-dados` (7 de 7 em 09/12/2026).
- [ ] `npm run conferir-links`: todos os links externos (série, fontes, repositórios) respondem; os que não responderem são listados e resolvidos. Em 09/12/2026: 20 de 26 responderam. Os outros seis: quatro do repositório `blog-nikolly`, que só existe na Fase 5; SSRN (403) e LinkedIn (999), que recusam acesso automático e precisam ser abertos à mão.
- [ ] Capturas da lista de projetos, da página do Atlas, da série e da palestra, em 1440 px e 390 px, mostradas à Nikolly. Feitas em 09/12/2026: série em 1440 px; palestra e Atlas em 375 px. Faltam a lista de projetos e as demais larguras.
- [ ] O PDF abre no navegador e tem as 34 páginas. A estrutura do arquivo tem 34 páginas; falta abrir no navegador.

## Texto

- [ ] A página do Atlas só cita trechos aprovados pela Nikolly (ver "Em aberto" nos requisitos).
- [ ] Nenhuma fonte tem URL inventada: toda URL veio do `SOURCES.md`, de `fontes_complementares.md` ou da Nikolly.
- [ ] A Nikolly decidiu se os slides vão ao ar antes ou depois da palestra.

## Registro

- **09/12/2026, automática:** `check` sem erros; 76 testes de unidade; 64 de ponta a ponta; build com 9 páginas; `BASE=/blog/` com 96 caminhos internos prefixados e nenhum fora; Prettier sem apontamentos.
- **Publicação limitada (09/12/2026):** a Nikolly decidiu publicar só o portfólio, o blog e o Atlas. Registrado na tech stack e no roadmap.
- **Prettier mexia nos trechos de outro repositório.** Ele realinha tabelas dentro de blocos `md`, e os trechos do Atlas deixaram de bater com o original. `src/content/projetos/` saiu da formatação automática (`.prettierignore`). Os trechos deste repositório não sofrem com isso, porque os arquivos de origem já seguem o Prettier.
- **Espaço antes do selo das fontes.** O teste de espaços apontou "jun. 2026Palestra de fornecedor": o Astro apagou a quebra de linha entre a data e o selo. Corrigido com `{' '}`.
- **"O que a validação pegou" não entrou na página do Atlas.** O repositório público do Atlas tem um só commit, sem o histórico das correções. A página diz o que a validação confere, sem afirmar o que ela encontrou.
- **URL derivada:** o link do arXiv (`https://arxiv.org/abs/2602.00180`) foi montado a partir do identificador `arXiv:2602.00180` do `SOURCES.md`, e o `conferir-links` confirmou que ele responde.
- **Nomes do inventário:** as autorias seguem o inventário ("Trivedy"; "Osmani, Saboo e Kartakis"), sem completar nomes que ele não traz.

## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 3 está marcada como concluída no `roadmap.md`.
- `phase-3-projetos-serie-palestra` foi mesclada em `main`.
