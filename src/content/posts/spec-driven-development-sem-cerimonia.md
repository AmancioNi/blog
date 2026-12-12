---
titulo: Spec-Driven Development sem cerimônia
descricao: O que é uma spec, os três níveis de SDD, o fluxo, o que faz uma spec boa, quando vale a pena e quando é marreta para quebrar noz. Com as críticas, o contraponto e as specs reais deste blog.
# A hora só ordena os posts do mesmo dia; a data mostrada é 11/12/2026.
data: 2026-12-11T16:00:00Z
tags: [sdd, specs, agentes]
---

"Spec-Driven Development" virou um daqueles termos que cada pessoa usa de um jeito. Para uns, é uma ferramenta cheia de comandos; para outros, é um `README` mais caprichado. Neste post eu junto o que as fontes da [palestra](../do-prompt-a-especificacao/) dizem, inclusive as críticas, e mostro como eu aplico aqui no blog. A minha conclusão adianto: o valor não está na cerimônia, está em deixar a intenção escrita num lugar que a pessoa revisora e o agente leiam, e em ter como verificar.

## O que é uma spec

Birgitta Böckeler, no artigo em que compara Kiro, Spec Kit e Tessl, propõe uma definição de trabalho: uma **spec** é um artefato estruturado, orientado a comportamento, escrito em linguagem natural, que descreve uma funcionalidade e serve de guia para agentes. É mais parecida com um PRD do que com um documento de arquitetura. E **SDD** é escrever essa spec antes do código, tratando-a como fonte de verdade para humanos e para a IA.

Ela separa a spec de outra coisa que costuma ser confundida com ela: o **memory bank** (o termo é do Cline), o contexto geral que vale para todas as sessões: arquivos de regras, descrição do produto, arquitetura. O `AGENTS.md` está desse lado. A spec vale para a tarefa que cria ou altera uma funcionalidade.

## Três níveis

Böckeler identifica três níveis de compromisso com a spec:

| Nível              | O que significa                                                             |
| ------------------ | --------------------------------------------------------------------------- |
| **Spec-first**     | A spec é escrita antes e usada na tarefa. Depois, pode ser abandonada       |
| **Spec-anchored**  | A spec é mantida depois da tarefa, para evoluir e manter a funcionalidade   |
| **Spec-as-source** | A spec é a fonte principal. A pessoa edita só a spec; o código é regenerado |

Todas as ferramentas que ela analisou eram spec-first; nem todas tentam os outros níveis. Deepak Babu Piskala, num relatório técnico de 2026, organiza a mesma classificação como um **espectro de autoridade**: do ad hoc (código primeiro, documentação depois, desvio comum) até spec-as-source. Quanto mais à direita, mais autoridade a spec tem e mais disciplina ela exige. Ele lembra que spec-as-source já é rotina em domínios com geração madura, como stubs gerados de OpenAPI. A Tessl, que vende ferramentas nessa linha, defende essa ponta como visão de futuro: software definido pelas specs, com o código gerado marcado como "não editar".

## O fluxo

O Spec Kit, do GitHub, popularizou um fluxo em quatro fases, cada uma com uma revisão humana. No anúncio do projeto, Den Delimarsky descreve assim:

1. **Specify:** o quê e por quê. Jornadas, experiência e critérios de sucesso, sem falar de tecnologia.
2. **Plan:** a stack, a arquitetura e as restrições.
3. **Tasks:** tarefas pequenas, revisáveis e testáveis isoladamente.
4. **Implement:** o agente implementa; a pessoa revisa mudanças focadas.

Piskala descreve um fluxo parecido (especificar, planejar, implementar, validar), com um detalhe que eu acho o mais importante: **cada fase produz um artefato que restringe a seguinte**. E, na validação, a pergunta é qual dos dois está errado. Se a spec estava errada, corrige-se a spec. Se o código diverge de uma spec válida, corrige-se o código.

Aqui no blog o fluxo é mais enxuto: cada fase tem três arquivos, e o roadmap diz isso logo na terceira linha:

```md arquivo="specs/roadmap.md" linhas="3"
As fases são pequenas de propósito. Cada uma ganha uma spec própria (`requirements.md`, `plan.md`, `validation.md`) antes de ser desenvolvida e é entregue numa branch `phase-N-nome`.
```

## O que faz uma spec boa

Piskala lista quatro qualidades: ser **orientada a comportamento**, **testável**, **sem ambiguidade** (leitores diferentes chegam à mesma interpretação) e **completa sem sobre-especificar**. E dá uma régua que eu uso sempre: detalhe só o necessário para remover a ambiguidade no seu contexto.

Addy Osmani, em _How to write a good spec for AI agents_, sugere cobrir seis áreas: comandos, testes, estrutura do projeto, estilo de código (com um exemplo real), fluxo de Git e **limites**. Para os limites, ele propõe três níveis que funcionam muito bem com agentes:

- **Sempre:** o que o agente faz sem perguntar (rodar os testes antes de propor o diff).
- **Perguntar antes:** o que precisa de aval (adicionar uma dependência).
- **Nunca:** o que não se faz (mexer na autenticação, editar os testes para passar).

Ele também recomenda pôr critérios de sucesso e casos de teste dentro da spec, quebrar specs grandes em menores (a "maldição das instruções": quanto mais regras, menos cada uma é seguida) e tratar a spec como algo vivo, versionado junto do código.

Na spec da demo das reservas, regra da aplicação e limite do agente convivem em poucas linhas:

```md arquivo="exemplos/reserva-de-salas/SPEC.md" linhas="9-12"
- Compare somente reservas ativas na mesma sala.
- Trate o período como [início, fim): inclui o início, exclui o fim.
- Retorne CONFLITO havendo sobreposição, ACEITAR sem sobreposição ou INVALIDO quando início >= fim.
- Não mude os testes nem instale dependências.
```

As três primeiras linhas são regra do produto e mudam quando o negócio muda. A última é limite do agente e muda quando o jeito de trabalhar muda. Separar as duas na cabeça ajuda a saber quem precisa aprovar cada alteração.

### "Não inclui" é metade da spec

Uma seção que eu aprendi a valorizar é a do que **fica de fora**. Ela protege contra o efeito do escopo que cresce sozinho: o agente que, pedindo uma API de reservas, entrega calendário, notificação e login. Na spec dos posts deste blog:

```md arquivo="specs/2026-12-09-posts/requirements.md" linhas="50-55"
## Não inclui

- Páginas por tag, busca, RSS, comentários, newsletter (fora do escopo da v1, ver [missão](../mission.md))
- MDX: os posts continuam em Markdown puro; o trecho de spec é feito no próprio destaque de código
- Imagens otimizadas e capa de post (entram quando o primeiro post precisar)
- O texto final do post do Atlas (Fase 4)
```

### Decisões com o porquê

Outra seção que paga o próprio custo é a de decisões, com o motivo de cada uma. Daqui a seis meses, o "por quê" é o que ninguém lembra:

<!-- prettier-ignore -->
```md arquivo="specs/2026-12-09-posts/requirements.md" linhas="66"
| Data                   | Formatada com `timeZone: 'UTC'`                                                 | O Astro lê `2026-12-09` como meia-noite UTC; sem isso, no Brasil a data aparece como dia 8                         |
```

## Quando vale a pena, e quando é excesso

Piskala propõe uma árvore de decisão simples:

1. Há IA envolvida, ou requisitos complexos? Se não, ad hoc resolve.
2. O sistema vai durar, ou tem várias pessoas mantendo? Se não, **spec-first** basta.
3. Se sim: gerar o código a partir da spec é viável e confiável? Se não, **spec-anchored**; se sim, **spec-as-source**.

Segundo ele, SDD vale com requisitos complexos, muitas pessoas mantendo, integrações, domínios regulados e modernização de legado. É excesso em protótipo descartável, projeto solo e curto, código exploratório e CRUD óbvio. A regra de ouro: **o mínimo de rigor que remove a ambiguidade no seu contexto.**

O whitepaper do Google, de Osmani, Saboo e Kartakis, enquadra isso como um espectro: do _vibe coding_ (prompt casual, verificação "parece funcionar?") à _agentic engineering_ (spec, arquitetura e verificação automática). O que mais diferencia as pontas, para eles, é como a saída é verificada. SDD é uma forma de andar para a direita desse espectro, não uma obrigação para toda tarefa.

## As críticas

Böckeler, que valoriza spec-first na própria prática, faz críticas que eu acho necessárias:

- **Marreta para quebrar noz.** Um workflow único para todos os tamanhos: um bug pequeno vira quatro histórias de usuário com dezesseis critérios.
- **Markdown demais.** Revisar muito texto verboso pode ser mais tedioso do que revisar código.
- **Falsa sensação de controle.** Nos testes dela, agentes ignoraram instruções ou as aplicaram demais. Uma checklist interpretada pela IA não é garantia.
- **Spec-as-source lembra o Model-Driven Development**, com o risco de somar a rigidez do MDD com o não determinismo dos LLMs: regenerar da mesma spec deu resultados diferentes.
- **"Spec" pode virar sinônimo de "prompt detalhado"**, e aí o termo perde o sentido.

Piskala acrescenta a armadilha que eu mais vejo: a **falsa confiança**. Teste da spec passando não garante software correto. Se a spec estiver errada, o código implementa fielmente a coisa errada.

E há um contraponto direto. Andre Dourado, num post chamado _Por que eu não uso SDD_, rejeita o microgerenciamento e a cerimônia, mas preserva requisitos, critérios e validação incremental. Não é um argumento contra escrever regras; é contra transformar isso em burocracia. Eu concordo com mais do que discordo.

## Evolução, não revolução

Piskala lembra a linhagem: TDD é especificação no nível da unidade; BDD é o ancestral direto (cenários executáveis com Gherkin); user stories com critérios de aceitação e _Definition of Done_ já são specs. Ele cita Bryan Finster, para quem SDD seria "BDD com outra marca", e conclui que é uma evolução. O que muda com agentes é a diferença entre um documento **consultivo** e um **imposto**: uma spec ligada a testes falha o build quando o código diverge.

É por isso que, neste blog, a parte que eu mais cuido é a validação. A da fase dos posts termina assim:

```md arquivo="specs/2026-12-09-posts/validation.md" linhas="38-42"
## Definição de pronto

- Todos os comandos automáticos passam e todos os itens manuais estão marcados.
- A Fase 2 está marcada como concluída no `roadmap.md`.
- `phase-2-posts` foi mesclada em `main`.
```

## Para começar amanhã

Sem ferramenta nenhuma, numa tarefa que importa:

1. Escreva a **intenção** em uma frase, e o que **não** é para fazer.
2. Escreva a **regra** que mais incomodaria se estivesse errada.
3. Escreva **um caso que passa e um que falha** na fronteira dessa regra.
4. Escreva os **limites** do agente: sempre, perguntar antes, nunca.
5. Peça ao agente para **rodar os testes antes e depois**, e mostrar a saída.

Se isso couber em vinte linhas, ótimo. A spec da demo da palestra tem dezesseis.

## Fontes

- Birgitta Böckeler, [_Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl_](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html), martinfowler.com, 15 out. 2025.
- Deepak Babu Piskala, [_Spec-Driven Development: From Code to Contract in the Age of AI Coding Assistants_](https://arxiv.org/abs/2602.00180), arXiv:2602.00180, 30 jan. 2026. Relatório técnico sem revisão por pares; os números de ganho citados nele não foram usados aqui.
- Den Delimarsky, [_Spec-driven development with AI: Get started with a new open source toolkit_](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/), GitHub Blog, 2 set. 2025, e [Spec Kit](https://github.com/github/spec-kit).
- Addy Osmani, [_How to write a good spec for AI agents_](https://addyosmani.com/blog/good-spec/), 13 jan. 2026.
- Osmani, Saboo e Kartakis, [_The New SDLC With Vibe Coding_](https://www.kaggle.com/whitepaper-the-new-SDLC-with-vibe-coding), Google/Kaggle, maio 2026. Texto de fornecedor.
- Andre Dourado, [_Por que eu não uso SDD_](https://www.linkedin.com/posts/andredourado_inteligenciaartificial-sdd-vibecoding-activity-7534190472563552257-Bxvn), LinkedIn. Opinião.
- Guy Podjarny, _How Tessl's Products Pioneer Spec-Driven Development_, Tessl, 16 set. 2025. Texto de fornecedor.
