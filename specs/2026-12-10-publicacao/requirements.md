# Fase 5 — Publicação · Requisitos

Fase 5 do [roadmap](../roadmap.md). Põe no ar, em `namancio.com.br`, os três sites decididos em 09/12/2026 (ver [tech stack](../tech-stack.md#endereço-e-domínio)): o portfólio na raiz, o blog em `/blog/` e o Atlas de Dados em `/atlas-dados/`. Começa depois da [revisão de segurança](../2026-12-09-revisao-de-seguranca/), mesclada em 10/12/2026.

Prazo: o QR code do último slide precisa apontar para um endereço que funcione no sábado, 12/12/2026, às 10h.

Branch: `phase-5-publicacao`.

## Inclui

### Blog (feito pela IA)

| Item               | Detalhe                                                                                                                                                                      |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repositório        | `SITE.repositorio` em `src/config.ts` passa de `AmancioNi/blog-nikolly` (provisório) para `https://github.com/AmancioNi/blog`. Os testes que usam o endereço acompanham      |
| Endereço público   | O padrão de `site` em `astro.config.mjs` passa a ser `https://namancio.com.br`, usado nos links canônicos e de compartilhamento. A variável `SITE` continua podendo trocá-lo |
| Link do Atlas      | `site` do projeto Atlas passa a ser `https://namancio.com.br/atlas-dados/`                                                                                                   |
| Rodapé             | Ganha o link "Portfólio" para `https://namancio.com.br/`                                                                                                                     |
| Textos de apoio    | Comentários do `pages.yml` e do `astro.config.mjs` e o `README.md` passam a citar `namancio.com.br/blog/` em vez de `amancioni.github.io`                                    |
| Repositório remoto | `origin` aponta para `https://github.com/AmancioNi/blog.git`. O `git push` é da Nikolly, porque o login no GitHub é dela                                                     |

### Portfólio

| Item        | Detalhe                                                                                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repositório | `AmancioNi.github.io`, com o conteúdo da pasta `sites_ai/namancio/site/` na raiz. Publicado direto da branch `main` (o site é estático e não tem build)                   |
| Domínio     | `namancio.com.br`, configurado no Pages deste repositório. Por ser o site de usuário, o domínio passa a valer também para os sites de projeto (`/blog/`, `/atlas-dados/`) |
| Conteúdo    | Nenhum arquivo do portfólio muda sem a Nikolly pedir                                                                                                                      |

### Atlas de Dados

Já está no ar em `amancioni.github.io/atlas-dados/`. Quando o domínio for configurado no portfólio, passa a responder em `namancio.com.br/atlas-dados/` sem mudar nada no repositório. A revisão de segurança sugeriu aplicar no `pages.yml` dele a mesma correção do blog; a IA prepara o arquivo e a Nikolly decide se envia.

### O que só a Nikolly pode fazer

Tudo que depende de login no GitHub ou na Hostinger. A ordem está no [plano](plan.md) e cada passo tem uma caixa na [validação](validation.md).

## Não inclui

- O post "Como construí o Atlas de Dados com SDD" (Fase 4). O blog vai ao ar sem ele e o post entra depois
- Mudanças no conteúdo do portfólio além do que a Nikolly pedir
- Os outros cinco repositórios com Pages, que saem do ar
- Contador de visitas, comentários, newsletter

## Decisões

| Decisão                      | Escolha                                                                                     | Por quê                                                                                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Como o blog é publicado      | GitHub Actions (o `pages.yml` que já existe)                                                | Roda os testes e o build antes de publicar                                                                                                                   |
| Como o portfólio é publicado | Direto da branch `main`                                                                     | Arquivos estáticos prontos; um workflow só acrescentaria o que revisar                                                                                       |
| Ordem                        | Pages desligado nos outros cinco → domínio verificado → repositórios → `push` → Pages → DNS | Desligar antes evita que os cinco apareçam no domínio; verificar antes evita que outra pessoa tome o domínio                                                 |
| Ensaio antes do DNS          | O blog sobe primeiro em `amancioni.github.io/blog/` e é conferido lá                        | Se algo falhar, falha num endereço que ninguém está usando; o DNS só entra com o site já certo                                                               |
| Endereço canônico fixo       | `https://namancio.com.br` desde o primeiro `push`                                           | Evita publicar links canônicos para um endereço provisório. Enquanto o DNS não muda, os links internos continuam funcionando, porque são relativos ao `BASE` |

## Decidido pela Nikolly (10/12/2026)

- **Domínio na Hostinger.** O DNS é configurado no painel da Hostinger, não no Registro.br. Os registros não mudam.
- **Slides vão ao ar antes da palestra.** O PDF já está na página `/palestras/` e serve também de reserva no dia.
- **QR code aponta para `https://namancio.com.br/`**, a página do portfólio.
- **Repositório do portfólio a partir de uma cópia da pasta `site/`**, em `C:\Users\nikol\projetos\portfolio-namancio`. Só entra o que está em `site/`: nada das skills, dos brutos de imagem e dos demais arquivos do projeto namancio. A pasta original fica intacta.

- **Blog visível no portfólio** (aprovado depois de ver a prévia). Na cópia do portfólio: "Blog" no menu, "Ler o blog" na primeira tela, "Slides da DevConverge" e um item da DevConverge na seção de palestras, e "blog" no rodapé. O `app.js` passou a tratar só os links do menu que começam com `#` como seções (sem isso, `/blog/` travava o script) e virou `app.js?v=41`. A pasta original `site/` não recebeu essas mudanças: a cópia é a versão publicada.

## Em aberto Previsto na tech stack, mas muda o portfólio; só entra se a Nikolly pedir e disser onde.

- **Licença do blog.** O check de prontidão apontou a falta. Sem licença, o código fica público mas sem permissão de reuso; a escolha é da Nikolly.
- **Fontes sem URL** (Böckeler, Mukta, Lopopolo, Delimarsky, Podjarny): continuam sem link até a Nikolly passar os endereços.
