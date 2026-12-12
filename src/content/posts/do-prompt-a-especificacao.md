---
titulo: 'Do prompt à especificação: a palestra em texto'
descricao: A palestra da DevConverge LATAM HER inteira, na ordem dos slides. Do token ao agente, do contexto ao harness, e uma demo pequena que mostra onde uma regra não escrita vira bug.
# A hora só ordena os posts do mesmo dia; a data mostrada é 11/12/2026.
data: 2026-12-11T18:00:00Z
tags: [palestra, sdd, agentes, contexto, harness]
---

Este é o texto da palestra _Do prompt à especificação: dominando SDD com Codex e Claude Code_, que apresentei na DevConverge LATAM HER em 12/12/2026. Ele segue a ordem dos slides, mas com o que não cabe em 50 minutos: as ressalvas de cada fonte, o código da demo e o que ela não prova. Os slides estão na [página da palestra](../../palestras/). Cada bloco desta palestra tem um post próprio, mais longo, indicado no fim de cada seção.

## A frase do dia corrido

Começo com uma frase que eu mandaria a um agente entre duas reuniões:

> Crie uma API para reservar salas de reunião.

Ela parece completa. Agora imagine que a sala A já está reservada das 10h às 11h, e chega um pedido para a mesma sala das 10h30 às 11h30. O que a aplicação deveria fazer? Bloquear, oferecer outro horário, colocar numa fila? Todas são respostas legítimas. E tem casos que a frase nem toca:

- A próxima reunião começa às 11h em ponto, quando a anterior termina. Conflita?
- O mesmo pedido das 10h30, mas para a sala B?
- Alguém pede para começar e terminar no mesmo horário?
- E uma reserva cancelada, ainda bloqueia o horário?

Duas implementações bem escritas podem dar respostas diferentes para essas perguntas e, mesmo assim, passar em testes que só conferem se a reserva foi salva. A diferença não estava escrita em lugar nenhum. É disso que a palestra trata: como deixar claro, antes de delegar, o que o software deve fazer, sem escrever um documento de vinte páginas. Para chegar lá, começo pelo básico.

## O modelo: matemática, sem memória, atenção finita

Um modelo de linguagem recebe texto quebrado em **tokens**, pedaços que nem sempre são palavras, e calcula uma probabilidade para cada token possível do vocabulário. Uma estratégia de amostragem escolhe um deles, ele entra no fim da entrada, e a conta roda de novo. O modelo gera um token por vez. Os números que fazem essa conta, os **parâmetros**, são bilhões, ajustados no pré-treinamento (prever o próximo token em muito texto) e no pós-treinamento (que transforma isso num assistente que segue instruções).

Daí saem três propriedades que importam para quem programa, que a Birgitta Böckeler resume bem na palestra _State of Play_:

1. **É matemática.** Impressionante e útil, mas não é mágica. A continuação mais provável não é necessariamente a correta: a regra da sua empresa nunca apareceu no treinamento.
2. **Não tem memória.** O modelo é _stateless_. Quem guarda a conversa é o programa em volta, que reenvia o histórico a cada mensagem. Para o modelo, toda chamada começa do zero.
3. **A atenção é finita.** A janela de contexto cresceu, mas a Anthropic descreve o _context rot_: quanto mais tokens, pior o modelo recupera cada informação. É um gradiente, não um precipício.

Quase tudo o que vem depois é engenharia para conviver com essas três propriedades. A primeira pergunta que eu faço diante de uma resposta bonita é: **de onde veio essa informação?** Do pedido, de um arquivo, de uma ferramenta, ou de uma suposição?

Escolher o modelo também começa pela tarefa, não por um ranking. Böckeler sugere olhar quanto raciocínio, quanto contexto e quanto uso de ferramentas ela pede. No exemplo dela, um modelo pequeno, rodando no notebook, resolveu bem um script utilitário, mas tropeçava justamente no uso de ferramentas, que é o que um agente mais precisa.

Aprofundamento: [O que o modelo vê: do token à janela de contexto](../o-que-o-modelo-ve/).

## Do autocomplete ao agente

Usamos modelos para programar de quatro jeitos, que hoje convivem:

| Forma         | O que acontece                                                                    |
| ------------- | --------------------------------------------------------------------------------- |
| Autocomplete  | Escrevo uma linha, recebo uma sugestão, aceito ou edito                           |
| Chat          | Peço uma explicação ou um teste; localizar e alterar ainda fica comigo            |
| Modo agente   | O agente lê, busca, edita e executa comandos no meu ambiente                      |
| Segundo plano | Uma tarefa roda sozinha num ambiente delimitado e volta como mudança para revisão |

São ondas de interação, não um calendário: as quatro continuam úteis. A Anthropic, em _Building effective agents_, separa dois desenhos: no **workflow**, o código decide a sequência de passos; no **agente**, o modelo decide o próximo passo com base no que observa. Na prática é um contínuo.

O que faz algo agir como agente é o laço: lê o código, procura os testes, roda a suíte, lê a falha, altera, roda de novo. E aqui está um detalhe que volta no fim: quando o teste reprova, quem afirmou a divergência não foi o agente, foi o teste. O agente recebe a evidência. Quem dá a esse laço contexto, ferramentas e limites é o **harness**.

## Contexto: o que entra na janela

A Anthropic chama de **engenharia de contexto** a progressão natural da engenharia de prompt. O prompt cuida de como escrever uma instrução. O contexto cuida de todo o conjunto de tokens que o modelo vê a cada passo. Se abrirmos a janela de um agente no meio de uma tarefa, encontramos, de cima para baixo:

1. O _system prompt_ do harness, escrito pelo fabricante, que normalmente você não vê.
2. As instruções do projeto, como `AGENTS.md` ou `CLAUDE.md`. Böckeler nota que ali convivem normas, informação de produto e instruções de fluxo.
3. A descrição de cada ferramenta disponível.
4. Documentação e trechos de código recuperados para esta tarefa.
5. Histórico e saídas de ferramentas: testes, arquivos lidos, erros. Numa sessão longa, é o que mais cresce.
6. Notas de memória de sessões anteriores, quando existem.
7. E, lá embaixo, o seu pedido, muitas vezes a menor parte de tudo.

Para a sala de reuniões, um bom contexto é pequeno: a regra, a função atual, como o repositório representa horário e os testes. Não o histórico inteiro do projeto. Um contexto ruim é, por exemplo, dois documentos que se contradizem sem dizer qual vale; caber na janela não resolve isso.

Quando algo dá errado, ajuda separar três diagnósticos: **faltou informação**, o modelo **não usou** o que recebeu, ou fez a **operação errada**. Não se resolve um erro de aritmética aumentando a janela. O estudo OOLONG ilustra a diferença: mesmo com os itens certos na entrada, ainda restava selecionar e agregar. Se a pergunta é uma conta exata sobre muitas reservas, o certo é código determinístico.

Aprofundamento: [O que o modelo vê](../o-que-o-modelo-ve/).

## Harness: o erro que volta amanhã

Quando uma pessoa nova no time erra um componente, eu comento no PR uma vez e ela aprende. Com um agente, o comentário morre no fim da sessão, e amanhã o mesmo erro volta. Mitchell Hashimoto resumiu a resposta em fevereiro de 2026: toda vez que o agente erra, engenheirar uma solução para que ele não erre de novo. Ryan Lopopolo, da OpenAI, diz o mesmo de outro jeito: nunca dar o mesmo comentário de revisão duas vezes.

**Harness** é tudo o que envolve o modelo para ele funcionar como agente: o system prompt, as ferramentas, a orquestração, a interface, os pontos de extensão. A LangChain resume numa fórmula: agente é modelo mais harness. Böckeler organiza a parte que nós controlamos em dois eixos:

|                       | Antes (guides, feedforward)       | Depois (sensors, feedback)          |
| --------------------- | --------------------------------- | ----------------------------------- |
| **Computacional**     | Codemods, templates               | Testes, linters, análise estrutural |
| **Inferencial (LLM)** | Convenções no `AGENTS.md`, skills | Agente ou skill de revisão          |

Só feedback repete erros; só feedforward nunca descobre se as regras funcionaram. O exemplo dela: em vez de escrever "não use `console.log`" nas instruções, uma regra de lint cuja mensagem aponta o logger certo. Um erro raro sai mais barato num sensor do que ocupando contexto o tempo todo.

Guarde isto para a demo: na sala de reuniões, a spec é um guide e o teste das 11h é um sensor.

Aprofundamento: [Harness engineering: o ambiente que ensina o agente](../harness-engineering/).

## Skills: o procedimento que se repete

Uma **skill** é uma pasta que o agente só abre quando a tarefa pede. Na janela fica sempre só o nome e uma descrição de duas ou três frases. Quando a tarefa combina com a descrição, o agente carrega o corpo do `SKILL.md` e, se precisar, os arquivos de referência e os scripts. É a revelação progressiva aplicada: como diz Lamis Mukta, da Anthropic, você não decora o dicionário de francês, você sabe que ele está na estante.

Para as reservas, uma skill ilustrativa `revisar-reservas` diria: leia a spec, procure casos de borda, rode a suíte e mostre a saída. Repare na divisão, que volta no fim: **a regra mora na spec, o procedimento na skill, os limites no harness.**

## O prompt genérico e os cinco efeitos

Volto à frase do começo. O que ela não diz: sobreposição, encaixe às 11h, fuso horário, duração mínima, quem cancela, onde salvar. O agente não pergunta: preenche cada lacuna com a resposta mais provável. Num protótipo solo, isso é ótimo para explorar. O problema é tratar a primeira implementação como se fosse a regra acordada.

Do pedido solto podem sair cinco problemas em sequência:

1. A solução vira o que o agente imaginou.
2. Uma regra invisível vira padrão.
3. O escopo cresce: calendário, notificação, login que ninguém pediu.
4. Quem testa também adivinha.
5. O feedback fica caro: corrige um cenário, outra regra muda.

Não é só culpa do modelo: uma pessoa nova no time perguntaria. O whitepaper do Google sobre o novo ciclo de desenvolvimento chama isso de **problema dos 80%**: o agente gera rápido a maior parte, e o que sobra são erros conceituais, como regra de negócio suposta e caso de borda esquecido. O código parece certo e pode passar em testes básicos.

Engenharia de prompt ajuda. Posso escrever: _não altere arquivos ainda; liste as decisões que faltam e traga três perguntas com exemplos._ Isso segura a implementação e pede um formato revisável. Mas um prompt tem três limites: vive numa sessão; disputa atenção com todo o resto da janela; e, como insiste Lopopolo, o agente não aprende por osmose. Não vai à daily, não ouve a conversa do corredor. Se a definição de bom trabalho do time não estiver escrita num lugar que o agente leia, para ele ela não existe.

## Spec-Driven Development

O whitepaper do Google propõe ver o trabalho com agentes como um espectro. Numa ponta, _vibe coding_, termo de Andrej Karpathy de fevereiro de 2025: prompt casual, e a verificação é "parece funcionar?". Na outra, _agentic engineering_: spec, arquitetura e verificação com testes automáticos, CI e evals. Para os autores, o maior diferencial é como a saída é verificada. SDD é uma forma de andar para a direita desse espectro.

Em **Spec-Driven Development**, a especificação é um artefato de trabalho: o agente parte dela e eu verifico contra ela. Não precisa de ferramenta: a primeira versão pode ser um arquivo. A da demo tem dezesseis linhas. O comportamento é este:

<!-- prettier-ignore -->
```md arquivo="exemplos/reserva-de-salas/SPEC.md" linhas="7-12"
**Comportamento:**
- Rejeite intervalo com início igual ou posterior ao fim.
- Compare somente reservas ativas na mesma sala.
- Trate o período como [início, fim): inclui o início, exclui o fim.
- Retorne CONFLITO havendo sobreposição, ACEITAR sem sobreposição ou INVALIDO quando início >= fim.
- Não mude os testes nem instale dependências.
```

Repare que ali convivem duas coisas diferentes. "Compare somente reservas ativas" é **regra da aplicação**. "Não mude os testes" é **limite do agente**. As duas cabem numa spec, mas mudam por motivos diferentes. E a spec diz também o que fica de fora:

```md arquivo="exemplos/reserva-de-salas/SPEC.md" linhas="14-16"
**Cenário de referência:** sala A confirmada 10h–11h. Outra reserva 10h30–11h30 na mesma sala precisa resultar em CONFLITO. Às 11h exatas é possível iniciar a próxima reserva.

**Fora do escopo:** API HTTP e mapeamento para 409, autorização para cancelar, concorrência e persistência. Em produção, teste e proteja a criação concorrente das reservas separadamente.
```

A notação `[início, fim)` resolve a pergunta das 11h: colchete inclui, parêntese exclui. Há sobreposição quando o início de uma reserva vem antes do fim da outra, e vice-versa. Os dois "antes" são estritos.

Aprofundamento: [Spec-Driven Development sem cerimônia](../spec-driven-development-sem-cerimonia/).

## A demo: vermelho, instrução e verde

A demo tem duas versões da mesma função e a mesma suíte de cinco testes. A versão inicial foi escrita por mim, de propósito, com um defeito na fronteira. Não estou dizendo que algum agente produz esse erro; eu o montei para mostrar a diferença.

<!-- prettier-ignore -->
```js arquivo="exemplos/reserva-de-salas/inicial/reservas.cjs" linhas="4-6"
  const colide = existentes.some(r =>
    r.estado === 'ativa' && r.sala === pedido.sala &&
    pedido.inicio <= r.fim && r.inicio <= pedido.fim);
```

O `<=` detecta o conflito das 10h30, mas também bloqueia a reserva das 11h. Os cenários estão no teste, em minutos desde a meia-noite (600 é 10h, 660 é 11h):

<!-- prettier-ignore -->
```js arquivo="exemplos/reserva-de-salas/inicial/reservas.test.cjs" linhas="5-12"
const atual = {sala:'A',inicio:600,fim:660,estado:'ativa'};
const cenarios = [
  ['mesma sala com sobreposição', 'A', 630, 690, [atual], 'CONFLITO'],
  ['limite de 11h sem sobreposição', 'A', 660, 720, [atual], 'ACEITAR'],
  ['mesmo horário em outra sala', 'B', 630, 690, [atual], 'ACEITAR'],
  ['intervalo vazio', 'A', 660, 660, [atual], 'INVALIDO'],
  ['reserva cancelada não bloqueia', 'A', 630, 690, [{...atual,estado:'cancelada'}], 'ACEITAR']
];
```

Com `node --test`, a versão inicial passa em 4 de 5. O teste da fronteira falha: esperava `ACEITAR`, encontrou `CONFLITO`. Uma falha reproduzível vale mais do que "resolve esse negócio da sala". O que entrego ao agente é a spec, a função e os testes, com uma instrução fechada: rode a suíte antes de editar, corrija só `reservas.cjs`, sem mexer nos testes nem adicionar dependências, e mostre o diff e os resultados. A correção é trocar `<=` por `<` nas duas comparações:

<!-- prettier-ignore -->
```js arquivo="exemplos/reserva-de-salas/ajustada/reservas.cjs" linhas="4-6"
  const colide = existentes.some(r =>
    r.estado === 'ativa' && r.sala === pedido.sala &&
    pedido.inicio < r.fim && r.inicio < pedido.fim);
```

A versão ajustada passa em 5 de 5. Esses números são de um **ensaio local**, não de uma execução do Codex, e não comparam "agente com spec" contra "agente sem spec". O que a demo mostra é menor e mais útil: com a regra escrita e um teste para a fronteira, o defeito aparece antes do merge, e a correção pode ser conferida. No repositório deste blog, um teste roda a suíte contra as duas versões a cada build e confirma 4/5 e 5/5.

E ela não prova muita coisa. Os cinco testes não cobrem concorrência (duas pessoas reservando no mesmo instante exige garantia no banco ou na transação), persistência, fuso civil, horário de verão nem quem pode cancelar. Cada um pede o seu teste. Os arquivos estão em [`exemplos/reserva-de-salas/`](https://github.com/AmancioNi/blog/tree/main/exemplos/reserva-de-salas).

## A spec precisa vir antes do código?

Nem sempre. Se a regra ainda está em aberto, prototipar primeiro é um bom jeito de descobrir o que se quer. Mas há uma armadilha: se eu pedir ao agente que descreva o código inicial e chamar isso de spec, ele documenta o bug como comportamento correto. "Bloqueia às 11h" vira regra. A decisão sobre as 11h é da equipe; o teste só confirma que a implementação a respeitou.

Na prática: a regra das 11h fica na spec. O procedimento (ler a spec, procurar bordas, rodar testes, mostrar evidência) fica na skill. As ferramentas e permissões ficam no harness. Para a próxima mudança, não preciso de um agente novo; preciso de um jeito de trabalhar que o time possa reutilizar.

## Fechar o ciclo

O material de Glaucia Lemos, _Beyond SDD / 2027_, ajuda a olhar para depois da spec: especificar a regra e os casos; implementar com ferramentas e permissões definidas; rodar os testes; decidir com base na saída. Se falhou, corrige dentro do limite combinado. Se a intenção está em disputa, saiu do escopo ou o limite de tentativas acabou, para e chama alguém. Se passou, mostra o que rodou e o que ficou de fora. Errar às 11h não é "tente outra vez" no escuro: o teste diz o que não bateu.

Para amanhã, uma sugestão pequena: pegue uma tarefa, escreva um caso que deve passar e um que deve falhar, e pergunte que evidência você precisa ver para confiar. E escreva o teste antes de gerar o código. O whitepaper do Google diz que testes e evals, juntos, são o contrato com a IA.

O ponto da sala de reuniões nunca foi decorar uma fórmula de horários. Era deixar claro, antes de delegar, o que o software deve fazer. Usar agentes é ganhar liberdade na implementação sem abrir mão da responsabilidade pelo resultado. O whitepaper fecha assim: "Generation is solved. Verification, judgment, and direction are the new craft."

No próximo pedido, escreva a regra que mais incomodaria se estivesse errada, e o teste que mostra que ela foi respeitada. A pergunta que eu levo é: **qual teste me convence?**

## Fontes

- Birgitta Böckeler, _State of Play: AI Coding Assistants_, AI Native DevCon, jun. 2026.
- Anthropic, [_Building effective agents_](https://www.anthropic.com/engineering/building-effective-agents), 19 dez. 2024, e [_Effective context engineering for AI agents_](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), 29 set. 2025. Textos de fornecedor.
- Bertsch et al., [_OOLONG: Evaluating Long Context Reasoning and Aggregation Capabilities_](https://arxiv.org/html/2511.02817v2), v2.
- Mitchell Hashimoto, [_My AI Adoption Journey_](https://mitchellh.com/writing/my-ai-adoption-journey), 5 fev. 2026.
- Ryan Lopopolo, _Harness Engineering: How to Build Software When Humans Steer and Agents Execute_, AI Native DevCon, jun. 2026, e [_Harness engineering: leveraging Codex in an agent-first world_](https://openai.com/index/harness-engineering/), OpenAI, 11 fev. 2026. Relatos de fornecedor.
- Trivedy, [_The Anatomy of an Agent Harness_](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness), LangChain, 10 mar. 2026. Texto de fornecedor.
- Lamis Mukta, _Learning while you sleep: Beyond memory to dreaming_, AI Native DevCon, jun. 2026. Palestra de fornecedor.
- Osmani, Saboo e Kartakis, [_The New SDLC With Vibe Coding_](https://www.kaggle.com/whitepaper-the-new-SDLC-with-vibe-coding), Google/Kaggle, maio 2026. Texto de fornecedor.
- Glaucia Lemos, _Beyond SDD / 2027: SDD, sozinho, já não é suficiente!_, material não publicado, pp. 4–5.
- AI Hero, [_What Is An LLM?_](https://www.aihero.dev/what-is-an-llm), atualizado em 17 mar. 2025, e Brendan Bycroft, [_LLM Visualization_](https://bbycroft.net/llm).
