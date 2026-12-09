# Fase 1 — Identidade e casca · Requisitos

Fase 1 do [roadmap](../roadmap.md). Aplica a identidade **namancio** (ver [tech stack](../tech-stack.md)) e cria a casca do blog: layout, menu e todas as rotas, ainda sem posts nem projetos.

Branch: `phase-1-identidade`.

## Inclui

| Item            | Detalhe                                                                                                                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tokens          | `src/styles/tokens.css` com as cores da tech stack, com os mesmos nomes do portfólio, e as quatro famílias de fonte                                                                        |
| CSS base        | `src/styles/base.css`: fundo `--quase`, texto `--ameixa` em Manrope, títulos em Instrument Serif, código em JetBrains Mono, foco visível igual ao do portfólio, links de texto sublinhados |
| Fontes          | Caveat, Instrument Serif, Manrope e JetBrains Mono pelo npm (`@fontsource`), servidas pelo próprio site, só com os pesos usados                                                            |
| Layout base     | `src/layouts/Base.astro`: `<head>` completo, link "Pular para o conteúdo", cabeçalho, `<main>` e rodapé                                                                                    |
| Cabeçalho       | Assinatura "namancio" em Caveat com link para o início e menu com Início, Posts, Projetos, Série, Palestras e Sobre. A página atual leva `aria-current="page"`                             |
| Menu no celular | Abaixo de 760 px o menu vira um botão "Menu" com `aria-expanded`. Sem JavaScript, os links continuam visíveis                                                                              |
| Rodapé          | LinkedIn, GitHub e Instagram (os mesmos do portfólio), um link para a pasta `specs/` no GitHub com a frase "Este blog é feito com SDD" e o ano                                             |
| Rotas           | `/`, `/posts/`, `/projetos/`, `/serie/`, `/palestras/`, `/sobre/` e a página 404                                                                                                           |
| Início          | Nome, uma frase sobre quem é a Nikolly e o que o blog mostra, e chamadas para Posts e Projetos                                                                                             |
| Demais páginas  | Um `<h1>` e um parágrafo honesto dizendo o que a seção vai ter e em que fase chega. Sem conteúdo de exemplo inventado                                                                      |
| Títulos         | `<title>` no formato "Página · Nikolly Amancio"; no início, só "Nikolly Amancio"                                                                                                           |

## Não inclui

- Posts, coleções de conteúdo e tempo de leitura na tela (Fase 2)
- Conteúdo de Projetos, Série e Palestras, e a página escura da palestra (Fase 3)
- Efeitos do portfólio: cena 3D, partículas, cursor com rastro, polaroids
- Formulário de contato e WhatsApp: o blog aponta para o portfólio e para as redes

## Decisões

| Decisão               | Escolha                                                                | Por quê                                                                                                     |
| --------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Tema                  | Claro (`--quase`) em todas as rotas desta fase                         | É onde se lê. O preto entra na Fase 3, na página da palestra                                                |
| Texto pequeno em rosa | Só `--rosa-texto`                                                      | `--rosa` sobre `--quase` dá 3,85:1, abaixo do mínimo para texto pequeno (4,5:1). Serve para títulos grandes |
| Links no texto        | Sublinhados                                                            | No portfólio os links não têm sublinhado; num texto longo, o sublinhado é o que diferencia link de ênfase   |
| Largura               | Texto com no máximo 68 caracteres por linha; página com até 1100 px    | Leitura confortável; 1100 px é a largura do estudo de logo                                                  |
| Movimento             | Só transições curtas de hover, desligadas com `prefers-reduced-motion` | Princípio "leitura primeiro" da [missão](../mission.md)                                                     |
| Logo no cabeçalho     | Texto em Caveat, não imagem                                            | Fica nítido em qualquer tela e o leitor de tela lê "namancio"                                               |

## Contraste medido (WCAG 2.1)

Medido em 09/12/2026 com os valores da tech stack. Um teste da fase refaz essas contas a partir de `tokens.css`.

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

## Em aberto

- **Frase do início.** Proposta, a partir do `brief.json` do portfólio: "Cloud Solution Engineer, com foco em IA generativa, RAG e agentes. Aqui eu mostro, com specs de verdade, como construo software com agentes de IA." Cabe à Nikolly confirmar a frase e se o nome da empresa aparece.
- **Instagram no rodapé.** Está no portfólio; confirmar se também vai no blog.
- **Link para o portfólio.** O endereço `namancio.com.br` ainda não está no ar; até lá, o rodapé não aponta para ele.
