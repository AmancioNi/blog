import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z
    .object({
      titulo: z.string().min(1),
      descricao: z.string().min(1),
      data: z.coerce.date(),
      atualizado: z.coerce.date().optional(),
      tags: z.array(z.string().min(1)).default([]),
      rascunho: z.boolean().default(false),
    })
    // Campo desconhecido (por exemplo, "title" em vez de "titulo") quebra o build.
    .strict(),
});

export const collections = { posts };
