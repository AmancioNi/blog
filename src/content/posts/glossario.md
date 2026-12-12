---
titulo: 'Glossário: do token ao harness'
descricao: Os termos da palestra e da série em uma ou duas frases cada, com a fonte de cada definição e o post em que o assunto é aprofundado.
# A hora só ordena os posts do mesmo dia; a data mostrada é 11/12/2026.
data: 2026-12-11T12:00:00Z
tags: [glossario, agentes, sdd]
---

Os termos que aparecem na [palestra](../do-prompt-a-especificacao/) e na série _Da intenção ao agente_, na ordem em que um depende do outro. Muitos ainda não têm definição única; quando as fontes divergem, as duas leituras estão aqui. Entre parênteses, de onde vem a definição.

## O modelo

**Token.** O pedaço de texto com que o modelo trabalha. Nem sempre é uma palavra, e cada modelo divide o texto do seu jeito. (AI Hero)

**Parâmetros.** Os números que o modelo aprendeu no treinamento. Gerar texto é fazer contas com eles. (AI Hero)

**Amostragem.** Como se escolhe o próximo token a partir das probabilidades: _greedy_ (sempre o mais provável), _top-K_, _top-P_ e temperatura. (AI Hero)

**Pré-treinamento e pós-treinamento.** O primeiro ajusta o modelo para prever o próximo token em muito texto; o segundo o transforma num assistente que segue instruções. (AI Hero)

**Modelo de linguagem (LLM).** Uma função estatística que recebe tokens e calcula o próximo provável. É matemática, não mágica. (Böckeler)

**Stateless.** O modelo não guarda sessão. Quem guarda a conversa é o programa em volta, que reenvia o histórico a cada turno. (Böckeler)

**Janela de contexto.** O conjunto de tokens que o modelo recebe numa chamada. Cresceu muito, mas caber nela não garante ser usado. (Böckeler; Anthropic)

**Context rot.** A queda na capacidade de recuperar cada informação conforme a janela enche. Um gradiente, não um precipício. (Anthropic; Chroma)

Aprofundamento: [O que o modelo vê](../o-que-o-modelo-ve/).

## Do assistente ao agente

**Assistente.** Um modelo numa interface (autocomplete, chat) que responde a pedidos; quem executa é a pessoa. (Síntese da série, a partir de Böckeler)

**LLM aumentado.** O bloco básico dos sistemas com agentes: um modelo com acesso a recuperação de informação, ferramentas e memória. (Anthropic)

**Workflow.** Um sistema em que o código define a sequência de passos, e os modelos e ferramentas são chamados dentro dela. (Anthropic)

**Agente.** Um sistema em que o modelo decide o próprio processo e o uso de ferramentas, com base no que observa. Na prática, workflow e agente formam um contínuo. (Anthropic)

**Harness.** Tudo o que envolve o modelo para ele funcionar como agente: system prompt, ferramentas, orquestração, cache, interface, extensões, observabilidade. Na fórmula da LangChain, agente = modelo + harness. (Böckeler; LangChain)

**MCP (Model Context Protocol).** Um protocolo que padroniza a conexão de agentes com recursos e ferramentas externas. Usar MCP não torna nada mais autônomo nem substitui procedimento e controles. (Documentação do MCP)

## Contexto

**Engenharia de prompt.** Escrever e organizar instruções para uma chamada ou conversa. (Anthropic)

**Engenharia de contexto.** Curar todo o conjunto de tokens disponível a cada inferência: instruções, ferramentas, dados, histórico, memória. A progressão natural da engenharia de prompt. (Anthropic)

**Contexto estático e dinâmico.** Estático: sempre carregado, como o `AGENTS.md`. Dinâmico: buscado sob demanda, como skills e resultados de ferramentas. (Google, _The New SDLC With Vibe Coding_)

**Just-in-time retrieval.** Guardar referências leves (caminhos, links) e carregar o conteúdo só quando precisa. (Anthropic)

**`AGENTS.md`.** Um arquivo de instruções do projeto, lido pelo agente no início da sessão. Funciona melhor curto, como mapa para o resto da documentação. (OpenAI; documentação do Codex)

**Skill.** Uma pasta com instruções (`SKILL.md`), referências e scripts. O agente vê só o nome e a descrição, e carrega o resto quando a tarefa pede. (Agent Skills; Zhang e Murag)

**Revelação progressiva** (_progressive disclosure_). Mostrar ao agente primeiro o resumo e só depois o detalhe, quando for relevante. (Anthropic; Mukta)

**Compactação.** Resumir o histórico perto do limite da janela e recomeçar a partir do resumo. (Anthropic)

**Subagente.** Um agente que recebe uma tarefa numa janela limpa e devolve só um resumo, protegendo a janela de quem o chamou. (Anthropic)

**Memória in-band e dreaming.** Na memória in-band, o agente lê e escreve memória durante a própria sessão. Dreaming é um processo à parte, em lote, que analisa sessões passadas e propõe mudanças na memória para uma pessoa aprovar. Não muda os pesos do modelo. (Mukta, relato de fornecedor)

## Especificação

**Spec.** Um artefato estruturado, orientado a comportamento, em linguagem natural, que descreve uma funcionalidade e guia agentes. Vale para uma tarefa ou funcionalidade. (Böckeler)

**Memory bank.** O contexto que vale para todas as sessões (regras, produto, arquitetura). Diferente da spec, que vale para uma tarefa. (Böckeler, termo do Cline)

**Spec-Driven Development (SDD).** Escrever a spec antes do código e tratá-la como fonte de verdade para humanos e para a IA. (Böckeler)

**Spec-first, spec-anchored, spec-as-source.** Os três níveis: a spec guia a tarefa e pode ser abandonada; a spec é mantida junto do código; só a spec é editada e o código é regenerado. (Böckeler)

**Vibe coding.** Aceitar a saída da IA sem ler o código. O próprio Andrej Karpathy, que cunhou o termo em fevereiro de 2025, o via como algo para projetos descartáveis. (Karpathy)

**Agentic engineering.** A ponta disciplinada do espectro: spec, arquitetura e verificação com testes, CI e evals. (Google, _The New SDLC With Vibe Coding_)

**Problema dos 80%.** O agente gera rápido a maior parte; os 20% restantes (casos de borda, regra de negócio, integração) exigem contexto e é onde estão os erros conceituais. (Google, _The New SDLC With Vibe Coding_)

Aprofundamento: [Spec-Driven Development sem cerimônia](../spec-driven-development-sem-cerimonia/).

## Harness engineering

**Harness engineering.** Duas leituras: tornar legível o que é bom trabalho e mostrar isso ao agente na hora certa (Lopopolo); ou engenharia de contexto para agentes de programação, mais mecanismos de feedback (Böckeler).

**Guides e sensors.** Guides agem antes (feedforward): convenções, instruções. Sensors agem depois (feedback): testes, linters, revisão. (Böckeler)

**Computacional e inferencial.** Computacional: determinístico, na CPU, como testes e linters. Inferencial: um modelo julgando, mais caro e não determinístico. (Böckeler)

**LLM como juiz.** Um modelo avaliando a saída de outro. Útil para o que é subjetivo; não é teste determinístico. (Google; Böckeler)

**Garbage collection.** Revisões periódicas que pegam o desvio acumulado (modularidade, dependências, segurança) e abrem correções pequenas. (OpenAI)

Aprofundamento: [Harness engineering](../harness-engineering/).

## Riscos

**P × I × D.** Probabilidade de a IA errar, impacto do erro e detectabilidade. Os três juntos dizem quanto supervisionar. (Böckeler)

**In, on e out of the loop.** A pessoa acompanha cada passo, supervisiona o processo, ou não participa. (Böckeler)

**Dívida cognitiva.** Não entender mais a estrutura do próprio código. (Böckeler)

**Cognitive surrender (rendição cognitiva).** Quando a IA passa a tomar a decisão, e não só a executar uma subtarefa. (Shaw e Nave, preprint; Böckeler)

Aprofundamento: [Até onde delegar](../ate-onde-delegar/).

## Fontes

As fontes completas, com links, estão em cada post de aprofundamento e na [página da palestra](../../palestras/).
