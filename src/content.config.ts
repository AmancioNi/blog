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

const projetos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projetos' }),
  schema: z
    .object({
      titulo: z.string().min(1),
      descricao: z.string().min(1),
      repositorio: z.string().regex(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/),
      /** Endereço do projeto no ar, quando houver. */
      site: z
        .string()
        .regex(/^https:\/\//)
        .optional(),
      ordem: z.number().int(),
      /** Quantas fases o roadmap do projeto tem. */
      fases: z.number().int().positive(),
      rascunho: z.boolean().default(false),
    })
    .strict(),
});

export const collections = { posts, projetos };
