---
titulo: Como este blog está sendo construído com SDD
descricao: As duas primeiras fases deste blog, da missão ao layout, com as specs que vieram antes do código e os dois erros que só apareceram na revisão.
data: 2026-12-09
tags: [sdd, astro, este-blog]
---

Este blog nasceu para a palestra _Do prompt à especificação_, na DevConverge LATAM HER. Eu queria que quem saísse da sala encontrasse um lugar com exemplos concretos, e não só slides. Então a regra foi simples: nada de código antes da spec, e as specs ficam públicas.

```md arquivo="specs/mission.md" linhas="7"
> **O próprio blog é a prova:** a pasta `specs/` deste repositório é pública e conta como ele foi construído.
```

Este post conta as duas primeiras fases. Cada bloco como o de cima é um trecho real de spec: a legenda leva para o arquivo e as linhas no GitHub.

## Três arquivos antes de tudo

Antes da primeira linha de código, escrevi com o agente três arquivos que valem para o projeto inteiro: a missão (para que serve e para quem), a tech stack (tecnologia, identidade visual e o que não vamos usar) e o roadmap (as fases).

O roadmap divide o trabalho em fases pequenas, e cada fase segue o mesmo ritual:

```md arquivo="specs/roadmap.md" linhas="3"
As fases são pequenas de propósito. Cada uma ganha uma spec própria (`requirements.md`, `plan.md`, `validation.md`) antes de ser desenvolvida e é entregue numa branch `phase-N-nome`.
```

Os requisitos dizem o que entra e o que fica de fora. O plano quebra o trabalho em grupos, cada um terminando num commit. A validação diz como saber que acabou: comandos que precisam passar e itens que alguém confere à mão. Eu aprovo a spec antes de o agente começar, e aprovo o resultado antes de a branch ser mesclada.

## Fase 0: a fundação

A primeira fase não tem visual nenhum. Ela cria o projeto em Astro com TypeScript, os testes (Vitest e Playwright), a formatação (Prettier) e o workflow de publicação no GitHub Pages, com uma página que só diz o meu nome. A graça é que, a partir dela, todo o resto já nasce testado.

## O primeiro erro: a paleta errada

A tech stack dizia que a identidade visual vinha do meu portfólio. O problema é que eu tenho mais de um. O agente tirou as cores de um repositório antigo, de quando eu fazia front-end, todo em roxo. A spec estava coerente, os testes passavam, e mesmo assim estava errado. Eu só percebi quando vi o favicon.

A correção ficou registrada na própria validação da fase:

```md arquivo="specs/2026-12-09-fundacao/validation.md" linhas="29-31"
## Registro

- 09/12/2026: a identidade visual estava errada. A spec tinha tirado as cores do repositório `Portfolio`, um portfólio antigo de front-end em roxo. A identidade certa é a **namancio**, do portfólio de Cloud Solution Engineer, em rosa antigo e ameixa. O `tech-stack.md` e o roadmap foram corrigidos, e o favicon passou a ser o monograma "n." do portfólio.
```

A lição para mim: a spec é tão boa quanto as fontes que ela cita. "O meu portfólio" era ambíguo, e um agente resolve ambiguidade escolhendo alguma coisa. Agora a tech stack aponta para os arquivos exatos de onde vêm as cores.

## Fase 1: a identidade e a casca

Com a paleta certa, a Fase 1 aplicou a identidade e criou o esqueleto do site: cabeçalho, menu, rodapé e as páginas vazias, cada uma dizendo honestamente quando ganha conteúdo.

Uma parte da spec que eu gosto é a tabela de contraste. Em vez de confiar que "rosa sobre rosa claro deve dar para ler", o contraste de cada par de cores foi medido e virou regra:

```md arquivo="specs/2026-12-09-identidade-e-casca/requirements.md" linhas="45-54"
| Texto            | Fundo          | Contraste | Uso permitido                |
| ---------------- | -------------- | --------- | ---------------------------- |
| `--ameixa`       | `--quase`      | 11,36:1   | Qualquer texto               |
| `--ameixa`       | `--blush`      | 9,44:1    | Qualquer texto               |
| `--ameixa-suave` | `--quase`      | 6,76:1    | Qualquer texto               |
| `--ameixa-suave` | `--blush`      | 5,62:1    | Qualquer texto               |
| `--rosa-texto`   | `--quase`      | 5,74:1    | Qualquer texto               |
| `--rosa-texto`   | `--blush`      | 4,77:1    | Qualquer texto               |
| branco           | `--rosa-botao` | 5,04:1    | Texto de botão               |
| `--rosa`         | `--quase`      | 3,85:1    | Só títulos grandes (≥ 24 px) |
```

O rosa principal da marca não passa no mínimo para texto pequeno (4,5:1), então ele só aparece em títulos grandes e decoração. E a tabela não é só documento: um teste lê as cores do CSS e refaz as contas a cada mudança.

## O segundo erro: palavras grudadas

Todos os testes da Fase 1 passavam. Mesmo assim, as capturas de tela que a validação pedia mostraram um rodapé com "SDD.Veja" e "2026Nikolly". Nenhum teste olhava para isso.

```md arquivo="specs/2026-12-09-identidade-e-casca/validation.md" linhas="32"
- 09/12/2026: as capturas mostraram palavras grudadas no rodapé ("SDD.Veja", "2026Nikolly"). O Astro descarta a quebra de linha entre um texto e uma tag e entre duas expressões. Corrigido com `{' '}` explícito, e o `espacos.spec.ts` passou a procurar esse defeito em todas as rotas.
```

O padrão se repetiu: o erro apareceu na revisão humana, e a correção virou teste. É isso que eu quero dizer quando falo que a validação faz parte da spec. Os itens manuais não são burocracia, são onde a gente encontra o que ainda não sabe testar.

## O que vem agora

A Fase 2 é a que você está lendo: a coleção de posts e este bloco de trecho de spec. Um teste confere que cada trecho citado aqui é idêntico às linhas do arquivo de verdade. Se uma spec mudar e o post ficar desatualizado, o build avisa.

As fases seguintes, até o blog chegar ao domínio, estão em [Do repositório ao domínio](../do-repositorio-ao-dominio/).
