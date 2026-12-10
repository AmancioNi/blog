# Revisão de segurança · Validação

A revisão pode ser mesclada em `main`, e a Fase 5 pode começar, quando todos os itens abaixo passarem.

## Blog

- [ ] `security-audit full` rodou; achados críticos e altos corrigidos; os demais corrigidos ou registrados com o motivo.
- [ ] `supply-chain-risk-auditor`: nenhum alerta aberto sem decisão registrada.
- [ ] Nenhum segredo no código nem no histórico do Git (trufflehog).
- [ ] `pages.yml`: ações fixadas por SHA; permissões só onde são usadas.
- [ ] CSP por `<meta>` em todas as páginas, e os testes de ponta a ponta continuam passando com ela.
- [ ] `/security-review` sem achado aberto.
- [ ] Os relatórios ficaram fora do Git (`security-audit/` no `.gitignore`).

## Portfólio e Atlas

- [ ] Varredura do portfólio feita; lista de achados entregue à Nikolly.
- [ ] Varredura do Atlas feita, incluindo o histórico; lista de achados entregue à Nikolly.

## Contas (Nikolly)

- [ ] Dois fatores no GitHub.
- [ ] Dois fatores no Registro.br; bloqueio de transferência, se houver.
- [ ] Domínio verificado no GitHub.
- [ ] Pages desligado em `pocs-oracle`, `pokedex.github.io`, `Curriculo-Online`, `amour-beauty-store` e `Lanpage-Instagram-`.
- [ ] Dependabot, varredura de segredos e proteção da `main` ligados nos repositórios públicos.

## Riscos aceitos

- **Excesso de acessos:** a proteção é da infraestrutura do GitHub Pages; não há o que configurar do nosso lado.

## Registro

_(preenchido durante a revisão)_

## Definição de pronto

- Todos os itens acima marcados, ou registrados com motivo.
- A revisão está marcada como concluída no `roadmap.md`.
- `revisao-de-seguranca` foi mesclada em `main`.
