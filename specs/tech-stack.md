# Tech Stack

O blog é um site estático gerado com **Astro** a partir de arquivos Markdown e publicado no **GitHub Pages**. Não há servidor de aplicação: o build gera `dist/`.

## Núcleo

| Camada     | Escolha                               | Por quê                                                                                                                                     |
| ---------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Gerador    | Astro (usa Vite por baixo)            | Posts em Markdown com coleções tipadas: um post sem título, data ou descrição quebra o build. Gera HTML estático, sem JavaScript por padrão |
| Linguagem  | TypeScript (`strict`)                 | Mesmo padrão do Atlas de Dados                                                                                                              |
| CSS        | CSS puro com custom properties        | Os tokens ficam num só lugar (`src/styles/tokens.css`), como no Atlas                                                                       |
| Fontes     | Pelo npm (`@fontsource`), licença OFL | Sem CDN em tempo de execução. Ver "Identidade visual" sobre a Circular Std                                                                  |
| Publicação | GitHub Pages, por GitHub Actions      | Grátis. Mesmo fluxo do `pages.yml` do Atlas: testa, gera e publica a cada push em `main`                                                    |

## Identidade visual

Vem do portfólio pessoal da Nikolly (repositório `Portfolio`, `assets/scss/_variaveis.scss`):

| Token           | Cor                 | Origem                | Uso                                                                                                               |
| --------------- | ------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `--fundo`       | `#131219`           | `$corPrincipalDark`   | Fundo principal                                                                                                   |
| `--fundo-2`     | `#17161d`           | `$corSegundariaDark`  | Seções alternadas, cartões                                                                                        |
| `--roxo`        | `#6610f2`           | `$corPrincipal`       | Botões, bordas, destaques grandes. **Nunca texto pequeno**: sobre o fundo escuro o contraste fica abaixo de 4,5:1 |
| `--roxo-hover`  | `#5429cf`           | `$hoverPrincipal`     | Hover de botões                                                                                                   |
| `--texto`       | `#fefbfb`           | `$corBranca`          | Texto principal                                                                                                   |
| `--texto-suave` | `#c9c9c9`           | `$corBrancaDark`      | Texto secundário                                                                                                  |
| `--roxo-texto`  | a definir na Fase 1 | derivado de `#6610f2` | Links e destaques em texto, com contraste mínimo de 4,5:1, conferido por teste                                    |

Elementos do portfólio que voltam: o botão com gradiente roxo translúcido e `backdrop-filter`, o efeito de máquina de escrever com cursor piscando no título da home e a largura máxima de 1140 px.

**Fonte:** o portfólio usa a **Circular Std**, que, até onde sei, é uma fonte comercial (Lineto). Ela só entra se a Nikolly tiver licença para uso na web. Sem licença, o blog usa uma alternativa geométrica livre (proposta: **DM Sans** para texto e títulos, **JetBrains Mono** para código), decidida na Fase 1.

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
- Tema pronto: a identidade é a do portfólio.
- CDN em tempo de execução, analytics com cookies, backend.
