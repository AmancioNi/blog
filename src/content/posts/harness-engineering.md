---
titulo: 'Harness engineering: o ambiente que ensina o agente'
descricao: Por que o erro do agente volta amanhã, o que é harness, guides e sensors, onde pôr cada verificação, skills, MCP, memória e três experimentos de 2026 com as ressalvas de cada um. E o harness deste blog.
# A hora só ordena os posts do mesmo dia; a data mostrada é 11/12/2026.
data: 2026-12-11T15:00:00Z
tags: [harness, agentes, testes]
---

Quando uma pessoa nova no time erra um componente, eu comento no PR uma vez e ela aprende. Com um agente, o comentário morre no fim da sessão. Amanhã, o mesmo erro volta. Na [palestra](../do-prompt-a-especificacao/) esse é o ponto de partida do bloco de harness, e este post é a versão longa: o que o termo quer dizer, como organizar o que está ao nosso alcance, e o que os relatos de 2026 mostram, com as ressalvas que eles mesmos fazem.

## Uma palavra, duas definições

_Harness_ quer dizer arreio, um equipamento de contenção. Em agentes de programação, é tudo o que envolve o modelo para ele funcionar como agente. Birgitta Böckeler lista: o system prompt (que nem vemos), as ferramentas para ler, editar e buscar código, a orquestração de subagentes, o cache, a interface, os pontos de extensão e a observabilidade. A LangChain resume numa fórmula: **agente = modelo + harness**. Se você não é o modelo, você é o harness.

Böckeler organiza tudo numa tríade: o **modelo**, o **harness** e o **contexto** que você fornece. E faz um alerta: não confunda interface com qualidade. Uma ferramenta não é boa por rodar no terminal; é boa pelo que o harness faz por baixo.

Quando se fala em **harness engineering**, há duas leituras que convivem:

- **Ryan Lopopolo**, da OpenAI, que diz ter cunhado o termo: tornar legível o que significa fazer um bom trabalho, e mostrar isso ao agente na hora certa, ao longo da tarefa.
- **Böckeler**: em boa medida, engenharia de contexto para agentes de programação, mais os mecanismos de feedback. No artigo dela sobre o tema, o foco é o harness **do usuário**: a parte que nós controlamos (regras, skills, linters, hooks), distinta do harness embutido na ferramenta.

## Por que construir um harness

Mitchell Hashimoto, em fevereiro de 2026, descreveu o passo que ele chama de _engineer the harness_: toda vez que o agente erra, engenheirar uma solução para que ele nunca repita o erro. Às vezes é uma linha no `AGENTS.md`, nascida de um mau comportamento observado; às vezes é um script que deixa o agente verificar o próprio trabalho. Lopopolo diz o mesmo de outro jeito: nunca dar o mesmo comentário de revisão duas vezes.

O relato da OpenAI sobre o experimento com o Codex (cerca de cinco meses construindo um produto interno sem código escrito à mão) tem uma observação que eu acho a mais útil de todas: o começo foi mais lento do que o esperado, não porque o agente fosse incapaz, mas porque **o ambiente estava subespecificado**. A pergunta passou a ser: que capacidade está faltando? E o próprio agente construía a correção.

O whitepaper do Google e o texto da LangChain vão na mesma direção: a maioria das falhas de agente, examinadas com honestidade, são falhas de configuração. A LangChain relata ter subido o próprio agente do Top 30 para o Top 5 no Terminal Bench 2.0 mudando só o harness, sem trocar o modelo. É um relato do fornecedor sobre o próprio produto, e eu o cito assim.

## Guides e sensors

O modelo mental de Böckeler tem dois eixos. O primeiro é **quando** a intervenção age:

- **Guides (feedforward)** agem antes: antecipam o que o agente deve fazer ou evitar. Convenções, contexto de produto, instruções de fluxo.
- **Sensors (feedback)** agem depois: observam o que o agente produziu e disparam autocorreção antes de um humano olhar.

Só feedback repete erros; só feedforward nunca descobre se as regras funcionaram. O segundo eixo é **quem** executa:

- **Computacional:** determinístico, rápido, barato, na CPU. Testes, linters, verificação de tipos, análise estrutural, codemods.
- **Inferencial:** um modelo julgando. Mais lento, mais caro, não determinístico, mas capta semântica.

|                   | Guide (antes)                            | Sensor (depois)                                |
| ----------------- | ---------------------------------------- | ---------------------------------------------- |
| **Computacional** | Codemods (como o OpenRewrite), templates | Testes, linters, testes estruturais (ArchUnit) |
| **Inferencial**   | Convenções no `AGENTS.md`, skills        | Skill ou agente de revisão, LLM como juiz      |

Dois exemplos dela que eu uso muito:

- Em vez de escrever "não use `console.log`" nas instruções, uma **regra de lint** cuja mensagem de erro aponta o logger certo. Um erro raro sai mais barato num sensor do que ocupando contexto o tempo todo.
- Uma skill com as convenções de camadas do backend pode virar uma **ferramenta de análise de imports** que detecta violação de modularidade.

E um exemplo real do lado inferencial, do relato de Luan Mello sobre o blog dele: o revisor automático do PR achou um build Docker rodando como root e cores escritas fora das variáveis do design system, coisas que o agente que escreveu o código deixou passar.

Lopopolo acrescenta um detalhe sobre sensors para agentes: lints e testes feitos para pessoas não servem do mesmo jeito. Para agentes, assuma saída truncada e escreva **mensagens de erro que dizem o porquê e o que fazer**, apontando para a documentação. Uma verificação que falha explicando vira instrução no momento exato em que é necessária.

## Onde pôr cada verificação

Böckeler sugere pensar no caminho até produção:

1. **Na sessão**, antes do commit: sensores baratos e rápidos.
2. **No PR**: sensores inferenciais extras, como agentes revisores.
3. **No CI**: evitar sensores inferenciais. Ninguém quer um verde ou vermelho que dependa da interpretação de um modelo.
4. **Revisões periódicas** (a OpenAI chama de _garbage collection_): uma passada semanal por modularidade, dependências e segurança, para pegar o desvio que se acumula.
5. **Em produção**: observabilidade.

Lopopolo descreve uma postura que parece o oposto, e não é. Para economizar o próprio tempo síncrono, ele põe as intervenções humanas o mais à direita possível, e sobe uma escada de durabilidade: descartar o PR e mudar o prompt (nada durável), escrever documentação, um agente revisor julgando cada diff, e por fim lints e testes. Uma regra só vai para a esquerda quando é esquecida com frequência. Os dois concordam no essencial: **automatizar cedo o que é barato e determinístico, e reservar a atenção humana para o que só ela resolve.**

## O ciclo de execução

Lopopolo conta que a parte mais importante do `AGENTS.md` dele é uma lista numerada de passos que o agente segue em toda sessão, em três fases:

1. **Antes (grounding):** ler a documentação e o ticket, os registros de decisão e os documentos de design, as jornadas críticas de usuário. Lento de propósito.
2. **O meio:** escrever código, rodar testes, explorar. As saídas das ferramentas trazem o agente de volta ao padrão.
3. **Depois:** revisão, com evidência. Ele trata o agente como um colega que precisa **convencer** alguém a fazer o merge: logs, capturas de tela, um vídeo reproduzindo a correção.

No artigo da OpenAI, a revisão do experimento era majoritariamente de agente para agente, com poucos bloqueios para o merge. O próprio texto diz que isso seria irresponsável num ambiente de baixo volume, e que esse nível de autonomia não deve ser generalizado sem investimento parecido no ambiente.

## Os mecanismos e o que cada um resolve

Böckeler chama o momento atual de _storming_: há um ano o mecanismo principal eram arquivos de regras; hoje há vários. Organizo pela função:

| Mecanismo                    | O que resolve                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------ |
| `AGENTS.md`, `CLAUDE.md`     | Contexto sempre presente: o mapa do projeto, curto                             |
| Skills e documentação        | Contexto sob demanda, com revelação progressiva                                |
| MCP                          | Acesso padronizado a sistemas externos (dados, ferramentas)                    |
| Subagentes                   | Proteção da janela: uma tarefa numa janela limpa, que devolve só um resumo     |
| Hooks                        | Ações automáticas em eventos do agente, como rodar testes depois de uma edição |
| Testes, linters, CI          | Sensores computacionais                                                        |
| Agentes ou skills de revisão | Sensores inferenciais                                                          |

### Skills

Uma skill é uma pasta com um `SKILL.md` (nome, descrição e instruções), e opcionalmente referências e scripts. O agente vê só o nome e a descrição; carrega o resto quando a tarefa pede. Barry Zhang e Mahesh Murag defendem numa palestra chamada _Don't Build Agents, Build Skills Instead_ que não é preciso multiplicar agentes para empacotar procedimentos de domínio: um agente geral com boas skills reaproveita procedimento e recursos. No exemplo deles, uma tarefa repetida de criar slides deixa de regenerar código toda vez.

Isso não contradiz os desenhos com vários agentes. Separar quem executa de quem avalia pode fazer sentido por responsabilidade ou por independência, quando a tarefa justifica. A divisão que eu levo para o dia a dia: **a regra mora na spec, o procedimento na skill, os limites no harness.**

E MCP não substitui nada disso: ele padroniza a conexão com recursos e ferramentas, não o procedimento nem os controles.

### Memória e dreaming

Lamis Mukta, da Anthropic, contou como a empresa evoluiu a memória dos agentes: o `CLAUDE.md` no início da sessão; ferramentas de memória que o agente lê e escreve durante a tarefa; skills; e memória como sistema de arquivos, com busca. Em produção, com muitos agentes, apareceram problemas novos: escrita concorrente, um erro gravado na memória que se espalha para todos, memórias obsoletas ou injetadas de propósito. Daí os princípios dela: versionar (com rollback e registro de quem mudou e por quê), controlar concorrência, separar permissões (contexto da organização só leitura; rascunho individual livre).

E o que ela chama de **dreaming**: um processo à parte, em lote, que lê as transcrições de um período e a memória atual, encontra padrões (o mesmo erro em todos os agentes, um tema que falta) e **propõe** mudanças, que uma pessoa aceita ou rejeita. Dois cuidados: é uma palestra de fornecedor, sem números de resultado; e dreaming não muda os pesos do modelo, reescreve memória externa. Lopopolo descreve um plano parecido: capturar todo feedback humano (comentários de revisão, builds quebrados, exceções em produção) como sinal de contexto que faltou, e processar isso de noite.

## Três experimentos, com as ressalvas

O material de Glaucia Lemos, _Beyond SDD / 2027_, aponta três casos de 2026 que ajudam a ver o harness funcionando. Cada um com o seu recorte:

| Caso                                                  | O que ilustra                                                                 | Como não exagerar                                                                                  |
| ----------------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **StrongDM**, _Software Factories_                    | Cenários de ponta a ponta separados do código que o agente altera             | É o experimento desse time. Ausência de revisão humana e custo de tokens não são norma             |
| **OpenAI**, _Harness engineering_                     | Produto experimental com Codex, repositório legível pelo agente, restrições   | Não significa ausência de intervenção humana. Escala e estimativas são autorrelato                 |
| **Anthropic**, _Harness design for long-running apps_ | Planejador, gerador e avaliador em tarefas longas, com critérios de avaliação | Evidência naquele desenho. Não prova que três agentes sejam necessários; avaliador LLM não é teste |

## O harness deste blog

Este blog é pequeno, mas tem um harness, e quase todo ele nasceu de um erro. Na Fase 1, todos os testes passavam e as capturas de tela mostraram palavras grudadas no rodapé. O defeito virou um teste que procura isso em todas as rotas, e na fase seguinte o mesmo teste pegou outro caso:

```md arquivo="specs/2026-12-09-projetos-serie-palestra/validation.md" linhas="34"
- **Espaço antes do selo das fontes.** O teste de espaços apontou "jun. 2026Palestra de fornecedor": o Astro apagou a quebra de linha entre a data e o selo. Corrigido com `{' '}`.
```

Os posts citam specs, e uma citação pode envelhecer quando a spec muda. Então um teste confere cada trecho:

```md arquivo="specs/2026-12-09-posts/validation.md" linhas="35"
- 09/12/2026: além do que a spec pedia, `trechos-dos-posts.test.ts` confere que cada trecho citado num post é idêntico às linhas do arquivo de verdade. Conferido alterando um número do post de propósito: o teste falhou no trecho certo.
```

Os sensores computacionais daqui: contraste de cada par de cores; palavras grudadas; trechos de spec idênticos ao arquivo; nenhum recurso de outro domínio; política de segurança (CSP) em todas as páginas; e, desde esta fase, a demo das reservas, que confirma 4 de 5 na versão inicial e 5 de 5 na ajustada. Os testes de unidade rodam no workflow antes de cada publicação; os de ponta a ponta, no navegador, são condição para mesclar cada fase. Os guides são as specs. A revisão humana, que é minha, fica no fim: nenhuma fase é mesclada sem eu aprovar.

## Fontes

- Birgitta Böckeler, _State of Play: AI Coding Assistants_, AI Native DevCon, jun. 2026, e [_Harness engineering for coding agent users_](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering.html), martinfowler.com, 2 abr. 2026.
- Ryan Lopopolo, _Harness Engineering: How to Build Software When Humans Steer and Agents Execute_, AI Native DevCon, jun. 2026, e [_Harness engineering: leveraging Codex in an agent-first world_](https://openai.com/index/harness-engineering/), OpenAI, 11 fev. 2026. Relatos de fornecedor.
- Mitchell Hashimoto, [_My AI Adoption Journey_](https://mitchellh.com/writing/my-ai-adoption-journey), 5 fev. 2026.
- Trivedy, [_The Anatomy of an Agent Harness_](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness), LangChain, 10 mar. 2026. Texto de fornecedor.
- Osmani, Saboo e Kartakis, [_The New SDLC With Vibe Coding_](https://www.kaggle.com/whitepaper-the-new-SDLC-with-vibe-coding), Google/Kaggle, maio 2026. Texto de fornecedor.
- Lamis Mukta, _Learning while you sleep: Beyond memory to dreaming_, AI Native DevCon, jun. 2026. Palestra de fornecedor.
- Barry Zhang e Mahesh Murag, [_Don't Build Agents, Build Skills Instead_](https://ai.engineer/talks/CEvIs9y1uog-agent-skills), AI Engineer, e a [especificação do formato Agent Skills](https://agentskills.io/specification).
- [Documentação do MCP](https://modelcontextprotocol.io/docs/getting-started/intro).
- Luan Mello, [_A Engenharia por trás deste blog: SDD e Harness em um workflow 100% IA_](https://luanmds.com/posts/engenharia-blog-sdd-harness/), 9 maio 2026. Relato individual.
- Glaucia Lemos, _Beyond SDD / 2027: SDD, sozinho, já não é suficiente!_, material não publicado.
- StrongDM, [_Software Factories and the Agentic Moment_](https://factory.strongdm.ai/), 6 fev. 2026.
- Prithvi Rajasekaran, [_Harness design for long-running application development_](https://www.anthropic.com/research/harness-design-long-running-apps), Anthropic, 24 mar. 2026. Texto de fornecedor.
