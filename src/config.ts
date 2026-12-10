/** Dados do site num só lugar. Links das redes: os mesmos do portfólio namancio (brief.json). */
export const SITE = {
  autora: 'Nikolly Amancio',
  marca: 'namancio',
  descricao:
    'Blog da Nikolly Amancio: como construir software com agentes de IA usando Spec-Driven Development, com specs de verdade.',
  repositorio: 'https://github.com/AmancioNi/blog',
  /** Portfólio, na raiz do mesmo domínio (specs/tech-stack.md, "Endereço e domínio"). */
  portfolio: 'https://namancio.com.br/',
  redes: [
    { nome: 'LinkedIn', href: 'https://www.linkedin.com/in/nikolly-lourenco-amancio/' },
    { nome: 'GitHub', href: 'https://github.com/AmancioNi' },
    { nome: 'Instagram', href: 'https://www.instagram.com/namancio_am/' },
  ],
} as const;

export const MENU = [
  { rotulo: 'Início', caminho: '' },
  { rotulo: 'Posts', caminho: 'posts/' },
  { rotulo: 'Projetos', caminho: 'projetos/' },
  { rotulo: 'Série', caminho: 'serie/' },
  { rotulo: 'Palestras', caminho: 'palestras/' },
  { rotulo: 'Sobre', caminho: 'sobre/' },
] as const;
