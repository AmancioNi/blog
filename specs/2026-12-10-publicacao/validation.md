# Fase 5 — Publicação · Validação

A Fase 5 está pronta quando todos os itens abaixo passarem, ou estiverem registrados com o motivo.

## Antes do `push`

- [ ] Nenhuma referência a `blog-nikolly` em `src/` e `tests/`; `SITE.repositorio` é `https://github.com/AmancioNi/blog`.
- [ ] `astro check` sem erros; Vitest e Playwright passando; Prettier limpo.
- [ ] Build com `BASE=/blog/`: todo caminho interno começa com `/blog/`; links canônicos em `https://namancio.com.br/blog/...`.
- [ ] O rodapé tem o link para o portfólio.
- [ ] A decisão sobre os slides está aplicada.
- [ ] O repositório do portfólio só contém o que está em `site/`, e nenhum arquivo dele foi alterado.

## Contas (Nikolly)

- [ ] Dois fatores no GitHub e no Registro.br.
- [ ] Pages desligado nos cinco repositórios.
- [ ] Domínio verificado no GitHub.
- [ ] Repositórios `blog` e `AmancioNi.github.io` criados e enviados.
- [ ] DNS configurado e **Enforce HTTPS** ligado.
- [ ] Dependabot alerts, Secret scanning e regra para `main` nos repositórios públicos.

## No ar

- [ ] O workflow do blog passou (testes e deploy).
- [ ] `https://namancio.com.br/`, `/blog/` e `/atlas-dados/` respondem 200 por HTTPS.
- [ ] `http://` e `www.` redirecionam para `https://namancio.com.br`.
- [ ] Os cinco repositórios desligados respondem 404 no domínio.
- [ ] Todas as rotas do blog abrem no domínio, com CSP e sem erro no console; um endereço inexistente em `/blog/` mostra a 404 do blog.
- [ ] `npm run conferir-links`: todos respondem, exceto SSRN e LinkedIn, abertos pela Nikolly.
- [ ] `npm run conferir-trechos`: todos os trechos (blog e Atlas) idênticos ao GitHub.
- [ ] QR code lido pela câmera do celular abre o destino escolhido.

## Registro

_(preenchido durante a fase)_

## Definição de pronto

- Os itens acima marcados, ou registrados com motivo.
- A Fase 5 marcada como concluída no `roadmap.md`.
