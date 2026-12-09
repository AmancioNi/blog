import { getCollection, type CollectionEntry } from 'astro:content';
import { publicados } from './posts';
import { tempoDeLeitura, textoSemCodigo } from './tempo-de-leitura';

export type Post = CollectionEntry<'posts'>;

/** Posts do site: rascunhos só aparecem no `npm run dev`. */
export async function postsDoSite(): Promise<Post[]> {
  return publicados(await getCollection('posts'), { incluirRascunhos: import.meta.env.DEV });
}

export type Projeto = CollectionEntry<'projetos'>;

/** Projetos por `ordem`; rascunhos só aparecem no `npm run dev`. */
export async function projetosDoSite(): Promise<Projeto[]> {
  const todos = await getCollection('projetos');
  return todos
    .filter((p) => import.meta.env.DEV || !p.data.rascunho)
    .sort((a, b) => a.data.ordem - b.data.ordem);
}

export function minutosDeLeitura(post: Post): number {
  return tempoDeLeitura(textoSemCodigo(post.body ?? ''));
}
