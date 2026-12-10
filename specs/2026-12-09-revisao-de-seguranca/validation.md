# Revisão de segurança · Validação

A revisão pode ser mesclada em `main`, e a Fase 5 pode começar, quando todos os itens abaixo passarem.

## Blog

- [x] `security-audit full` rodou; achados críticos e altos corrigidos; os demais corrigidos ou registrados com o motivo.
- [x] `supply-chain-risk-auditor`: nenhum alerta aberto sem decisão registrada.
- [x] Nenhum segredo no código nem no histórico do Git (trufflehog).
- [x] `pages.yml`: ações fixadas por SHA; permissões só onde são usadas.
- [x] CSP por `<meta>` em todas as páginas, e os testes de ponta a ponta continuam passando com ela.
- [x] `/security-review` sem achado aberto. _(O comando não rodou porque a sessão estava fora do repositório; a revisão do diff foi feita à mão, ver Registro.)_
- [x] Os relatórios ficaram fora do Git (`security-audit/` no `.gitignore`).

## Portfólio e Atlas

- [x] Varredura do portfólio feita; lista de achados entregue à Nikolly.
- [x] Varredura do Atlas feita, incluindo o histórico; lista de achados entregue à Nikolly.

## Contas (Nikolly)

- [ ] Dois fatores no GitHub.
- [ ] Dois fatores no Registro.br; bloqueio de transferência, se houver.
- [ ] Domínio verificado no GitHub.
- [ ] Pages desligado em `pocs-oracle`, `pokedex.github.io`, `Curriculo-Online`, `amour-beauty-store` e `Lanpage-Instagram-`.
- [ ] Dependabot, varredura de segredos e proteção da `main` ligados nos repositórios públicos.

## Riscos aceitos

- **Excesso de acessos:** a proteção é da infraestrutura do GitHub Pages; não há o que configurar do nosso lado.
- **`css-what` 7.0.0** (3 alertas médios, via `astro` → `svgo`): só roda no build, sobre CSS do próprio repositório. Sai quando o Astro atualizar o `svgo`; o Dependabot avisa.
- **Clickjacking:** `frame-ancestors` não funciona por `<meta>` e o Pages não aceita cabeçalhos. Nenhuma página tem ação que valha a pena enganar.
- **`style-src 'unsafe-inline'`:** o Astro e o Shiki geram `style="..."`. Sem conteúdo de visitante, não há como injetar estilo.

## Registro

Varredura em 10/12/2026, num clone do repositório dentro do WSL (em `/mnt/c` o semgrep e o trivy levavam mais de 10 minutos). Nada saiu da máquina além das consultas a registros públicos de pacotes: semgrep com `--metrics=off` e conjuntos de regras explícitos; trufflehog com `--no-verification`.

**Blog**

| Ferramenta                                                                | Resultado                                                                             | Decisão                                                                                                               |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| semgrep (`p/javascript`, `p/typescript`, `p/secrets`, `p/github-actions`) | 4× `github-actions-mutable-action-tag` em `pages.yml`                                 | Corrigido: ações fixadas por SHA (versões 4.4.0, 4.4.0, 3.0.1, 4.0.5, as mais novas das versões principais já em uso) |
| trufflehog, arquivos e histórico                                          | 0                                                                                     | —                                                                                                                     |
| trivy, dependências de produção                                           | 0                                                                                     | —                                                                                                                     |
| trivy, com dependências de build                                          | `css-what` 7.0.0, 3 médios                                                            | Risco aceito (acima)                                                                                                  |
| trivy config                                                              | 0                                                                                     | —                                                                                                                     |
| supply-chain-risk-auditor                                                 | 0 alertas nas 14 diretas; `css-what` nas transitivas; `@types/*` com um só publicador | `@types/*` é o DefinitelyTyped, só no build: aceito                                                                   |
| check_readiness (open-sourcing)                                           | Faltavam política de segurança e atualização automática                               | `SECURITY.md` e `.github/dependabot.yml` criados. Licença fica para a Nikolly decidir                                 |
| Revisão do diff à mão                                                     | Sem achados                                                                           | —                                                                                                                     |

Também foi feito:

- O workflow passou a ter `permissions: {}` no topo: `contents: read` vai só para o build e `pages`/`id-token` só para o deploy. O checkout roda com `persist-credentials: false`.
- A CSP vale só no build, porque o servidor de desenvolvimento injeta scripts inline. Para não precisar liberar script inline, o `assetsInlineLimit: 0` tira do HTML o script do menu.
- O novo `tests/e2e/seguranca.spec.ts` confere a CSP em todas as rotas, a ausência de script inline e de violação no console, e o menu do celular funcionando.
- Resultado dos testes: Vitest 80/80, Playwright 73/73.
- As ações têm versões principais mais novas (checkout v7, setup-node v7, upload-pages-artifact v5, deploy-pages v5). A troca de versão principal fica para um PR do Dependabot, com testes.

**Portfólio** (cópia de `sites_ai/namancio/site/`; nada foi alterado no original)

| Achado                                                 | Risco                                                                       | Sugestão para a Nikolly                                                   |
| ------------------------------------------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| semgrep, trufflehog, trivy                             | 0 achados                                                                   | —                                                                         |
| `three.min.js` r128 carregado do cdnjs sem `integrity` | Se o arquivo no CDN for trocado, o código novo roda no site                 | Copiar o arquivo para a pasta do site, ou pôr `integrity` + `crossorigin` |
| Google Fonts carregadas do Google                      | Privacidade (o IP do visitante vai para o Google) e mais um terceiro        | Servir as fontes do próprio site, como o blog faz                         |
| E-mail em `config.js` e envio pelo FormSubmit          | O e-mail fica legível no código; o FormSubmit recebe os dados do formulário | Já previsto no próprio `config.js`: usar a chave do Web3Forms             |
| Sem CSP                                                | Nenhuma barreira se algum script for trocado                                | Possível depois dos dois itens acima                                      |
| Script inline (tela de carregamento)                   | Só importa se houver CSP                                                    | —                                                                         |
| Fora do Git                                            | Não há histórico para varrer                                                | —                                                                         |

**Atlas** (clone de `AmancioNi/atlas-dados`, 1 commit; nada foi enviado ao repositório)

| Achado                                                           | Risco                                                                            | Sugestão                                                                                 |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| trufflehog, arquivos e histórico; trivy                          | 0 achados                                                                        | —                                                                                        |
| supply-chain-risk-auditor                                        | 0 alertas em 11 diretas e 94 transitivas                                         | —                                                                                        |
| 4× ação por tag em `pages.yml` e permissões no nível do workflow | Mesmo do blog                                                                    | Aplicar a mesma correção do blog (SHA, permissões por job, `persist-credentials: false`) |
| 2× `insertAdjacentHTML` em `archive/*/explore.js`                | Falso positivo: o HTML é texto fixo do próprio arquivo, sem entrada de visitante | —                                                                                        |
| 4 erros de leitura do semgrep em `archive/`                      | Arquivos minificados de versões antigas                                          | —                                                                                        |
| Sem `SECURITY.md` e sem Dependabot                               | —                                                                                | Igual ao blog                                                                            |

## Definição de pronto

- Todos os itens acima marcados, ou registrados com motivo.
- A revisão está marcada como concluída no `roadmap.md`.
- `revisao-de-seguranca` foi mesclada em `main`.
