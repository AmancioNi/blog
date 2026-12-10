# Blog da Nikolly Amancio

Software com agentes de IA, construído com **Spec-Driven Development**. O próprio blog segue o método: a especificação vem antes do código.

Antes de mexer no código, leia:

- [`specs/mission.md`](specs/mission.md): para que serve e para quem
- [`specs/tech-stack.md`](specs/tech-stack.md): tecnologia, identidade visual e regras
- [`specs/roadmap.md`](specs/roadmap.md): fases e o que já está pronto

Cada fase tem a sua spec em `specs/AAAA-MM-DD-nome/` (`requirements.md`, `plan.md` e `validation.md`) e é desenvolvida numa branch própria (`phase-N-nome`).

## Pré-requisitos

- Node.js na versão do `.nvmrc` (com o nvm: `nvm install` e `nvm use`).

## Instalação

```bash
npm ci
npx playwright install chromium
```

## Comandos

| Comando            | O que faz                                                                    |
| ------------------ | ---------------------------------------------------------------------------- |
| `npm run dev`      | Servidor de desenvolvimento em `http://localhost:4321`                       |
| `npm run build`    | Build estático em `dist/`                                                    |
| `npm run preview`  | Serve o build de `dist/` na porta 4321                                       |
| `npm run check`    | Confere os tipos (`astro check`)                                             |
| `npm test`         | Testes unitários (Vitest)                                                    |
| `npm run test:e2e` | Testes de ponta a ponta (Playwright). Gera o build e sobe o servidor sozinho |
| `npm run format`   | Formata o código com Prettier                                                |

No ar, o blog fica em `https://namancio.com.br/blog/`. Para gerar o build como ele vai ao ar, defina `BASE`: `BASE=/blog/ npm run build`. O endereço público (`SITE`, padrão `https://namancio.com.br`) também pode ser trocado por variável.

## Escrever um post

Crie `src/content/posts/<slug>.md`. O nome do arquivo vira o endereço (`/posts/<slug>/`).

```md
---
titulo: Título do post
descricao: Uma ou duas frases para a lista e para quem compartilha o link.
data: 2026-12-09
tags: [sdd, agentes]
rascunho: true
---
```

- `titulo`, `descricao` e `data` são obrigatórios; um campo faltando ou desconhecido quebra o build.
- Com `rascunho: true`, o post aparece no `npm run dev` com o selo "Rascunho", mas não entra no build. Tire a linha (ou use `false`) para publicar.

**Trecho de spec.** Um bloco de código com `arquivo` na linha de abertura vira uma figura com link para o arquivo no GitHub:

````md
```md arquivo="specs/roadmap.md" linhas="3"
(as linhas copiadas do arquivo, sem mudar nada)
```
````

- `linhas` é opcional (`"3"` ou `"7-15"`); `repo="AmancioNi/atlas-dados"` aponta para outro repositório.
- Para arquivos deste repositório, o `npm test` confere que o texto do bloco é idêntico às linhas citadas.
- Se mudar `astro.config.mjs` ou `src/lib/trecho-spec.ts`, apague `.astro/` e `node_modules/.astro/` antes do build: o Astro guarda os posts já renderizados e não percebe a mudança.

## Estrutura

```
specs/        constituição e specs de cada fase
src/
  pages/      rotas
  content/    posts e projetos em Markdown
  layouts/    layouts das páginas
  components/ peças reutilizáveis
  styles/     tokens e CSS base
  lib/        funções utilitárias
public/       imagens e arquivos estáticos
tests/
  unit/       Vitest
  e2e/        Playwright
```

## Publicação

O workflow `.github/workflows/pages.yml` testa, gera e publica o site no GitHub Pages a cada push em `main`, no repositório [`AmancioNi/blog`](https://github.com/AmancioNi/blog). Em **Settings → Pages**, a origem é **GitHub Actions**. O domínio `namancio.com.br` é configurado no repositório do portfólio (`AmancioNi.github.io`) e vale também para `/blog/`. Os passos estão em [`specs/2026-12-10-publicacao/`](specs/2026-12-10-publicacao/).
