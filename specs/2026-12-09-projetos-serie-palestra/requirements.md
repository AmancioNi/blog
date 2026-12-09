# Fase 3 — Projetos, série e palestra · Requisitos

Fase 3 do [roadmap](../roadmap.md). Preenche as três seções que hoje dizem "em construção": o projeto **Atlas de Dados**, a série _Da intenção ao agente_ e a palestra da DevConverge. É a última fase antes da publicação, e a página da palestra é para onde vai quem lê o QR code.

Branch: `phase-3-projetos-serie-palestra`.

## Inclui

### Projetos

| Item                    | Detalhe                                                                                                                                                                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Coleção `projetos`      | `src/content/projetos/*.md`, schema: `titulo`, `descricao`, `repositorio` (URL `https://github.com/...`), `ordem`, `fases` (número de fases no roadmap do projeto), `rascunho` (padrão `false`). Campo desconhecido quebra o build |
| Lista `/projetos/`      | Cartões por `ordem`, com título, descrição e link para o repositório                                                                                                                                                               |
| Página do projeto       | `/projetos/<slug>/`: título, descrição, link do repositório e o conteúdo em Markdown, com trechos de spec (`repo="AmancioNi/atlas-dados"`)                                                                                         |
| Atlas de Dados          | Missão (o que é e os dois modos), como o roadmap se organiza em blocos, e **uma fase completa**: trechos de `requirements.md`, `plan.md` e `validation.md` da mesma fase, mais o que a validação pegou                             |
| Conferência dos trechos | `npm run conferir-trechos`: baixa do GitHub os arquivos citados com `repo` e confere que cada trecho é idêntico às linhas. Precisa de internet, por isso fica fora do `npm test`                                                   |

**Fase proposta para mostrar inteira:** a Fase 1 do Atlas, "Modelo de conteúdo e caso contínuo". Ela mostra SDD aplicado ao conteúdo, não só ao código: o conteúdo das aulas virou dado tipado, os testes conferem definições, quiz e fontes, e um arquivo de revisão gerado (`revisao.md`) é lido por uma pessoa. A Nikolly confirma ou escolhe outra.

### Série

| Item               | Detalhe                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Dados              | `src/data/serie.ts`: os cinco episódios com número, título e capítulos, tirados do `SPEC.md` da série, e o link do YouTube só de quem já foi publicado |
| Página `/serie/`   | O que é a série, a lista dos episódios na ordem, o E1 com link e os demais como "em breve"                                                             |
| Sem vídeo embutido | Link para o YouTube, sem `<iframe>`: o blog não carrega nada de terceiros nem cookies ([missão](../mission.md))                                        |

Episódios (do `SPEC.md` da série):

| Ep. | Título                    | Situação                                  |
| --- | ------------------------- | ----------------------------------------- |
| E1  | Do autocomplete ao agente | Publicado: `https://youtu.be/_nduxI8ZDSc` |
| E2  | O que o modelo vê         | Em breve                                  |
| E3  | Da intenção ao código     | Em breve                                  |
| E4  | O ambiente que ensina     | Em breve                                  |
| E5  | Limites e síntese         | Em breve                                  |

### Palestra

| Item                 | Detalhe                                                                                                                                                                                                                       |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dados                | `src/data/palestras.ts`: título, evento, data, horário, link do PDF e a lista de fontes                                                                                                                                       |
| Página `/palestras/` | Abertura em fundo escuro (`--preto`, a área de destaque prevista na tech stack), com título, evento e data. Depois: os slides em PDF, "Por onde continuar" (o post sobre o blog, o Atlas, a série) e as fontes                |
| Slides em PDF        | `public/palestras/do-prompt-a-especificacao.pdf`, cópia do `Do_prompt_a_especificacao_Reserva.pdf` (34 páginas, 4,35 MB). Só os slides; o roteiro de ensaio, com as falas, **não** é publicado                                |
| Fontes               | As referências do `SOURCES.md` da série e as três de `fontes_complementares.md` (LangChain, Google/Kaggle, Luan Mello), com autor, título, data e link. Fonte sem URL no inventário aparece sem link, até a Nikolly completar |
| Links externos       | Todo link é `https://`. `npm run conferir-links` acessa cada um e lista os que não respondem com 200 (precisa de internet; fica fora do `npm test`)                                                                           |

## Não inclui

- Outros projetos além do Atlas (a coleção já aceita, mas o conteúdo vem depois)
- Vídeo embutido, contador de visualizações, comentários
- O post longo do Atlas (Fase 4)
- Publicação, domínio e QR code (Fase 5)

## Decisões

| Decisão                | Escolha                                                      | Por quê                                                                                               |
| ---------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Projeto em Markdown    | Coleção `projetos`, como os posts                            | O texto da página do Atlas é escrito, não montado; os trechos de spec funcionam do mesmo jeito        |
| Série e palestra em TS | `src/data/*.ts`, tipados                                     | São listas (episódios, fontes), não texto corrido; um teste confere campos e links                    |
| Página escura          | Só a abertura da página da palestra                          | A tech stack reserva o preto para destaque; a lista de fontes, que é leitura, fica no fundo claro     |
| Cores no fundo escuro  | Título em `--branco`, detalhes em `--rosa-claro` e `--blush` | Contraste medido: branco 21:1, `--blush` 16,46:1 e `--rosa-claro` 9,04:1 sobre `--preto`              |
| Conferência pela rede  | Scripts separados (`conferir-trechos`, `conferir-links`)     | O `npm test` continua rápido e não falha por queda de internet; os scripts entram na validação manual |

## Em aberto

- **O que do Atlas pode ser citado.** Decidido em 09/12/2026: o próprio Atlas vai ao ar em `namancio.com.br/atlas-dados/` (ver [tech stack](../tech-stack.md#endereço-e-domínio)), e a página do projeto ganha um link "Abrir o Atlas". Nos trechos citados, segue a proposta até a Nikolly revisar o texto: nada que nomeie pessoas, o time, os encontros internos ou ferramentas internas; a linha 5 da missão do Atlas (que cita os encontros e os estagiários) fica de fora.
- **Slides antes ou depois da palestra.** O PDF entra no repositório nesta fase; a Nikolly decide se ele vai ao ar antes do sábado ou só depois da apresentação.
- **Destino do QR code.** O roadmap diz `namancio.com.br/blog/`. Alternativa: `namancio.com.br/blog/palestras/`, que já abre com os slides e as fontes.
- **Fontes sem URL no inventário:** as três palestras da AI Native DevCon (Böckeler, Mukta, Lopopolo), o post de Den Delimarsky no GitHub Blog e o de Guy Podjarny na Tessl. Os endereços não são inventados: entram quando a Nikolly confirmar.
