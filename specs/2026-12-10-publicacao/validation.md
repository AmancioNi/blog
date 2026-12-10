# Fase 5 — Publicação · Validação

A Fase 5 está pronta quando todos os itens abaixo passarem, ou estiverem registrados com o motivo.

## Antes do `push`

- [x] Nenhuma referência a `blog-nikolly` em `src/` e `tests/`; `SITE.repositorio` é `https://github.com/AmancioNi/blog`.
- [x] `astro check` sem erros; Vitest e Playwright passando; Prettier limpo. _(0 erros, 80/80, 75/75)_
- [x] Build com `BASE=/blog/`: todo caminho interno começa com `/blog/`; links canônicos em `https://namancio.com.br/blog/...`.
- [x] O rodapé tem o link para o portfólio.
- [x] A decisão sobre os slides está aplicada. _(Vão ao ar antes: nada mudou.)_
- [x] O repositório do portfólio só contém o que está em `site/`. _(Cópia idêntica no primeiro commit; o segundo traz só os links para o blog, aprovados pela Nikolly.)_

## Contas (Nikolly)

- [ ] Dois fatores no GitHub e na Hostinger.
- [ ] Pages desligado nos cinco repositórios.
- [x] Domínio verificado no GitHub. _(10/12/2026: o `TXT` `_github-pages-challenge-amancioni` responde no servidor da Hostinger, no 8.8.8.8 e no 1.1.1.1. O registro fica permanente.)_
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

**10/12/2026 — blog no endereço de ensaio (`amancioni.github.io/blog/`)**

- O primeiro `push` deu 403: o token não tinha acesso de escrita ao repositório `blog`. Corrigido pela Nikolly na configuração do token.
- O primeiro deploy falhou porque o Pages ainda não estava ligado; depois de ligar (fonte: GitHub Actions), a nova execução passou, com testes e build.
- As 7 rotas respondem 200, com CSP e canônico em `https://namancio.com.br/blog/...`. O post do Atlas responde 404, como esperado (rascunho da Fase 4). O PDF responde 200 em `application/pdf` (4.557.094 bytes).
- Um endereço inexistente em `/blog/` mostra a 404 do próprio blog, com estilo.
- Nenhum erro no console, e a página do Atlas não carrega nada de outro domínio.
- `conferir-trechos`: 7/7 iguais ao GitHub. `conferir-links`: 33 de 35 responderam; os links do repositório `blog`, que falhavam na Fase 3, agora respondem. Faltam SSRN (403) e LinkedIn (999), para a Nikolly abrir. Os links para `namancio.com.br/` e `/atlas-dados/` ainda respondem pela página padrão da Hostinger até o DNS mudar.

## Definição de pronto

- Os itens acima marcados, ou registrados com motivo.
- A Fase 5 marcada como concluída no `roadmap.md`.
