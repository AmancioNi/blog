// @ts-check
import { defineConfig } from 'astro/config';

// BASE permite publicar tanto em amancioni.github.io quanto em amancioni.github.io/<repositório>/.
export default defineConfig({
  site: process.env.SITE ?? 'https://amancioni.github.io',
  base: process.env.BASE ?? '/',
  server: { port: 4321 },
});
