/** Os itens do menu, na ordem. */
export const MENU = ['Início', 'Posts', 'Projetos', 'Série', 'Palestras', 'Sobre'] as const;

export const POST_EXEMPLO = {
  caminho: '/posts/como-este-blog-esta-sendo-construido/',
  titulo: 'Como este blog está sendo construído com SDD',
  arquivo: 'src/content/posts/como-este-blog-esta-sendo-construido.md',
} as const;

/** Posts da Fase 6, do mais novo para o mais antigo (é a ordem da lista e do início). */
export const POSTS_FASE_6 = [
  ['do-prompt-a-especificacao', 'Do prompt à especificação: a palestra em texto'],
  ['o-que-o-modelo-ve', 'O que o modelo vê: do token à janela de contexto'],
  ['spec-driven-development-sem-cerimonia', 'Spec-Driven Development sem cerimônia'],
  ['harness-engineering', 'Harness engineering: o ambiente que ensina o agente'],
  ['ate-onde-delegar', 'Até onde delegar: risco, revisão e cognitive surrender'],
  ['do-repositorio-ao-dominio', 'Do repositório ao domínio: as Fases 2 a 5 deste blog'],
  ['glossario', 'Glossário: do token ao harness'],
] as const;

/** Rotas do site, o título esperado e o item do menu marcado em cada uma. */
export const ROTAS = [
  { caminho: '/', titulo: 'Nikolly Amancio', menu: 'Início' },
  { caminho: '/posts/', titulo: 'Posts · Nikolly Amancio', menu: 'Posts' },
  {
    caminho: POST_EXEMPLO.caminho,
    titulo: `${POST_EXEMPLO.titulo} · Nikolly Amancio`,
    menu: 'Posts',
  },
  ...POSTS_FASE_6.map(([slug, titulo]) => ({
    caminho: `/posts/${slug}/`,
    titulo: `${titulo} · Nikolly Amancio`,
    menu: 'Posts' as const,
  })),
  { caminho: '/projetos/', titulo: 'Projetos · Nikolly Amancio', menu: 'Projetos' },
  {
    caminho: '/projetos/atlas-de-dados/',
    titulo: 'Atlas de Dados · Nikolly Amancio',
    menu: 'Projetos',
  },
  { caminho: '/serie/', titulo: 'Série · Nikolly Amancio', menu: 'Série' },
  { caminho: '/palestras/', titulo: 'Palestras · Nikolly Amancio', menu: 'Palestras' },
  { caminho: '/sobre/', titulo: 'Sobre · Nikolly Amancio', menu: 'Sobre' },
] as const;
