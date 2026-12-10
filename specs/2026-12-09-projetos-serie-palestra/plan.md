# Fase 3 — Projetos, série e palestra · Plano

Cada grupo pode ser concluído e conferido antes de passar ao seguinte.

## 1. Branch

1.1. A partir de `main`, criar a branch `phase-3-projetos-serie-palestra`.
1.2. Commit desta spec: "Spec da Fase 3".

## 2. Série

2.1. `src/data/serie.ts` com os cinco episódios. `tests/unit/serie.test.ts`: números de 1 a 5 em ordem, títulos iguais aos do `SPEC.md` da série, só o E1 com link, link do YouTube em `https://`.
2.2. Reescrever `src/pages/serie/index.astro` com a lista.
2.3. Commit: "Página da série".

## 3. Palestra

3.1. Copiar o PDF de reserva para `public/palestras/do-prompt-a-especificacao.pdf`.
3.2. `src/data/palestras.ts`: dados da palestra e as fontes (autor, título, veículo, data, URL opcional, grupo). `tests/unit/palestras.test.ts`: toda URL é `https://`, sem fonte repetida, o PDF existe em `public/`.
3.3. `scripts/conferir-links.mjs` e o script `conferir-links` no `package.json`.
3.4. Reescrever `src/pages/palestras/index.astro`: abertura escura, slides, "Por onde continuar" e fontes.
3.5. Teste de contraste: incluir os pares do fundo escuro na tabela de `contraste.test.ts`.
3.6. Commit: "Página da palestra com slides e fontes".

## 4. Projetos

4.1. Coleção `projetos` em `src/content.config.ts`.
4.2. `src/pages/projetos/index.astro` (lista) e `src/pages/projetos/[slug].astro` (página), reaproveitando `leitura.css` e o trecho de spec.
4.3. `src/content/projetos/atlas-de-dados.md`: texto e trechos da fase escolhida pela Nikolly, só com o que ela aprovar.
4.4. `scripts/conferir-trechos.mjs` e o script `conferir-trechos`: para cada trecho com `repo`, baixa o arquivo de `raw.githubusercontent.com` e compara as linhas.
4.5. Commit: "Coleção de projetos e página do Atlas de Dados".

## 5. Testes de ponta a ponta

5.1. `tests/e2e/projetos.spec.ts`: a lista mostra o Atlas; a página do Atlas tem os trechos com links para `github.com/AmancioNi/atlas-dados/blob/main/specs/...`.
5.2. `tests/e2e/serie.spec.ts`: cinco episódios na ordem, o E1 com link para o YouTube e os outros como "em breve"; nenhum `<iframe>`.
5.3. `tests/e2e/palestra.spec.ts`: título, evento e data; o link do PDF responde e serve `application/pdf`; as fontes aparecem com link.
5.4. Incluir as rotas novas nos testes de rotas, celular, espaços e menu (dentro de um projeto, "Projetos" fica marcado).
5.5. Teste geral: nenhuma página carrega recurso de outro domínio.
5.6. Commit: "Testes de projetos, série e palestra".

## 6. Validação

6.1. Rodar tudo de [`validation.md`](validation.md), com capturas das três páginas em 1440 px e 390 px.
6.2. Marcar a Fase 3 como concluída no `roadmap.md` e mesclar em `main` depois da revisão da Nikolly.
