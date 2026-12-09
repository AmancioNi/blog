# Fase 2 — Posts · Plano

Cada grupo pode ser concluído e conferido antes de passar ao seguinte.

## 1. Branch

1.1. A partir de `main`, criar a branch `phase-2-posts`.
1.2. Commit desta spec: "Spec da Fase 2".

## 2. Funções puras (com teste antes da tela)

2.1. `src/lib/datas.ts`: `formatarData(data)` → "9 de dezembro de 2026", em UTC. Testes: dia 1, dia 31, virada de ano, e a data não recua um dia.
2.2. `src/lib/tempo-de-leitura.ts`: `textoSemCodigo(markdown)` remove blocos cercados por crases antes de contar. Testes: só código → 1 min; texto + código conta só o texto.
2.3. `src/lib/posts.ts`: `ordenarPorData` e `publicados(posts, { incluirRascunhos })`. Testes: ordem decrescente; rascunho fora quando `incluirRascunhos` é falso.
2.4. Commit: "Datas, tempo de leitura e ordenação de posts".

## 3. Coleção e páginas

3.1. `src/content.config.ts` com a coleção `posts` (loader `glob`, schema com `z` de `astro/zod`, `.strict()` para recusar campos desconhecidos).
3.2. `src/pages/posts/index.astro`: lista com `getCollection('posts')`, filtrada por `publicados` (rascunhos só quando `import.meta.env.DEV`).
3.3. `src/pages/posts/[slug].astro`: `getStaticPaths` com a mesma regra, `render(post)` e o cabeçalho do post.
3.4. `src/components/CartaoPost.astro` (lista e início) e `src/components/MetaPost.astro` (data, tempo, tags, selo de rascunho).
3.5. `src/styles/leitura.css`: tipografia de leitura, aplicada só dentro de `.conteudo-post`.
3.6. Início: bloco "Post mais recente" quando houver post publicado.
3.7. Commit: "Coleção, lista e página de posts".

## 4. Código e trecho de spec

4.1. `src/lib/tema-shiki.ts`: tema claro com cores derivadas da paleta. `tests/unit/tema-shiki.test.ts` confere 4,5:1 de cada cor de texto sobre o fundo do bloco.
4.2. `src/lib/trecho-spec.ts`: transformer do Shiki que lê `arquivo`, `linhas` e `repo` da linha de abertura e envolve o `<pre>` numa `<figure>` com legenda e link. Testes com o `codeToHtml` do Shiki: sem atributos não muda nada; com `arquivo`, gera a figura e o link certo; `linhas="7-15"` vira `#L7-L15`; `repo` troca o repositório; caminho com `..` ou URL completa é recusado com erro.
4.3. `astro.config.mjs`: `markdown.shikiConfig` com o tema e o transformer.
4.4. Estilos de `pre`, `.trecho-spec` e `figcaption`.
4.5. Commit: "Destaque de código e trecho de spec".

## 5. Conteúdo

5.1. `src/content/posts/como-este-blog-esta-sendo-construido.md`: post real sobre as Fases 0 e 1, com pelo menos dois trechos de spec deste repositório. Só fatos que estão nas specs e no `git log`.
5.2. `src/content/posts/como-construi-o-atlas-de-dados.md`: esqueleto com `rascunho: true`.
5.3. Commit: "Post sobre a construção do blog e rascunho do post do Atlas".

## 6. Testes de ponta a ponta

6.1. `tests/e2e/posts.spec.ts`: a lista mostra o post de exemplo e não mostra o rascunho; a página do post tem título, data por extenso, tempo de leitura e tags; o trecho de spec tem legenda com link para `github.com/.../blob/main/specs/...`; o link "Ver este post no GitHub" aponta para o `.md`; o início mostra o post mais recente.
6.2. Incluir a página do post nas listas de rotas dos testes de celular, espaços e erros de console.
6.3. Conferência do build: `dist/posts/como-construi-o-atlas-de-dados/` não existe e o título do rascunho não aparece em nenhum HTML.
6.4. Commit: "Testes dos posts".

## 7. Validação

7.1. Rodar tudo de [`validation.md`](validation.md), com capturas da lista e do post em 1440 px e 390 px.
7.2. Marcar a Fase 2 como concluída no `roadmap.md` e mesclar em `main` depois da revisão da Nikolly.
