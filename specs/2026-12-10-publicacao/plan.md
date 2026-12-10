# Fase 5 — Publicação · Plano

Cada passo diz quem faz. Os da Nikolly dependem de login; os da IA não publicam nada sozinhos.

## 1. Branch e ajustes do blog (IA)

1.1. A partir de `main`, criar a branch `phase-5-publicacao`. Commit desta spec: "Spec da Fase 5".
1.2. `src/config.ts`: `repositorio` para `https://github.com/AmancioNi/blog`; atualizar `tests/e2e/posts.spec.ts` e `tests/unit/trecho-spec.test.ts`.
1.3. `astro.config.mjs`: `site` padrão `https://namancio.com.br`. `atlas-de-dados.md` e `tests/e2e/projetos.spec.ts`: `https://namancio.com.br/atlas-dados/`.
1.4. `Rodape.astro`: link "Portfólio". Teste de ponta a ponta: o link existe e aponta para `https://namancio.com.br/`.
1.5. Comentários e `README.md` com o endereço novo.
1.6. Aplicar a decisão dos slides (ver "Em aberto").
1.7. Rodar `astro check`, Vitest, Playwright, Prettier e o build com `BASE=/blog/`. Commit: "Endereço namancio.com.br e repositório blog".
1.8. Mesclar em `main` depois da revisão da Nikolly e configurar `origin` para `https://github.com/AmancioNi/blog.git`.

## 2. Portfólio e Atlas (IA, com o OK da Nikolly)

2.1. Criar o repositório local do portfólio, do jeito que a Nikolly escolher, com um commit do conteúdo atual de `site/`, sem alterar arquivos. Conferir que nenhum arquivo fora de `site/` entra (`brief.json`, fontes de imagem, chaves).
2.2. Preparar o `pages.yml` do Atlas com a correção da revisão de segurança, num arquivo à parte para a Nikolly decidir.

## 3. Contas (Nikolly), nesta ordem

3.1. Dois fatores no GitHub e na Hostinger.
3.2. Desligar o Pages de `pocs-oracle`, `pokedex.github.io`, `Curriculo-Online`, `amour-beauty-store` e `Lanpage-Instagram-` (cada repositório → Settings → Pages → Unpublish site / Source: None).
3.3. Verificar `namancio.com.br` na conta: foto de perfil → Settings → Pages → Add a domain. O GitHub mostra um registro `TXT`; criar esse registro na Hostinger e clicar em Verify.
3.4. Criar os repositórios públicos vazios `blog` e `AmancioNi.github.io` (sem README, sem licença, sem `.gitignore`).

## 4. Blog no ar em endereço de ensaio (Nikolly e IA)

4.1. **Nikolly:** `git push -u origin main` na pasta do blog.
4.2. **Nikolly:** no repositório `blog`, Settings → Pages → Source: **GitHub Actions**. Se o primeiro workflow já tiver falhado por falta do Pages, rodar de novo em Actions → Run workflow.
4.3. **IA:** conferir o workflow e o site em `amancioni.github.io/blog/`: todas as rotas, a CSP, o PDF, `npm run conferir-links` e `npm run conferir-trechos`.

## 5. Portfólio e domínio (Nikolly)

5.1. `git push -u origin main` na pasta do portfólio.
5.2. No repositório `AmancioNi.github.io`: Settings → Pages → Source: **Deploy from a branch**, `main`, `/ (root)`.
5.3. No mesmo lugar, Custom domain: `namancio.com.br` → Save.
5.4. Na zona de DNS do domínio na Hostinger, os registros `A`, `AAAA` e `CNAME` da [tech stack](../tech-stack.md#endereço-e-domínio), conferidos de novo na documentação do GitHub no dia. Antes, apagar os registros `A`, `AAAA` ou `CNAME` que já existam para `@` e `www` (por exemplo, os de uma página padrão); se ficarem, parte dos acessos cai na página antiga. Conferir também que o domínio usa os nameservers da Hostinger; se usar outros, os registros vão onde esses nameservers estão.
5.5. Quando a opção aparecer (até 24 horas), marcar **Enforce HTTPS**.

## 6. Conferência no domínio (IA)

6.1. `namancio.com.br`, `namancio.com.br/blog/` e `namancio.com.br/atlas-dados/` respondem por HTTPS; `www.namancio.com.br` e `amancioni.github.io/blog/` redirecionam.
6.2. Os outros cinco repositórios não respondem mais no domínio.
6.3. Todas as rotas do blog no domínio, a página 404 dentro de `/blog/`, o PDF, os links e os trechos.
6.4. QR code para o destino escolhido, em PNG e SVG, conferido com a câmera do celular, para a Nikolly pôr no último slide.

## 7. Depois de no ar (Nikolly)

7.1. Nos repositórios públicos: Settings → Code security → Dependabot alerts e Secret scanning ligados; Settings → Branches → regra para `main`.
7.2. Abrir no navegador os links do SSRN e do LinkedIn da página da palestra.
7.3. Atualizar o "Fora do escopo" da missão do Atlas.
7.4. Primeiro envio do formulário do portfólio: clicar em "Activate" no e-mail do FormSubmit.

## 8. Validação

8.1. Rodar tudo de [`validation.md`](validation.md) e marcar a Fase 5 como concluída no `roadmap.md`.
