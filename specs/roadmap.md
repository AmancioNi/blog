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

### Fase 3 — Projetos, série e palestra · em especificação

Spec: [`2026-12-09-projetos-serie-palestra/`](2026-12-09-projetos-serie-palestra/)

- Página do projeto **Atlas de Dados**: missão, roadmap e uma fase completa (requisitos → plano → validação), com links para o GitHub
- Página da série com o E1 e os demais como "em breve"
- Página da palestra com o PDF dos slides e as fontes

**Pronto quando:** as três páginas estão no ar localmente e os links externos foram conferidos.

### Fase 4 — Primeiro post

- "Como construí o Atlas de Dados com SDD", escrito pela Nikolly (a IA pode rascunhar a partir do repositório; ela revisa e decide o que publicar)

### Fase 5 — Publicação

- Blog em `namancio.com.br/blog/` e portfólio em `namancio.com.br` (ver [tech stack](tech-stack.md#endereço-e-domínio))
- No blog: `SITE.repositorio` apontando para o repositório `blog`, endereço público `https://namancio.com.br` e link para o portfólio no rodapé
- No ar só o portfólio, o blog e o Atlas de Dados (`namancio.com.br/atlas-dados/`). **Feito pela Nikolly antes do domínio:** desligar o Pages dos outros cinco repositórios (ver tech stack)
- **Feito pela Nikolly:** criar os repositórios `AmancioNi.github.io` (portfólio) e `blog`, verificar o domínio no GitHub, configurar o DNS no Registro.br, escolher o domínio no Pages do portfólio e ligar o HTTPS
- Abrir os links dos trechos de spec no GitHub (pendente da Fase 2)
- QR code para o último slide da palestra, apontando para `namancio.com.br/blog/`
