/** Os itens do menu, na ordem. */
export const MENU = ['Início', 'Posts', 'Projetos', 'Série', 'Palestras', 'Sobre'] as const;

export const POST_EXEMPLO = {
  caminho: '/posts/como-este-blog-esta-sendo-construido/',
  titulo: 'Como este blog está sendo construído com SDD',
  arquivo: 'src/content/posts/como-este-blog-esta-sendo-construido.md',
} as const;

/** Rotas do site, o título esperado e o item do menu marcado em cada uma. */
export const ROTAS = [
  { caminho: '/', titulo: 'Nikolly Amancio', menu: 'Início' },
  { caminho: '/posts/', titulo: 'Posts · Nikolly Amancio', menu: 'Posts' },
  {
    caminho: POST_EXEMPLO.caminho,
    titulo: `${POST_EXEMPLO.titulo} · Nikolly Amancio`,
    menu: 'Posts',
  },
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
