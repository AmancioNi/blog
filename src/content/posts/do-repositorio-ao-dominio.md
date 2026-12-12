---
titulo: 'Do repositório ao domínio: as Fases 2 a 5 deste blog'
descricao: Como os posts, os projetos, a revisão de segurança e a publicação deste blog foram feitos com specs, e o que a validação pegou em cada fase. Continuação de "Como este blog está sendo construído".
# A hora só ordena os posts do mesmo dia; a data mostrada é 11/12/2026.
data: 2026-12-11T13:00:00Z
tags: [sdd, astro, este-blog, seguranca]
---

No [primeiro post](../como-este-blog-esta-sendo-construido/) eu contei as Fases 0 e 1: a fundação, a identidade visual e os dois erros que só apareceram na revisão. Este continua de onde aquele parou, até o blog chegar a `namancio.com.br/blog/`, na véspera da palestra. Como antes, cada bloco com legenda é um trecho real de spec, conferido por um teste a cada build.

O padrão que se repete em todas as fases é o mesmo da [palestra](../do-prompt-a-especificacao/): a spec diz o que fazer, a validação diz como saber que acabou, e o que a validação pega vira teste ou vira registro.

## Fase 2: os posts e o trecho de spec

A Fase 2 criou a coleção de posts. A peça que mais me importava era o **trecho de spec**: o bloco que mostra um pedaço real de spec com link para o arquivo no GitHub. É o que transforma o blog em prova, e não em opinião.

<!-- prettier-ignore -->
```md arquivo="specs/2026-12-09-posts/requirements.md" linhas="20"
| Trecho de spec        | Bloco de código com `arquivo="caminho"` na linha de abertura vira uma figura com legenda: o caminho do arquivo com link para ele no GitHub. Aceita `linhas="7-15"` e `repo="dono/repositorio"`        |
```

Os testes passavam, e mesmo assim as capturas de tela mostraram um problema que nenhum deles olhava: no celular, trechos em prosa eram cortados à direita.

```md arquivo="specs/2026-12-09-posts/validation.md" linhas="33"
- 09/12/2026: as capturas mostraram trechos de spec em prosa cortados à direita, obrigando a rolar de lado para ler uma frase. O transformer passou a marcar trechos sem tabela com a classe `quebrar`, que quebra a linha; tabelas continuam rolando para manter as colunas alinhadas.
```

E houve uma melhoria que a spec nem pedia. Se um post cita uma spec, e a spec muda depois, a citação fica mentindo. Então um teste passou a comparar cada trecho com as linhas do arquivo de verdade. Foi esse teste que conferiu todos os trechos deste post.

## Fase 3: projetos, série e palestra

A Fase 3 trouxe a página do Atlas de Dados (um projeto inteiro feito com specs, em outro repositório), a página da série e a da palestra, com o PDF e as fontes. Dois registros dessa fase me ensinaram algo.

O primeiro é sobre ferramentas que "ajudam" demais. O Prettier, que formata o código, realinhava as tabelas dentro dos trechos do Atlas, e os trechos deixavam de bater com o original:

```md arquivo="specs/2026-12-09-projetos-serie-palestra/validation.md" linhas="33"
- **Prettier mexia nos trechos de outro repositório.** Ele realinha tabelas dentro de blocos `md`, e os trechos do Atlas deixaram de bater com o original. `src/content/projetos/` saiu da formatação automática (`.prettierignore`). Os trechos deste repositório não sofrem com isso, porque os arquivos de origem já seguem o Prettier.
```

O segundo é sobre não afirmar o que não dá para mostrar. Eu queria uma seção "o que a validação pegou" na página do Atlas, mas o repositório público dele tem um só commit:

```md arquivo="specs/2026-12-09-projetos-serie-palestra/validation.md" linhas="35"
- **"O que a validação pegou" não entrou na página do Atlas.** O repositório público do Atlas tem um só commit, sem o histórico das correções. A página diz o que a validação confere, sem afirmar o que ela encontrou.
```

É uma regra da missão deste blog (não inventar) aplicada a um caso em que seria fácil escorregar.

## A revisão de segurança

Antes de publicar, eu pedi uma revisão de segurança, com spec própria. O blog é estático e hospedado no GitHub Pages, então a primeira parte foi entender o que está ao nosso alcance e o que não está. Ninguém aqui consegue pôr um firewall na frente do Pages; dá para cuidar das contas, do domínio, do workflow de publicação, das dependências e da página. A varredura rodou localmente, sem mandar código para fora, e os achados viraram correção ou risco aceito com motivo:

```md arquivo="specs/2026-12-09-revisao-de-seguranca/validation.md" linhas="28-33"
## Riscos aceitos

- **Excesso de acessos:** a proteção é da infraestrutura do GitHub Pages; não há o que configurar do nosso lado.
- **`css-what` 7.0.0** (3 alertas médios, via `astro` → `svgo`): só roda no build, sobre CSS do próprio repositório. Sai quando o Astro atualizar o `svgo`; o Dependabot avisa.
- **Clickjacking:** `frame-ancestors` não funciona por `<meta>` e o Pages não aceita cabeçalhos. Nenhuma página tem ação que valha a pena enganar.
- **`style-src 'unsafe-inline'`:** o Astro e o Shiki geram `style="..."`. Sem conteúdo de visitante, não há como injetar estilo.
```

A parte mais interessante foi a política de segurança de conteúdo (CSP). Sem cabeçalhos, ela vai numa tag `<meta>`; e, para não liberar script inline, o script do menu saiu do HTML:

```md arquivo="specs/2026-12-09-revisao-de-seguranca/validation.md" linhas="55-56"
- A CSP vale só no build, porque o servidor de desenvolvimento injeta scripts inline. Para não precisar liberar script inline, o `assetsInlineLimit: 0` tira do HTML o script do menu.
- O novo `tests/e2e/seguranca.spec.ts` confere a CSP em todas as rotas, a ausência de script inline e de violação no console, e o menu do celular funcionando.
```

Repare no padrão de novo: a decisão virou teste. Se alguém, um dia, puser um script inline numa página, o teste avisa antes de o problema chegar ao ar.

## Fase 5: a publicação

A Fase 5 teve uma particularidade: muita coisa dependia de login, e login é meu. A spec separou o que a IA faz do que só eu posso fazer (criar repositórios, configurar o DNS, dar o `push`) e começou com um prazo concreto:

```md arquivo="specs/2026-12-10-publicacao/requirements.md" linhas="5"
Prazo: o QR code do último slide precisa apontar para um endereço que funcione no sábado, 12/12/2026, às 10h.
```

Nada saiu de primeira, e o registro da validação conta isso sem enfeite:

```md arquivo="specs/2026-12-10-publicacao/validation.md" linhas="38-39"
- O primeiro `push` deu 403: o token não tinha acesso de escrita ao repositório `blog`. Corrigido pela Nikolly na configuração do token.
- O primeiro deploy falhou porque o Pages ainda não estava ligado; depois de ligar (fonte: GitHub Actions), a nova execução passou, com testes e build.
```

E o portfólio também tropeçou:

```md arquivo="specs/2026-12-10-publicacao/validation.md" linhas="48"
- O portfólio não publicou da primeira vez: o domínio estava salvo, mas a fonte do Pages não estava em "Implantar a partir de um branch". Depois de salvar `main` / `/ (root)`, a execução "pages build and deployment" passou, e o GitHub criou o arquivo `CNAME` no repositório.
```

No fim do dia 10, o portfólio, o blog e o Atlas estavam no ar no domínio, com HTTPS. Alguns itens de conta (dois fatores, regras da branch `main`) continuam abertos na validação, marcados como meus, e o QR code do último slide da palestra aponta para `namancio.com.br`.

## O que eu tiro das quatro fases

1. **A validação manual não é burocracia.** As capturas de tela pegaram o rodapé grudado e o trecho cortado; o navegador mostrou o portfólio que não tinha publicado. Nenhum teste existia para isso, até existir.
2. **Todo registro de erro vale ouro.** Quando a validação diz "deu 403 e foi corrigido assim", a próxima pessoa (ou o próximo agente) não repete o caminho.
3. **Separar o que é da IA e o que é meu** deixou a publicação mais tranquila. A IA preparou tudo; as contas, as senhas e o `push` ficaram comigo.

A Fase 6, que trouxe os posts mais longos (este incluído), seguiu o mesmo ritual. A spec dela está em `specs/2026-12-11-aprofundamento/`.
