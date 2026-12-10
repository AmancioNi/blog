# Revisão de segurança · Plano

## 1. Preparar

1.1. Branch `revisao-de-seguranca` a partir de `main`; commit desta spec.
1.2. `security-audit/` no `.gitignore` do blog.
1.3. Baixar os dois repositórios de skills para a pasta temporária e ler por inteiro os `SKILL.md` e scripts que serão usados. Anotar na `validation.md` qualquer passo que envie dados para fora da máquina.
1.4. Com autorização da Nikolly: copiar as skills escolhidas para `~/.claude/skills/` e obter `semgrep`, `trufflehog`, `trivy` e `uv` (imagens Docker oficiais ou instaladores oficiais).

## 2. Blog

2.1. `/security-audit full` no blog: relatório de varredura, modelo de ameaças e revisão OWASP.
2.2. `supply-chain-risk-auditor` sobre o `package-lock.json`.
2.3. Parte de segredos e licença do `open-sourcing`: o repositório tem licença? Algum segredo no histórico?
2.4. Corrigir o que for do blog. Já previstos: fixar as ações do `pages.yml` por SHA; CSP por `<meta>` no `Base.astro`, com teste de ponta a ponta que confere que nenhuma página quebra com ela.
2.5. `/security-review` na branch, depois das correções.
2.6. Commit por grupo de correção.

## 3. Portfólio

3.1. Mesma varredura sobre `sites_ai/namancio/site/` (sem histórico, porque ainda não há Git).
3.2. Achados viram uma lista para quando o repositório `AmancioNi.github.io` for criado. Nada é alterado no portfólio sem a Nikolly.

## 4. Atlas de Dados

4.1. Clonar `AmancioNi/atlas-dados` na pasta temporária e rodar a mesma varredura, incluindo o histórico do Git.
4.2. Achados viram uma lista para a Nikolly decidir. O repositório remoto não é alterado nesta revisão.

## 5. Contas (feito pela Nikolly, com a lista)

5.1. Dois fatores no GitHub e no Registro.br.
5.2. Domínio verificado no GitHub antes de configurar o DNS.
5.3. Pages desligado nos cinco repositórios que não vão ao ar.
5.4. Em cada repositório público: alertas do Dependabot, varredura de segredos com proteção de push e proteção da branch `main`.

## 6. Fechar

6.1. Preencher a `validation.md` com o resumo de cada relatório e o destino de cada achado.
6.2. Marcar a revisão como concluída no roadmap e mesclar em `main` depois da aprovação da Nikolly.
