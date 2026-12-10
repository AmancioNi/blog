// @ts-check
import { defineConfig } from 'astro/config';
import { SITE } from './src/config.ts';
import { temaNamancio } from './src/lib/tema-shiki.ts';
import { trechoSpec } from './src/lib/trecho-spec.ts';

// O blog fica em https://namancio.com.br/blog/ (BASE=/blog/, definido pelo pages.yml).
// SITE e BASE podem ser trocados por variável de ambiente, para ensaiar em outro endereço.
export default defineConfig({
  site: process.env.SITE ?? 'https://namancio.com.br',
  base: process.env.BASE ?? '/',
  server: { port: 4321 },
  // Scripts sempre em arquivo próprio, nunca dentro do HTML: assim a CSP (src/lib/csp.ts)
  // não precisa liberar script inline.
  vite: { build: { assetsInlineLimit: 0 } },
  markdown: {
    shikiConfig: {
      theme: temaNamancio,
      // Bloco com arquivo="..." vira um trecho de spec com link para o GitHub.
      transformers: [trechoSpec(SITE.repositorio)],
    },
  },
});
