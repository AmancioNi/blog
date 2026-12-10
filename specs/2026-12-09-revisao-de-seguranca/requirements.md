# Revisão de segurança · Requisitos

Revisão pedida pela Nikolly em 09/12/2026, entre a Fase 3 e a Fase 5 do [roadmap](../roadmap.md). A Fase 5 (publicação) só começa com esta revisão aprovada.

Branch: `revisao-de-seguranca`.

## Objetivo

Antes de pôr três sites no domínio `namancio.com.br`, saber o que pode tirá-los do ar, trocar o conteúdo deles ou vazar algo, e corrigir ou registrar cada achado.

## O que é revisado

| Site           | Repositório                            | Onde está hoje                                      |
| -------------- | -------------------------------------- | --------------------------------------------------- |
| Blog           | `blog` (hoje `blog-nikolly`, só local) | `C:\Users\nikol\projetos\blog-nikolly`              |
| Portfólio      | `AmancioNi.github.io` (a criar)        | `sites_ai/namancio/site/`, ainda fora do Git        |
| Atlas de Dados | `AmancioNi/atlas-dados` (público)      | GitHub; a revisão lê um clone, sem alterar o remoto |

## "Ninguém derrubar a página": o que é possível

Os três sites são arquivos estáticos servidos pelo GitHub Pages. Não há servidor nosso, banco de dados nem formulário. Isso define o que esta revisão cobre:

| Ameaça                                       | De quem é a proteção                     | O que fazemos                                                                                                                   |
| -------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Excesso de acessos (DoS)                     | Do GitHub: a infraestrutura do Pages     | Nada a configurar. O Pages não permite firewall, limite de acessos nem CDN própria na frente. Fica registrado como risco aceito |
| Alguém entrar na conta do GitHub             | Da Nikolly                               | Autenticação em dois fatores, conferida por ela                                                                                 |
| Alguém entrar na conta da Hostinger          | Da Nikolly                               | Autenticação em dois fatores e bloqueio de transferência do domínio, se a Hostinger oferecer                                    |
| Alguém publicar no domínio (domain takeover) | Da Nikolly, com a configuração do GitHub | Domínio verificado na conta do GitHub, como recomenda a documentação ([tech stack](../tech-stack.md#endereço-e-domínio))        |
| Código malicioso entrar pelo build           | Nossa                                    | Dependências auditadas, ações do GitHub Actions fixadas por commit, permissões mínimas, `npm ci` com lockfile                   |
| Segredo publicado sem querer                 | Nossa                                    | Varredura de segredos no código e no histórico do Git, antes de os repositórios ficarem públicos                                |
| Página adulterada no navegador (XSS)         | Nossa                                    | Nenhum script de terceiros (já testado), conteúdo sem entrada de usuário, política de conteúdo (CSP) por `<meta>`               |

## Ferramentas

| Ferramenta                                                                             | De onde                                    | Licença      | Para quê                                                                                                    |
| -------------------------------------------------------------------------------------- | ------------------------------------------ | ------------ | ----------------------------------------------------------------------------------------------------------- |
| Skill `security-audit` (roda `security-scan`, `threat-model` e `security-arch-review`) | `github.com/secureIO-GmbH/security-skills` | MIT          | Varredura (SAST, segredos, dependências), modelo de ameaças STRIDE e revisão pelos OWASP Proactive Controls |
| Skill `supply-chain-risk-auditor`                                                      | `github.com/trailofbits/skills`            | CC-BY-SA-4.0 | Risco das dependências npm: alertas, projetos abandonados, scripts de instalação                            |
| Skill `open-sourcing`, só a parte de segredos e licença                                | `github.com/trailofbits/skills`            | CC-BY-SA-4.0 | Preparar um repositório para ficar público                                                                  |
| `/security-review`                                                                     | Embutido no Claude Code                    | —            | Revisão de segurança das mudanças da branch                                                                 |

A skill `agentic-actions-auditor` (Trail of Bits) fica de fora: ela audita workflows que chamam agentes de IA, e o `pages.yml` não chama nenhum. Se o Atlas tiver um workflow assim, ela entra.

**O que as skills precisam instalado** (todos gratuitos e de código aberto; nenhum está instalado hoje):

| Programa     | Usado por                      |
| ------------ | ------------------------------ |
| `semgrep`    | `security-scan` (SAST)         |
| `trufflehog` | `security-scan` (segredos)     |
| `trivy`      | `security-scan` (dependências) |
| `uv`         | `supply-chain-risk-auditor`    |

**Instalação só com autorização da Nikolly**, programa por programa, com nome, origem e tamanho. O Docker já está instalado, então os scanners podem rodar pelas imagens oficiais, sem instalar nada no sistema. Antes de usar, as skills são lidas por inteiro: são instruções de terceiros, e os scripts delas só rodam depois dessa leitura.

## Decisões

| Decisão                  | Escolha                                                                    | Por quê                                                                                                                |
| ------------------------ | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Onde as skills ficam     | Na pasta de skills do usuário (`~/.claude/skills/`), fora dos repositórios | Os três repositórios serão públicos; as skills da Trail of Bits são CC-BY-SA e mudariam a licença do que fosse copiado |
| Onde ficam os relatórios | `security-audit/`, no `.gitignore` até os achados serem resolvidos         | Relatório com falha aberta num repositório público ensina a explorar a falha. O resumo vai para a `validation.md`      |
| Achados                  | Cada um é corrigido ou registrado com o motivo para não corrigir           | Ferramenta automática dá falso positivo; o que fica sem correção precisa de justificativa escrita                      |
| Ações do GitHub Actions  | Fixadas por SHA do commit, com a versão em comentário                      | Uma tag como `@v4` pode ser movida por quem controla a ação; um SHA não                                                |
| CSP                      | Por `<meta http-equiv>` no layout                                          | O Pages não deixa configurar cabeçalhos HTTP                                                                           |

## Não inclui

- Teste de invasão nos sites no ar
- Proteção contra excesso de acessos (é do GitHub; ver acima)
- Mudanças no portfólio além do necessário para corrigir achados

## Em aberto

- **Prazo.** A palestra é no sábado (12/12) e a Fase 5 precisa estar no ar até sexta. Se a revisão completa não couber, proposta: blog e portfólio inteiros antes de sexta; o Atlas, que já está público, logo depois.
- **Portfólio fora do Git.** A varredura do histórico só vale depois que a pasta `site/` virar repositório.
