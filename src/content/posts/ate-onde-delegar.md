---
titulo: 'Até onde delegar: risco, revisão e cognitive surrender'
descricao: Um modelo de risco para decidir quanto supervisionar o agente, os custos que não aparecem na fatura de tokens, a rendição cognitiva e as tensões entre as fontes da palestra.
# A hora só ordena os posts do mesmo dia; a data mostrada é 11/12/2026.
data: 2026-12-11T14:00:00Z
tags: [riscos, agentes, revisao]
---

A [palestra](../do-prompt-a-especificacao/) termina com uma frase: usar agentes é ganhar liberdade na implementação sem abrir mão da responsabilidade pelo resultado. Este post é sobre a segunda metade da frase. Quanto supervisionar? O que custa delegar, além dos tokens? E onde as próprias fontes discordam?

## A autonomia já chegou, mas não para tudo

Birgitta Böckeler resume o momento assim: a autonomia dos agentes já chegou, só está distribuída de forma desigual, e nunca vai valer para qualquer tarefa em qualquer situação. Ficou fácil rodar agentes sem supervisão, em segundo plano, na nuvem; há experimentos com enxames de agentes construindo projetos inteiros, que ela classifica como experimentais. A pergunta deixou de ser "dá para delegar?" e passou a ser "quanto, e com que verificação?".

## Um modelo de risco: P × I × D

Para decidir, ela propõe olhar três fatores:

| Fator               | Pergunta                                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------------- |
| **Probabilidade**   | Qual a chance de a IA errar aqui? Depende do meu contexto, do meu harness e de quão claros estão os requisitos |
| **Impacto**         | Se errar, quanto custa? Depende de quão crítico é o caso de uso                                                |
| **Detectabilidade** | Se errar, eu vou perceber? Começa por saber o que é "certo"                                                    |

Desse produto sai o jeito de trabalhar: quanto revisar, quanto tempo deixar o agente sem supervisão, que workflow usar. Na imagem dela, é preciso ter altura para andar na montanha-russa: para delegar mais, primeiro melhorar os laços de feedback, o contexto, o harness, e refatorar, porque a IA lida melhor com código bem fatorado.

A detectabilidade é onde a spec entra. Na demo das reservas, o erro das 11h tem probabilidade desconhecida, impacto moderado (uma sala bloqueada à toa) e, sem a regra escrita, **detectabilidade quase zero**: ninguém sabia o que era certo. Com a regra e um teste na fronteira, a detectabilidade sobe muito. Escrever a spec não reduz a chance de o agente errar; reduz a chance de o erro passar.

Böckeler descreve três posturas: **in the loop** (a pessoa acompanha cada passo), **on the loop** (a pessoa supervisiona o processo e intervém quando precisa) e **out of the loop** (o agente trabalha sozinho). As forças do mercado puxam para fora, e os custos disso já aparecem.

## Os custos que não estão na fatura

Ela lista custos além dos tokens:

- **Segurança.** Vazamento de segredos, um ecossistema de dependências sob ataque, sandboxing que dá trabalho e por isso é pulado.
- **Estabilidade.** O relatório DORA de 2024 associa a adoção de IA a ganhos de produtividade individual e, ao mesmo tempo, a um impacto negativo na estabilidade e na vazão de entrega.
- **Mutabilidade.** Qualidade é código fácil e de baixo risco de mudar. O sinal de alerta do exemplo dela: uma mudança que precisou tocar 41 arquivos num código feito com IA.
- **Tokens.** Linhas de código não medem valor, e o custo cresce rápido para quem roda agentes o dia inteiro.
- **Carga cognitiva.** Relatos de gente que só aguenta poucas horas seguidas supervisionando agentes.
- **Crise de revisão.** Produzimos muito mais código, mas não revisamos, testamos nem entregamos na mesma velocidade. O gargalo muda de lugar.

O whitepaper do Google chama um desses efeitos de **problema dos 80%**: o agente gera rápido a maior parte, e os 20% restantes (casos de borda, tratamento de erro, integração, correção sutil) exigem contexto. Os erros deixaram de ser de sintaxe e passaram a ser conceituais: regra de negócio suposta, pergunta que não foi feita. O código parece certo e pode passar em testes básicos.

## Custos cognitivos

Böckeler nomeia três:

- **Dívida cognitiva:** não entender mais a estrutura do próprio código.
- **Adiamento cognitivo** (_cognitive deferral_, termo dela): empurrar o pensamento para depois.
- **Rendição cognitiva** (_cognitive surrender_).

O último vem de um preprint de Steven D. Shaw e Gideon Nave, da Wharton, que propõe enquadrar a IA como um terceiro sistema de pensamento, ao lado dos sistemas rápido e lento de Kahneman. A rendição é quando a IA passa a **tomar a decisão**, e não só a executar uma subtarefa. É um trabalho ainda sem revisão por pares, e há críticas sobre se o "terceiro sistema" é de fato novo. Mesmo assim, os exemplos de rendição que Böckeler dá, aqui em paráfrase, são fáceis de reconhecer:

- _É grande demais para eu entender, vai dar certo._
- _Faço eu mesma em vez de ensinar a pessoa júnior._
- _Uso sempre o maior modelo._
- _Os modelos vão melhorar e os tokens vão baratear._
- _Sandboxing é tedioso._
- _Não consigo mais trabalhar sem IA._

As recomendações dela: para quem lidera, não criar um ambiente que empurre as pessoas para a rendição; para cada pessoa, cuidar da própria esfera de influência. E cultivar o que continua valendo: conhecer as ferramentas de antes e de agora, pensamento crítico, avaliação de risco, paciência.

## Onde as fontes discordam

As fontes da palestra não dizem a mesma coisa, e eu acho mais honesto mostrar onde elas se afastam:

1. **Autonomia.** Lopopolo e o relato da OpenAI empurram para o trabalho sem supervisão síncrona: revisão de agente para agente, viés para o merge. Böckeler pede avaliação de risco e alerta para a rendição cognitiva. O próprio texto da OpenAI admite que esse nível de autonomia não se generaliza sem investimento parecido no ambiente, e que não sabem como a arquitetura se comporta ao longo de anos.
2. **Esquerda ou direita.** Böckeler põe os sensores cedo, na sessão, quando são baratos. Lopopolo põe as intervenções humanas o mais tarde possível, mas automatiza os guardrails cedo. Olhando de perto, as duas posições são compatíveis.
3. **Specs pesadas.** Böckeler critica workflows únicos e markdown verboso; a OpenAI usa planos leves para mudanças pequenas e planos de execução versionados para trabalho complexo. O tamanho da spec acompanha o tamanho e a clareza do problema.
4. **Quem fala.** Mukta e Lopopolo trabalham para empresas que vendem os produtos que descrevem, e os resultados deles não trazem números independentes. Isso não os torna errados; torna-os relatos.

## O que eu faço com isso

Na prática, três hábitos:

1. **Decidir o que quero preservar antes de delegar.** A regra que mais incomodaria se estivesse errada vai para a spec, com um caso na fronteira.
2. **Exigir evidência, não promessa.** "Os testes devem passar" é expectativa; a saída do teste rodado é evidência. Quando o agente diz que terminou, peço o comando e a saída.
3. **Saber quando parar.** Falhou dentro do combinado, corrige e roda de novo. Intenção em disputa, fora do escopo ou limite de tentativas: para e chama alguém. Esse é o ciclo que o material de Glaucia Lemos descreve como "corrigir ou escalar".

A pergunta que fecha a palestra serve aqui também: **qual teste me convence?**

## Fontes

- Birgitta Böckeler, _State of Play: AI Coding Assistants_, AI Native DevCon, jun. 2026.
- Steven D. Shaw e Gideon Nave, [_Thinking—Fast, Slow, and Artificial: How AI is Reshaping Human Reasoning and the Rise of Cognitive Surrender_](https://papers.ssrn.com/abstract=6097646), SSRN, 2026. Preprint.
- DORA, [_Accelerate State of DevOps Report 2024_](https://dora.dev/research/2024/dora-report/). Só a conclusão qualitativa; os percentuais não foram conferidos.
- Osmani, Saboo e Kartakis, [_The New SDLC With Vibe Coding_](https://www.kaggle.com/whitepaper-the-new-SDLC-with-vibe-coding), Google/Kaggle, maio 2026. Texto de fornecedor.
- Ryan Lopopolo, [_Harness engineering: leveraging Codex in an agent-first world_](https://openai.com/index/harness-engineering/), OpenAI, 11 fev. 2026, e a palestra na AI Native DevCon, jun. 2026. Relatos de fornecedor.
- Lamis Mukta, _Learning while you sleep: Beyond memory to dreaming_, AI Native DevCon, jun. 2026. Palestra de fornecedor.
- Glaucia Lemos, _Beyond SDD / 2027: SDD, sozinho, já não é suficiente!_, material não publicado.
