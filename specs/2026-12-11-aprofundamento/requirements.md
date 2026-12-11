# Fase 6 — Aprofundamento · Requisitos

Fase 6 do [roadmap](../roadmap.md). Pedido da Nikolly em 11/12/2026: o blog estava no ar, mas com conteúdo raso. Esta fase transforma o material de pesquisa da série e da palestra em textos completos, para quem sair da palestra encontrar aqui a explicação inteira, e não só os slides.

A Nikolly autorizou a IA a ajustar o que fosse necessário enquanto ela estivesse fora. O `push` continua sendo dela, e é nele que ela revisa o texto antes de publicar (princípio 4 da [missão](../mission.md)).

Branch: `phase-6-aprofundamento`.

## De onde vem o conteúdo

Nada nesta fase é pesquisa nova. Todo fato vem de um destes arquivos, já conferidos antes:

| Material                                    | Onde está                                                                          |
| ------------------------------------------- | ---------------------------------------------------------------------------------- |
| Inventário e notas das fontes da série      | `videoaula-sdd/SOURCES.md`, `KNOWLEDGE_MAP.md` e `analise/fontes/*.md`             |
| Fontes complementares da palestra           | `palestra_devconverge/_trabalho/fontes_complementares.md`                          |
| Dossiê de pesquisa da palestra              | `Pacote_de_Palco_DevConverge/.../Dossie_de_pesquisa_e_fontes.md`                   |
| Roteiro de palco (falas de cada slide)      | `Do_prompt_a_especificacao_Palco.html`, objeto `NOTES`                             |
| Demo das reservas (spec, código, testes)    | `Pacote_de_Palco_DevConverge/.../demo/`                                            |
| Trajetória da Nikolly                       | Portfólio `namancio.com.br`, escrito por ela (`AmancioNi.github.io/index.html`)    |
| Como o blog foi feito                       | `specs/` deste repositório e o histórico do Git                                    |
| Como o modelo funciona por dentro (slide 3) | AI Hero, _What Is An LLM?_, e Brendan Bycroft, _LLM Visualization_, lidos em 11/12 |

## Inclui

### Posts novos

| Post                                                   | O que aprofunda                                                                                                                                |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Do prompt à especificação: a palestra em texto         | A palestra inteira, na ordem dos slides, com a demo das reservas e o que ela prova e não prova                                                 |
| O que o modelo vê: do token à janela de contexto       | Como o modelo gera texto, as três propriedades (matemática, sem memória, atenção finita), o que entra na janela e as técnicas de contexto      |
| Spec-Driven Development sem cerimônia                  | Definição, os três níveis, o fluxo, o que faz uma spec boa, quando vale e quando é excesso, as críticas e o contraponto                        |
| Harness engineering: o ambiente que ensina o agente    | As definições, guides e sensors, onde pôr cada verificação, os mecanismos (AGENTS.md, skills, MCP, subagentes, hooks), memória e os três casos |
| Até onde delegar: risco, revisão e cognitive surrender | O modelo de risco, os custos além dos tokens, os custos cognitivos e as tensões entre as fontes                                                |
| Do repositório ao domínio: as Fases 2 a 5 deste blog   | Continuação do post de 09/12, com trechos reais das specs e o que a validação pegou em cada fase                                               |
| Glossário: do token ao harness                         | Cada termo da palestra em uma ou duas frases, com a fonte                                                                                      |

Cada post traz: data, tags, fontes no fim e, quando a afirmação vem de fornecedor, relato individual ou preprint, essa natureza dita no texto.

### A demo dentro do repositório

`exemplos/reserva-de-salas/`: a spec, as duas versões de `reservas.cjs` e a suíte de testes da palestra, iguais aos arquivos do palco. Os posts citam esses arquivos com o bloco de trecho de spec, conferido por teste. Um teste de unidade roda a suíte contra as duas versões e confirma 4 de 5 na inicial e 5 de 5 na ajustada.

### Páginas

| Página    | Mudança                                                                                                       |
| --------- | ------------------------------------------------------------------------------------------------------------- |
| Início    | "Posts recentes" com os três mais novos, no lugar de um só                                                    |
| Palestras | O post da palestra em texto como primeira leitura; as fontes do apêndice dos slides entram na lista de fontes |
| Série     | Cada episódio indica o post que já cobre o mesmo assunto                                                      |
| Sobre     | A trajetória, com o texto do portfólio da Nikolly, no lugar do "em breve"                                     |

### Specs

- `roadmap.md`: Fase 6, e os estados atrasados corrigidos (revisão de segurança e Fase 5 já concluídas).

## Não inclui

- O post do Atlas (Fase 4). Continua rascunho: é a Nikolly quem escreve, e a missão deixa em aberto o que contar do Atlas.
- Episódios E2 a E5 da série. Só o E1 está publicado; os outros continuam "em breve".
- Material privado: o NotebookLM, o PDF de Glaucia Lemos e as transcrições automáticas não são publicados. O PDF da Glaucia é citado pelo nome, como nos slides, sem link.
- Qualquer número que as próprias fontes marcam como fraco: percentuais do DORA, estatísticas de blogs citadas no whitepaper do Google, os ganhos do relatório de Piskala.
- Comando ou recurso do Codex que não esteja na documentação lida em 24/11/2026.

## Regras de texto

1. **Não inventar.** Toda afirmação de terceiro tem fonte na lista do post. Relato de fornecedor é dito como relato.
2. **Citação curta.** No máximo uma frase curta entre aspas por fonte; o resto é paráfrase.
3. **Primeira pessoa só para o que é da Nikolly.** "Eu" aparece para a palestra, a demo, o blog e a trajetória, que são dela. Nenhuma experiência pessoal nova é inventada.
4. **Os números da demo são da demo.** 4/5 e 5/5 vêm de um ensaio local, não de uma execução do Codex.

## Decisões

- **Sem rascunho:** os posts entram como publicados, porque a revisão da Nikolly acontece antes do `push`. Se ela não aprovar um post, basta pôr `rascunho: true`.
- **Data:** todos com 11/12/2026, véspera da palestra.
- **Fontes novas na página da palestra:** vêm do dossiê e do apêndice dos slides. A lista fechada do `palestras.test.ts` cresce de propósito, e o `conferir-links` confere cada uma.
