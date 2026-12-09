# Fase 2 — Posts · Requisitos

Fase 2 do [roadmap](../roadmap.md). Cria a coleção de posts, a lista, a página de cada post e o "trecho de spec": o bloco que mostra um pedaço real de spec com link para o arquivo no GitHub, que é o que torna o blog uma prova do que a palestra diz.

Branch: `phase-2-posts`.

## Inclui

| Item                  | Detalhe                                                                                                                                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Coleção `posts`       | `src/content.config.ts` com o loader `glob` em `src/content/posts/*.md` e schema: `titulo`, `descricao`, `data`, `tags` (lista, pode ser vazia), `rascunho` (padrão `false`), `atualizado` (opcional) |
| Schema rígido         | Post sem `titulo`, `descricao` ou `data`, ou com campo desconhecido, quebra o build com a mensagem do Astro                                                                                           |
| Rascunhos             | `rascunho: true` aparece em `npm run dev` com o selo "Rascunho", mas não entra em `npm run build`: nem a página, nem a lista, nem o início                                                            |
| Lista `/posts/`       | Posts do mais novo para o mais antigo, com título, data, tempo de leitura, tags e descrição. Sem posts, uma frase dizendo que o primeiro está a caminho                                               |
| Página do post        | `/posts/<slug>/`: título, descrição, data por extenso, tempo de leitura, tags, conteúdo, link "Ver este post no GitHub" e link de volta para a lista                                                  |
| Tempo de leitura      | A função da Fase 0 (`tempoDeLeitura`), aplicada ao texto do post sem os blocos de código                                                                                                              |
| Datas                 | Em português, por extenso ("9 de dezembro de 2026"), sem erro de fuso: a data do frontmatter é a data mostrada                                                                                        |
| Tipografia de leitura | Estilos para `h2`, `h3`, listas, citação, tabela, código inline, imagem e linha horizontal, dentro da largura de leitura (68 caracteres)                                                              |
| Destaque de código    | O Shiki que vem no Astro, com um tema claro feito com as cores da identidade e contraste de pelo menos 4,5:1 em todas as cores de texto do tema                                                       |
| Trecho de spec        | Bloco de código com `arquivo="caminho"` na linha de abertura vira uma figura com legenda: o caminho do arquivo com link para ele no GitHub. Aceita `linhas="7-15"` e `repo="dono/repositorio"`        |
| Início                | Mostra o post mais recente publicado (título, data e descrição). Sem posts, o bloco não aparece                                                                                                       |
| Post de exemplo       | Um post real, não inventado: "Como este blog está sendo construído com SDD", contando as Fases 0 e 1 a partir das specs e do histórico deste repositório, com trechos de spec                         |
| Rascunho de verdade   | O esqueleto do post da Fase 4, "Como construí o Atlas de Dados com SDD", com `rascunho: true`. Serve também para provar que rascunho não vai para o build                                             |

### Exemplo de trecho de spec

````md
```md arquivo="specs/roadmap.md" linhas="27-32"
### Fase 2 — Posts

...
```
````

Vira:

```html
<figure class="trecho-spec">
  <figcaption>
    <a href="https://github.com/AmancioNi/blog-nikolly/blob/main/specs/roadmap.md#L27-L32"
      >specs/roadmap.md · linhas 27–32</a
    >
  </figcaption>
  <pre>…código com destaque…</pre>
</figure>
```

Sem `repo`, o link aponta para o repositório do blog (`SITE.repositorio`). Com `repo="AmancioNi/atlas-dados"`, aponta para o Atlas.

## Não inclui

- Páginas por tag, busca, RSS, comentários, newsletter (fora do escopo da v1, ver [missão](../mission.md))
- MDX: os posts continuam em Markdown puro; o trecho de spec é feito no próprio destaque de código
- Imagens otimizadas e capa de post (entram quando o primeiro post precisar)
- O texto final do post do Atlas (Fase 4)

## Decisões

| Decisão                | Escolha                                                                         | Por quê                                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Slug                   | O nome do arquivo (`como-este-blog-esta-sendo-construido.md`)                   | Simples e previsível; o endereço não muda se o título mudar                                                        |
| Trecho de spec sem MDX | Um transformer do Shiki (`src/lib/trecho-spec.ts`) que lê os atributos do bloco | Mantém os posts em `.md`, que a Nikolly escreve em qualquer editor, e a regra fica testável no Vitest              |
| Tema do código         | Tema próprio, claro, sobre `--blush-2`                                          | Os temas prontos do Shiki não usam a paleta namancio; com tema próprio, o teste de contraste cobre também o código |
| Rascunho no `dev`      | Aparece, com selo                                                               | A Nikolly revisa o rascunho no navegador antes de publicar                                                         |
| Tempo de leitura       | Sem contar blocos de código                                                     | Código se lê de outro jeito; contar as palavras dele inflaria o tempo                                              |
| Data                   | Formatada com `timeZone: 'UTC'`                                                 | O Astro lê `2026-12-09` como meia-noite UTC; sem isso, no Brasil a data aparece como dia 8                         |

## Em aberto

- **Texto do post de exemplo.** A IA escreve o rascunho a partir das specs e do histórico do Git; a Nikolly revisa, porque o post fala em primeira pessoa (princípio 4 da missão). A publicação continua sendo da Fase 5.
