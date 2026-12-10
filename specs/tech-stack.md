# Tech Stack

O blog é um site estático gerado com **Astro** a partir de arquivos Markdown e publicado no **GitHub Pages**. Não há servidor de aplicação: o build gera `dist/`.

## Núcleo

| Camada     | Escolha                               | Por quê                                                                                                                                     |
| ---------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Gerador    | Astro (usa Vite por baixo)            | Posts em Markdown com coleções tipadas: um post sem título, data ou descrição quebra o build. Gera HTML estático, sem JavaScript por padrão |
| Linguagem  | TypeScript (`strict`)                 | Mesmo padrão do Atlas de Dados                                                                                                              |
| CSS        | CSS puro com custom properties        | Os tokens ficam num só lugar (`src/styles/tokens.css`), como no Atlas                                                                       |
| Fontes     | Pelo npm (`@fontsource`), licença OFL | Sem CDN em tempo de execução. As quatro fontes da identidade são livres                                                                     |
| Publicação | GitHub Pages, por GitHub Actions      | Grátis. Mesmo fluxo do `pages.yml` do Atlas: testa, gera e publica a cada push em `main`                                                    |

## Endereço e domínio

Decidido em 09/12/2026. A Nikolly comprou `namancio.com.br` e quer o portfólio e o blog no mesmo domínio.

| Endereço                       | O que fica lá                                             | Repositório no GitHub |
| ------------------------------ | --------------------------------------------------------- | --------------------- |
| `namancio.com.br`              | Portfólio (a pasta `site/` do projeto namancio, estática) | `AmancioNi.github.io` |
| `namancio.com.br/blog/`        | Este blog                                                 | `blog`                |
| `namancio.com.br/atlas-dados/` | Atlas de Dados                                            | `atlas-dados`         |

**Como funciona.** O domínio próprio é configurado só no site pessoal (`AmancioNi.github.io`). A documentação do GitHub Pages diz que, por padrão, o domínio de um site pessoal vale para todos os sites de projeto da mesma conta, no caminho `/<nome-do-repositório>/` ([About custom domains and GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages), lido em 09/12/2026). Por isso o repositório do blog se chama `blog`: o nome vira o caminho.

**O que o blog já faz.** O `pages.yml` gera o build com `BASE=/<repositório>/` quando o repositório não termina em `.github.io`, e o build com `BASE=/blog/` é conferido desde a Fase 0.

**O que muda no blog (Fase 5):**

- `SITE.repositorio` em `src/config.ts` passa a ser `https://github.com/AmancioNi/blog`, e os testes que usam esse endereço acompanham.
- O endereço público (`SITE` no build) passa a ser `https://namancio.com.br`, para os links canônicos e de compartilhamento.
- O rodapé ganha um link para o portfólio, e o portfólio, um link para o blog.

**DNS na Hostinger, feito pela Nikolly** (o domínio é gerenciado na Hostinger, informado em 10/12/2026; registros da documentação [Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), lida em 09/12/2026; conferir de novo no dia, porque podem mudar):

| Tipo    | Nome  | Valor                                                                                      |
| ------- | ----- | ------------------------------------------------------------------------------------------ |
| `A`     | `@`   | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`                 |
| `AAAA`  | `@`   | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| `CNAME` | `www` | `amancioni.github.io`                                                                      |

A documentação também recomenda verificar o domínio na conta do GitHub antes de configurá-lo no repositório (evita que outra pessoa o tome), ligar **Enforce HTTPS** quando a opção aparecer (até 24 horas) e esperar até 24 horas pela propagação do DNS.

**Consequência para os outros repositórios (levantado em 09/12/2026).** Como o domínio vale para todos os sites de projeto da conta, todo repositório com GitHub Pages ligado passa a aparecer em `namancio.com.br/<repositório>/`. Hoje são seis, segundo a API pública do GitHub: `atlas-dados`, `pocs-oracle`, `pokedex.github.io`, `Curriculo-Online`, `amour-beauty-store` e `Lanpage-Instagram-`.

**Decisão da Nikolly (09/12/2026): por enquanto, só três sites vão ao ar no domínio:** o portfólio, o blog e o Atlas de Dados. Antes de ligar o domínio, ela desliga o GitHub Pages (Settings → Pages) de `pocs-oracle`, `pokedex.github.io`, `Curriculo-Online`, `amour-beauty-store` e `Lanpage-Instagram-`. Os repositórios continuam existindo; só deixam de ter site. Publicar o Atlas muda o "Fora do escopo" da missão dele ("Publicação na internet"), que a Nikolly atualiza no repositório `atlas-dados`.

## Identidade visual

É a marca pessoal **namancio**, a mesma do portfólio de Cloud Solution Engineer (`sites_ai/namancio`: `brief.json`, `site/estilo.css` e `namancio_conceitos_logo.html`). O blog usa os mesmos nomes de token do portfólio, para os dois sites conversarem.

| Token            | Cor       | Uso no portfólio e no blog                                            |
| ---------------- | --------- | --------------------------------------------------------------------- |
| `--ameixa`       | `#482F3A` | Texto principal, logo                                                 |
| `--ameixa-suave` | `#6B505D` | Texto secundário                                                      |
| `--rosa`         | `#B36683` | Marca: decoração, ícones, títulos grandes. Não é cor de texto pequeno |
| `--rosa-texto`   | `#97486A` | Links e destaques em texto pequeno (o portfólio o marca como AA)      |
| `--rosa-botao`   | `#A3567A` | Fundo de botão com texto branco (o portfólio o marca como AA)         |
| `--rosa-claro`   | `#D49AAF` | Detalhes sobre fundo escuro                                           |
| `--rosa-linha`   | `#E3B9C8` | Linhas e bordas                                                       |
| `--blush`        | `#F2DFE5` | Fundos de destaque, favicon                                           |
| `--blush-2`      | `#F8EAEF` | Cartões                                                               |
| `--quase`        | `#FCF7F8` | Fundo de leitura (rosa quase branco)                                  |
| `--off`          | `#F7F4F1` | Fundo alternativo                                                     |
| `--preto`        | `#000000` | Fundo das áreas escuras (no portfólio: abertura e palestras)          |

O contraste das cores de texto (`--ameixa`, `--ameixa-suave`, `--rosa-texto` e branco sobre `--rosa-botao`) é conferido por teste na Fase 1, em vez de confiar só na anotação do portfólio.

**Tema:** misto, como no portfólio. A leitura de posts é em fundo claro (`--quase`), porque o blog é para ler. O preto fica para áreas de destaque, como a página da palestra.

**Fontes** (todas livres, OFL):

| Papel                        | Fonte            |
| ---------------------------- | ---------------- |
| Logo (assinatura "namancio") | Caveat           |
| Títulos                      | Instrument Serif |
| Texto                        | Manrope          |
| Rótulos técnicos e código    | JetBrains Mono   |

**Logo e favicon:** a assinatura "namancio" em Caveat (proposta 01) e o monograma "n." para o favicon, que é o mesmo arquivo do portfólio.

**Clima:** sofisticado, artístico, tecnológico, humano, "fofo e nerd". Os efeitos pesados do portfólio (cena 3D, partículas, cursor com rastro) não entram no blog: aqui a leitura vem primeiro.

## Conteúdo

- Posts em `src/content/posts/*.md`, com frontmatter validado por schema: `titulo`, `descricao`, `data`, `tags`, `rascunho`.
- Projetos em `src/content/projetos/*.md`, com `repositorio` (link do GitHub) e `specs` (links para os arquivos citados).
- Posts com `rascunho: true` não entram no build de produção.

## Estrutura de pastas

```
blog-nikolly/
  specs/            constituição e specs de cada fase
  src/
    content/        posts/ e projetos/ (Markdown)
    pages/          rotas do Astro
    layouts/        layout base e layout de post
    components/     cabeçalho, rodapé, cartão de post, botão
    styles/         tokens e CSS base
  public/           imagens, favicon e o PDF da palestra
  tests/            unit/ (Vitest) e e2e/ (Playwright)
```

## Testes

- **Vitest:** contraste das cores de texto (como `contraste.test.ts` do Atlas) e funções utilitárias (tempo de leitura, formatação de data).
- **Playwright:** todas as páginas abrem sem erro no console, a navegação funciona por teclado, não há rolagem horizontal no celular (390 px) e os links de spec dos projetos apontam para o GitHub.
- **`astro check`:** sem erros de tipo.

## Ferramentas

- `npm run dev`: servidor em `http://localhost:4321`.
- `npm run build`: build estático em `dist/`.
- `npm test` · `npm run test:e2e` · Prettier.
- Git, com uma branch por fase (`phase-N-nome`), como no Atlas.

## O que não vamos usar

- React, Vue ou Svelte: o blog é conteúdo estático.
- Tema pronto: a identidade é a namancio, a mesma do portfólio.
- CDN em tempo de execução, analytics com cookies, backend.
