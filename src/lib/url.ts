/** Junta a `base` do site com um caminho interno: url('/blog/', 'posts/') → '/blog/posts/'. */
export function juntarUrl(base: string, caminho = ''): string {
  const b = base.endsWith('/') ? base : `${base}/`;
  return b + caminho.replace(/^\/+/, '');
}

/** Caminho interno com a `base` configurada no build. */
export function url(caminho = ''): string {
  return juntarUrl(import.meta.env.BASE_URL, caminho);
}

/**
 * Estado de um item do menu: 'page' na própria página, 'true' numa página dentro da seção
 * (um post marca "Posts"), e undefined fora dela. O início só é marcado nele mesmo.
 */
export function estadoNoMenu(
  atual: string,
  href: string,
  inicio: string,
): 'page' | 'true' | undefined {
  if (mesmaRota(atual, href)) return 'page';
  if (!mesmaRota(href, inicio) && atual.startsWith(href.endsWith('/') ? href : `${href}/`)) {
    return 'true';
  }
  return undefined;
}

/** Compara caminhos ignorando a barra final. */
export function mesmaRota(a: string, b: string): boolean {
  const limpar = (s: string) => s.replace(/\/+$/, '') || '/';
  return limpar(a) === limpar(b);
}
