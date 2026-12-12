---
titulo: 'O que o modelo vê: do token à janela de contexto'
descricao: Como um modelo de linguagem gera texto, por que ele não lembra de nada, por que mais contexto não é sempre melhor e as técnicas que existem para escolher o que entra na janela.
# A hora só ordena os posts do mesmo dia; a data mostrada é 11/12/2026.
data: 2026-12-11T17:00:00Z
tags: [contexto, modelos, agentes]
---

Na [palestra](../do-prompt-a-especificacao/) eu digo que quase tudo o que fazemos com agentes é engenharia para conviver com três propriedades do modelo: ele é matemática, não tem memória e tem atenção finita. Este post abre cada uma delas e chega à pergunta prática: **o que deve entrar na janela de contexto a cada passo do agente?**

## Do texto ao próximo token

O artigo _What Is An LLM?_, do AI Hero, descreve o modelo de um jeito que ajuda a desmistificar: um modelo é, essencialmente, um arquivo enorme de números, os **parâmetros**. Gerar texto é rodar uma conta com eles:

1. **Tokenização.** O texto é quebrado em tokens, e cada token vira um número de um vocabulário. Token nem sempre é palavra: no exemplo ilustrativo dos slides, "reserve" vira "res" e "erve". E dois modelos podem dividir a mesma frase de jeitos diferentes. O próprio artigo aponta o Tiktokenizer para ver isso acontecendo.
2. **A conta.** Os tokens passam por muitas somas e multiplicações com os parâmetros.
3. **Uma distribuição.** O resultado não é uma resposta: é uma probabilidade para cada token possível do vocabulário.
4. **Amostragem.** Uma estratégia escolhe um token. _Greedy_ pega sempre o mais provável; _top-K_ sorteia entre os K mais prováveis; _top-P_ sorteia entre os mais prováveis até somar a fração P; a **temperatura** deixa a escolha mais previsível (baixa) ou mais variada (alta).
5. **O laço.** O token escolhido entra no fim da entrada e a conta roda de novo. Por isso o modelo gera um token por vez.

De onde vêm os parâmetros? Do **pré-treinamento**, que os ajusta para prever o próximo token em muito texto, e do **pós-treinamento**, que transforma esse previsor num assistente que segue instruções. O artigo termina em interpretabilidade, a pesquisa que tenta entender o que acontece lá dentro, citando trabalhos da Anthropic.

Se quiser ver a conta, a [_LLM Visualization_](https://bbycroft.net/llm), de Brendan Bycroft, é um modelo 3D interativo de uma rede no estilo GPT rodando, passo a passo, com cada soma e multiplicação à vista. Segundo o README do projeto, a rede com pesos de verdade é pequena: ela ordena uma lista curta de letras A, B e C, um exemplo do minGPT de Andrej Karpathy. A estrutura é a mesma do GPT-2 e do GPT-3; muda o tamanho.

## As três propriedades

### É matemática

Birgitta Böckeler, na palestra _State of Play_, insiste: modelos são matemática impressionante e útil, mas não são mágica. A consequência prática é que **plausível não é correto**. A continuação mais provável de "reserve a sala para..." vem do que apareceu no treinamento. A regra da sua empresa sobre reservas às 11h nunca apareceu lá.

### Não tem memória

O modelo é _stateless_: não existe sessão dentro dele. Quem guarda a conversa é o programa em volta (o harness), que reenvia o histórico a cada turno, às vezes com cache. Conversa longa significa mais contexto reenviado a cada mensagem. E o produto pode escolher o que reenvia: não presuma que toda chamada recebe todo o histórico.

### A atenção é finita

A janela de contexto cresceu muito, mas isso tem um custo. A Anthropic descreve o _context rot_: conforme o número de tokens cresce, o modelo recupera pior cada informação específica. É um gradiente, não um precipício. O relatório _Context Rot_, da Chroma, trata da mesma degradação com entradas longas. Ryan Lopopolo, da OpenAI, explica com uma simplificação: na arquitetura, os pesos de atenção somam 1. Cada instrução a mais disputa o mesmo orçamento.

Uma distinção ajuda a não confundir problemas. **Caber** na janela não é o mesmo que **ser usado**. E **recuperar** um item não é o mesmo que **agregar** um conjunto. O estudo OOLONG, de Bertsch et al., avalia justamente raciocínio e agregação em entradas longas: achar a reserva certa é uma tarefa; comparar todas as reservas relevantes e concluir se existe conflito é outra. O estudo mede aquele teste; não mede a taxa de erro do seu agente. Mas a lição vale: se a pergunta é uma conta exata, a resposta é código determinístico, não uma janela maior.

## Prompt e contexto

A Anthropic chama de **engenharia de contexto** a progressão natural da engenharia de prompt. A engenharia de prompt trata de escrever e organizar instruções para uma chamada ou conversa. A de contexto trata de curar **todo o conjunto de tokens** disponível a cada inferência: instruções, ferramentas, dados externos, histórico, memória. E é iterativa: num agente, a janela é remontada a cada volta do laço.

Algumas recomendações do mesmo texto:

- **A altitude certa.** Nem frases vagas que supõem um contexto que o modelo não tem, nem uma lista rígida de "se isso, faça aquilo".
- **Exemplos canônicos** em vez de listas longas de regras.
- **Ferramentas sem sobreposição.** Se nem uma pessoa sabe qual ferramenta usar num caso, o agente também não vai saber.

O whitepaper do Google, _The New SDLC With Vibe Coding_, lista seis tipos de contexto: instruções, conhecimento, memória, exemplos, ferramentas e guardrails. E traz uma pergunta que eu acho a melhor régua: que informação uma pessoa nova no time precisaria para contribuir bem, e como eu codifico isso para a IA?

## O que está na janela agora

Se abrirmos a janela de um agente de programação no meio de uma tarefa, de cima para baixo:

| Camada                    | Quem escreve       | Observação                                                            |
| ------------------------- | ------------------ | --------------------------------------------------------------------- |
| System prompt do harness  | O fabricante       | Normalmente invisível para quem usa                                   |
| Instruções do projeto     | O time             | `AGENTS.md`, `CLAUDE.md`: normas, produto e fluxo misturados          |
| Descrição das ferramentas | Harness e MCPs     | Cada ferramenta ocupa espaço, usada ou não                            |
| Documentação e código     | Recuperação        | O que foi buscado para esta tarefa                                    |
| Histórico e saídas        | O próprio laço     | Testes, arquivos lidos, erros. Numa sessão longa, é o que mais cresce |
| Memória                   | Sessões anteriores | Quando existe                                                         |
| O seu pedido              | Você               | Muitas vezes a menor parte                                            |

Lamis Mukta, da Anthropic, resume por que isso importa: um modelo novo é mais inteligente, mas não sabe como a sua organização trabalha. Investir em contexto multiplica a inteligência que já está lá.

## Antecipado ou sob demanda

A principal decisão de projeto em engenharia de contexto é **quando** carregar cada coisa. O whitepaper do Google chama de contexto **estático** e **dinâmico**.

**Antecipado (estático).** Tudo no início da sessão, como o `CLAUDE.md` ou o `AGENTS.md`. Mukta conta que, na Anthropic, o `CLAUDE.md` foi "irrazoavelmente eficaz". O problema aparece quando o arquivo cresce: todo token está em toda interação, o contexto incha e a atenção se dilui.

**Sob demanda (dinâmico, _just in time_).** O agente guarda referências leves, como caminhos e links, e busca o conteúdo quando precisa, com `grep` ou `glob`. A Anthropic recomenda um híbrido: um arquivo curto antecipado, e o resto buscado.

**Skills** levam isso adiante com **revelação progressiva**: o agente vê só o nome e a descrição de cada skill, duas ou três frases, e carrega o corpo quando a tarefa pede. A imagem da Mukta: você não decora o dicionário de francês, você sabe que ele está na estante.

A OpenAI chegou ao mesmo lugar por outro caminho. No relato de Lopopolo sobre o experimento com o Codex, um `AGENTS.md` grande falhou: o excesso virava ruído, apodrecia e era difícil de verificar. Ficou um de umas cem linhas, usado como **mapa** para uma base de documentação versionada no repositório (arquitetura, planos de execução, especificações de produto), com linters que conferem se os documentos estão atualizados.

O próprio harness impõe um orçamento. A documentação do Codex, lida em 24/11/2026, descreve como ele monta as instruções do projeto: procura um `AGENTS.md` da raiz do repositório até a pasta atual, no máximo um por pasta, concatena da raiz para baixo (o mais próximo vem depois e prevalece) e, por padrão, limita o total a 32 KiB.

Vale um cuidado com a ideia de que "mais instrução é sempre melhor". O estudo de Gloaguen et al., _Evaluating AGENTS.md_, avaliou arquivos de contexto desse tipo e encontrou aumento médio de custo nas condições testadas. Ele não avalia SDD inteiro, e não diz que esses arquivos são inúteis; diz que eles custam, e que o custo precisa se pagar.

## Tarefas longas: compactar, anotar, delegar

E quando a tarefa dura horas e não cabe numa janela? A Anthropic descreve três técnicas:

- **Compactar.** Perto do limite, o histórico vira um resumo e a conversa recomeça dele. Lopopolo relata tarefas longas rodando assim, mas avisa: o contexto é destruído e reconstruído, e o importante precisa ser reapresentado.
- **Anotar.** O agente escreve o que aprendeu num arquivo fora da janela, como uma lista de tarefas ou notas, e relê quando precisa. A LangChain descreve uma variação: quando uma ferramenta devolve uma saída enorme, ela vai para um arquivo e na janela ficam só o começo e o fim.
- **Delegar.** Um coordenador passa uma pesquisa a um **subagente**, que trabalha numa janela limpa e devolve só um resumo curto. No relato de Luan Mello sobre o blog dele, oito subagentes trabalharam em paralelo na mesma spec.

Lopopolo leva a ideia ao limite: para o modelo, todo texto é prompt, inclusive o código do repositório. Com seis bibliotecas de log no projeto, o agente gasta atenção escolhendo; com uma só, ele segue o padrão. Padronizar também é engenharia de contexto.

## Um diagnóstico em três perguntas

Quando o agente erra, eu tento separar:

1. **Faltou informação?** A regra não estava em nenhum lugar que ele leu. Solução: escrever, num lugar que ele leia.
2. **Ele não usou o que recebeu?** A regra estava lá, perdida entre logs e mensagens, ou saiu numa compactação. Solução: menos ruído, regra mais perto do ponto de uso, ou um sensor que a confira.
3. **Fez a operação errada?** Tinha tudo e errou uma conta ou uma comparação. Solução: código determinístico e um teste. Não se resolve aritmética aumentando a janela.

Para a sala de reuniões da palestra, o contexto bom cabe em poucas linhas: a regra, a função atual, como o repositório representa horário e os testes. A pergunta que eu me faço é: **qual é o menor texto que diz se a reserva passa?**

## Fontes

- AI Hero, [_What Is An LLM?_](https://www.aihero.dev/what-is-an-llm), atualizado em 17 mar. 2025.
- Brendan Bycroft, [_LLM Visualization_](https://bbycroft.net/llm), e o README do repositório [`bbycroft/llm-viz`](https://github.com/bbycroft/llm-viz).
- Birgitta Böckeler, _State of Play: AI Coding Assistants_, AI Native DevCon, jun. 2026.
- Anthropic, [_Effective context engineering for AI agents_](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), 29 set. 2025. Texto de fornecedor.
- Hong, Troynikov e Huber, [_Context Rot_](https://www.trychroma.com/research/context-rot), Chroma. Texto de fornecedor.
- Bertsch et al., [_OOLONG: Evaluating Long Context Reasoning and Aggregation Capabilities_](https://arxiv.org/html/2511.02817v2), v2.
- Gloaguen et al., [_Evaluating AGENTS.md_](https://arxiv.org/abs/2602.11988v3), v3.
- Lamis Mukta, _Learning while you sleep: Beyond memory to dreaming_, AI Native DevCon, jun. 2026. Palestra de fornecedor.
- Ryan Lopopolo, [_Harness engineering: leveraging Codex in an agent-first world_](https://openai.com/index/harness-engineering/), OpenAI, 11 fev. 2026, e a palestra na AI Native DevCon, jun. 2026. Relatos de fornecedor.
- Osmani, Saboo e Kartakis, [_The New SDLC With Vibe Coding_](https://www.kaggle.com/whitepaper-the-new-SDLC-with-vibe-coding), Google/Kaggle, maio 2026. Texto de fornecedor.
- Trivedy, [_The Anatomy of an Agent Harness_](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness), LangChain, 10 mar. 2026. Texto de fornecedor.
- Luan Mello, [_A Engenharia por trás deste blog: SDD e Harness em um workflow 100% IA_](https://luanmds.com/posts/engenharia-blog-sdd-harness/), 9 maio 2026. Relato individual.
- OpenAI, [documentação do Codex](https://learn.chatgpt.com/docs/codex/cli), lida em 24 nov. 2026.
