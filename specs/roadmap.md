# Roadmap

As fases são pequenas de propósito. Cada uma ganha uma spec própria (`requirements.md`, `plan.md`, `validation.md`) antes de ser desenvolvida e é entregue numa branch `phase-N-nome`.

**Meta:** as Fases 0 a 3 prontas até sexta, 11/12/2026, para o QR code da palestra no sábado. As Fases 4 e 5 podem vir depois.

### Fase 0 — Fundação · concluída em 09/12/2026

Spec: [`2026-12-09-fundacao/`](2026-12-09-fundacao/)

- Projeto Astro + TypeScript, Vitest, Playwright e Prettier
- Página inicial mínima com o nome "Nikolly Amancio"
- Workflow do GitHub Pages pronto (a primeira publicação é feita pela Nikolly)

**Pronto quando:** `npm run dev`, `npm test`, `npm run test:e2e` e `npm run build` funcionam.

### Fase 1 — Identidade e casca · concluída em 09/12/2026

Spec: [`2026-12-09-identidade-e-casca/`](2026-12-09-identidade-e-casca/)

- Tokens da identidade namancio, as quatro fontes pelo npm, contraste das cores de texto conferido por teste
- Layout base: cabeçalho com a assinatura "namancio", menu (Início, Posts, Projetos, Série, Palestras, Sobre), rodapé
- Home, foco visível, HTML semântico, menu no celular

**Pronto quando:** todas as rotas existem com a identidade aplicada e os testes de contraste, teclado e celular passam.

### Fase 2 — Posts · concluída em 09/12/2026 (falta abrir os links dos trechos no GitHub, na Fase 5)

Spec: [`2026-12-09-posts/`](2026-12-09-posts/)

- Coleção de posts com schema, lista por data, página do post com tempo de leitura e tags
- Bloco de código com destaque e um componente "trecho de spec" que mostra o arquivo de origem com link

**Pronto quando:** um post de exemplo aparece na lista e na própria página, e um rascunho não entra no build.

### Fase 3 — Projetos, série e palestra · concluída em 09/12/2026 (falta abrir à mão os links do SSRN e do LinkedIn, na Fase 5)

Spec: [`2026-12-09-projetos-serie-palestra/`](2026-12-09-projetos-serie-palestra/)

- Página do projeto **Atlas de Dados**: missão, roadmap e uma fase completa (requisitos → plano → validação), com links para o GitHub
- Página da série com o E1 e os demais como "em breve"
- Página da palestra com o PDF dos slides e as fontes

**Pronto quando:** as três páginas estão no ar localmente e os links externos foram conferidos.

### Fase 4 — Primeiro post

- "Como construí o Atlas de Dados com SDD", escrito pela Nikolly (a IA pode rascunhar a partir do repositório; ela revisa e decide o que publicar)

### Revisão de segurança · antes da Fase 5 · feita em 10/12/2026, aguardando aprovação (faltam os itens de conta da Nikolly)

Spec: [`2026-12-09-revisao-de-seguranca/`](2026-12-09-revisao-de-seguranca/)

Pedida pela Nikolly em 09/12/2026. Ganha spec própria, e a Fase 5 só começa com ela aprovada. Vale para os três sites que vão ao ar: o blog, o portfólio e o Atlas de Dados.

- **Ferramentas:** skills de `secureIO-GmbH/security-skills` e `trailofbits/skills`, indicadas pela Nikolly, e o `/security-review` do Claude Code, sobre cada um dos três repositórios
- **Página fora do ar:** o GitHub Pages serve arquivos estáticos pela infraestrutura do próprio GitHub. Não há servidor nosso para sobrecarregar, e não temos como pôr limite de acessos ou firewall na frente. Por isso a revisão olha o que está ao nosso alcance:
  - **Contas:** autenticação em dois fatores no GitHub e na Hostinger. Quem entra na conta derruba ou troca o site
  - **Domínio:** domínio verificado no GitHub (evita que outra pessoa o tome) e bloqueio de transferência na Hostinger, se houver
  - **Publicação:** o `pages.yml` com permissões mínimas e ações fixadas; proteção da branch `main`; nenhum segredo no repositório
  - **Dependências:** `npm audit` e alertas do Dependabot
  - **Página:** nada de terceiros carregado (já testado na Fase 3), links externos com `https://`, política de conteúdo (CSP) por `<meta>`, já que o Pages não deixa configurar cabeçalhos

**Pronto quando:** os três repositórios passaram pela revisão, e cada achado foi corrigido ou registrado com o motivo.

### Fase 5 — Publicação · no ar desde 10/12/2026 (faltam itens de conta da Nikolly, ver a validação)

Spec: [`2026-12-10-publicacao/`](2026-12-10-publicacao/)

- Blog em `namancio.com.br/blog/` e portfólio em `namancio.com.br` (ver [tech stack](tech-stack.md#endereço-e-domínio))
- No blog: `SITE.repositorio` apontando para o repositório `blog`, endereço público `https://namancio.com.br` e link para o portfólio no rodapé
- No ar só o portfólio, o blog e o Atlas de Dados (`namancio.com.br/atlas-dados/`). **Feito pela Nikolly antes do domínio:** desligar o Pages dos outros cinco repositórios (ver tech stack)
- **Feito pela Nikolly:** criar os repositórios `AmancioNi.github.io` (portfólio) e `blog`, verificar o domínio no GitHub, configurar o DNS na Hostinger, escolher o domínio no Pages do portfólio e ligar o HTTPS
- Abrir os links dos trechos de spec no GitHub (pendente da Fase 2) e os do SSRN e do LinkedIn (pendentes da Fase 3)
- Decidir se os slides da palestra vão ao ar antes ou depois de 12/12
- QR code para o último slide da palestra, apontando para `namancio.com.br/blog/`

### Fase 6 — Aprofundamento · feita em 11/12/2026, aguardando a revisão da Nikolly

Spec: [`2026-12-11-aprofundamento/`](2026-12-11-aprofundamento/)

Pedida pela Nikolly em 11/12/2026: o conteúdo estava raso. A fase aprofunda o blog com as fontes da palestra.

- Sete posts: a palestra em texto, o que o modelo vê, SDD sem cerimônia, harness engineering, até onde delegar, as Fases 2 a 5 deste blog e um glossário
- A demo das reservas no repositório (`exemplos/reserva-de-salas/`), conferida por teste
- Início com os três posts recentes; palestra, série e sobre apontando para os posts; fontes novas na página da palestra

**Pronto quando:** os testes passam e a Nikolly aprovou os textos.
