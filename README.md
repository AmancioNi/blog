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

Para gerar o site num subcaminho (por exemplo, `amancioni.github.io/blog/`), defina `BASE`: `BASE=/blog/ npm run build`.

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

O workflow `.github/workflows/pages.yml` testa, gera e publica o site no GitHub Pages a cada push em `main`. Para ativar: crie o repositório no GitHub, envie o código e, em **Settings → Pages**, escolha **GitHub Actions** como origem.
