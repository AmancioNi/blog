---
titulo: Atlas de Dados
descricao: Material de estudo sobre a camada de armazenamento de uma arquitetura de dados, com aulas narradas, exemplos interativos e testes. Construído com specs, fase por fase.
repositorio: https://github.com/AmancioNi/atlas-dados
site: https://amancioni.github.io/atlas-dados/
ordem: 1
fases: 16
---

O Atlas de Dados ensina a **camada de armazenamento** de uma arquitetura de dados: por que a análise precisa de um lugar próprio, como o dado bruto é guardado, como ele evolui entre as áreas lógicas e como é modelado para o negócio. São cinco sessões, de "onde fica o armazenamento" até modelagem dimensional.

Ele foi feito do mesmo jeito que este blog: antes de cada fase, uma spec com requisitos, plano e validação. Esta página mostra como isso ficou num projeto maior, com trechos copiados dos arquivos do repositório.

## A missão

A missão diz o que o projeto é. A primeira versão pedia dois modos sobre o mesmo conteúdo:

```md arquivo="specs/mission.md" linhas="12-19" repo="AmancioNi/atlas-dados"
Um único projeto com **dois modos sobre o mesmo conteúdo**:

| Modo | Para quê | Como se usa |
|---|---|---|
| **Apresentação** | Conduzir uma sessão ao vivo | Slides 16:9, navegados pelo teclado, um conceito por slide |
| **Estudo** | Rever, aprofundar e consultar depois | Página de leitura com rolagem narrativa, exemplos interativos e aprofundamento |

O conteúdo é escrito uma vez e os dois modos o consomem. Uma correção feita no conteúdo aparece nos slides e no material de estudo.
```

O plano não ficou congelado. Em 27/11/2026, o roadmap registrou uma mudança de rumo, com data, o que saiu e o que entrou no lugar:

```md arquivo="specs/roadmap.md" linhas="11" repo="AmancioNi/atlas-dados"
> **Mudança de 27/11/2026:** o modo estudo (leitura corrida) e o deck dão lugar ao **modo lição**, com o modo projetar para a sala. A antiga Fase 7 (teste e encerramento da sessão 1) entra na Fase 7 nova, porque o quiz final, o "Para levar" e o "Cuidado com" já existem no conteúdo. A antiga Fase 8 (rolagem narrativa no estudo) sai, porque a animação narrada da lição cumpre esse papel.
```

## O roadmap

O roadmap tem 16 fases, da Fase 0 à 15, divididas em três blocos:

```md arquivo="specs/roadmap.md" linhas="7-9" repo="AmancioNi/atlas-dados"
1. **Base e primeiras sessões (Fases 0 a 6):** fundação, motor dos dois modos e as sessões 0 e 1, ainda sem efeitos.
2. **Modo lição e camada visual (Fases 7 a 9):** o conteúdo passa a morar num só modo, a lição, com animação narrada e a estética de caderno; depois, os efeitos viram componentes reutilizáveis.
3. **Demais sessões (Fases 10 a 15):** sessões 2, 3 e 4, já direto no modo lição.
```

Cada fase é pequena de propósito: dá para entregar, revisar e testar sozinha.

## Uma fase inteira: modelo de conteúdo

A Fase 1 é a que mais mostra o que SDD muda. Ela não desenha nenhuma tela. Ela decide **como o conteúdo das aulas é escrito**: como dados tipados, que os testes conseguem conferir.

### Requisitos: princípios que viram regra

A missão tem princípios de conteúdo, como "afirmar antes de ressalvar" e "fonte rastreável". Nos requisitos, cada princípio que dá para checar no código ganhou uma regra:

```md arquivo="specs/2026-11-19-modelo-de-conteudo/requirements.md" linhas="81-91" repo="AmancioNi/atlas-dados"
### Princípios verificados por `validar.ts`

| Princípio da missão | Regra verificável |
|---|---|
| 1. Conceito, analogia, exemplo | Na sessão, o primeiro bloco `definicao` vem antes do primeiro `exemplo`. Cada `analogia` vem depois da definição do seu conceito e antes do primeiro `exemplo` |
| 2. Afirmar antes de ressalvar | Blocos `cuidado` só aparecem na última parte da sessão |
| 2. Definição em uma frase | `definicao.frase` termina em ponto e não tem outro ponto final no meio |
| 7. Números ilustrativos sinalizados | Todo `exemplo` declara `ilustrativo: true` ou `false`, sem padrão |
| 8. Fonte rastreável | Blocos `definicao`, `comparacao`, `fluxo` e `exemplo` citam ao menos uma fonte. Toda fonte citada existe no registro. Toda fonte da web citada tem link |
| Quiz utilizável | Toda situação tem resposta certa válida e explicação não vazia |
| Ids | Os ids dos blocos são únicos na sessão |
```

Com isso, os princípios deixam de ser só intenção. Uma aula que abre com um exemplo antes da definição, ou que cita uma fonte sem link, quebra o teste.

### Plano: um grupo, um commit

O plano quebra a fase em grupos pequenos. Cada um termina com os testes passando e um commit. Este é o grupo da validação:

```md arquivo="specs/2026-11-19-modelo-de-conteudo/plan.md" linhas="28-31" repo="AmancioNi/atlas-dados"
## 5. Validação do conteúdo
5.1. Criar `src/content/validar.ts` com `validarSessao(sessao)`, que devolve a lista de problemas encontrados (vazia quando está tudo certo), cobrindo a tabela "Princípios verificados" de [requirements.md](requirements.md).
5.2. Criar `tests/unit/validar.test.ts` com sessões de teste pequenas: uma correta e uma para cada regra quebrada, conferindo que o problema certo é apontado.
5.3. Commit: "Valida as sessões contra os princípios da missão".
```

### Validação: o que a máquina confere e o que uma pessoa confere

A validação separa o que um teste consegue conferir do que precisa de alguém lendo. Os testes cobrem isto:

```md arquivo="specs/2026-11-19-modelo-de-conteudo/validation.md" linhas="15-21" repo="AmancioNi/atlas-dados"
### O que os testes unitários precisam cobrir

- **Texto:** as três marcações, combinações, escape de HTML, link `javascript:` recusado, marcação sem fechamento mantida como texto.
- **Fontes:** todo título do registro aparece em `specs/fontes.md`; toda fonte da web tem link `https://`; ids únicos.
- **Caso de vendas:** 6 produtos, 5 clientes no ERP, 5 no CRM e 12 pedidos; ids únicos; integridade dos pedidos válidos; cada um dos 4 defeitos declarados existe nos dados; nenhum defeito fora da lista.
- **Validação:** `validarSessao` aponta cada regra quebrada numa sessão de teste e não aponta nada numa sessão correta.
- **Sessões 0 e 1:** `validarSessao` devolve lista vazia; o quiz da sessão 0 tem 5 situações e o da sessão 1 tem 8; os exemplos citam ids do caso de vendas que existem.
```

E uma parte fica com quem conhece o assunto, porque um teste não sabe se uma definição está certa:

```md arquivo="specs/2026-11-19-modelo-de-conteudo/validation.md" linhas="32-34" repo="AmancioNi/atlas-dados"
### Revisão técnica (instrutor)
- [ ] O instrutor leu `revisao.md` e confirmou as definições de OLTP, OLAP, ACID e Data Warehouse.
- [ ] As afirmações específicas do Oracle batem com o trecho citado da documentação.
```

Para essa leitura, a fase gera um arquivo de revisão com o texto das aulas em leitura corrida. Ninguém edita esse arquivo à mão: a correção é feita no conteúdo, e o arquivo é gerado de novo.

## O que fica de lição

- **A spec pode ser sobre conteúdo, não só sobre código.** O texto das aulas virou dado, e o dado tem testes.
- **Princípio bom vira regra verificável.** O que não dá para verificar no código vai para a lista manual, dizendo quem confere.
- **Spec muda, e a mudança fica registrada.** A troca dos dois modos pelo modo lição está no roadmap, com data.
