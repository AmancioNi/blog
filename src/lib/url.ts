/** Junta a `base` do site com um caminho interno: url('/blog/', 'posts/') → '/blog/posts/'. */
export function juntarUrl(base: string, caminho = ''): string {
  const b = base.endsWith('/') ? base : `${base}/`;
  return b + caminho.replace(/^\/+/, '');
}

/** Caminho interno com a `base` configurada no build. */
export function url(caminho = ''): string {
  return juntarUrl(import.meta.env.BASE_URL, caminho);
}

/** Compara caminhos ignorando a barra final. */
export function mesmaRota(a: string, b: string): boolean {
  const limpar = (s: string) => s.replace(/\/+$/, '') || '/';
  return limpar(a) === limpar(b);
}
