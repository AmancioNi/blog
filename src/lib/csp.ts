/**
 * Política de segurança de conteúdo (CSP) do blog, aplicada por <meta> porque o GitHub Pages
 * não deixa configurar cabeçalhos HTTP.
 *
 * - Tudo vem do próprio site: nenhum script, fonte, imagem ou estilo de terceiros.
 * - Script só de arquivo (o astro.config.mjs impede script inline).
 * - Estilo aceita inline porque o Astro e o realce de código (Shiki) usam `style="..."`.
 *   Não há conteúdo enviado por visitantes, então isso não abre porta para injeção.
 * - `frame-ancestors` não funciona por <meta>; fica registrado como limitação na spec.
 */
export const DIRETIVAS_CSP: Record<string, string[]> = {
  'default-src': ["'self'"],
  'script-src': ["'self'"],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:'],
  'font-src': ["'self'"],
  'connect-src': ["'self'"],
  'object-src': ["'none'"],
  'base-uri': ["'self'"],
  'form-action': ["'none'"],
  'upgrade-insecure-requests': [],
};

export function politicaCsp(diretivas = DIRETIVAS_CSP): string {
  return Object.entries(diretivas)
    .map(([nome, valores]) => [nome, ...valores].join(' '))
    .join('; ');
}
