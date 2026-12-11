# Fase 6 — Aprofundamento · Plano

## 1. Spec e demo

1.1. Branch `phase-6-aprofundamento` a partir de `main`. Commit desta spec.
1.2. Copiar a demo do palco para `exemplos/reserva-de-salas/` sem mudar nenhum byte, e pôr a pasta no `.prettierignore`.
1.3. `tests/unit/exemplo-reservas.test.ts`: roda os cinco cenários contra as duas versões (4/5 e 5/5). Commit.

## 2. Posts

2.1. A palestra em texto, a partir das falas de cada slide, na mesma ordem.
2.2. O modelo e o contexto; SDD; harness; limites; glossário. Cada um a partir das notas das fontes, com a lista de fontes no fim.
2.3. As Fases 2 a 5, com trechos reais das specs.
2.4. Rodar `trechos-dos-posts.test.ts` a cada post. Commit por post ou por par de posts.

## 3. Páginas

3.1. Início com três posts recentes; atualizar o teste do início.
3.2. Palestra: o post como primeira leitura, as fontes novas e a lista fechada do teste.
3.3. Série: leitura indicada por episódio.
3.4. Sobre: trajetória do portfólio.
3.5. Roadmap. Commit.

## 4. Conferência

4.1. `astro check`, Vitest, Playwright, Prettier, build e build com `BASE=/blog/`.
4.2. `conferir-links` e `conferir-trechos`.
4.3. Ler cada post no navegador, em 1440 px e 390 px.
4.4. Reler cada afirmação de terceiro contra as notas de origem. Registro na validação.
