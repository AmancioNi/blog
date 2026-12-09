/** Só o que estas funções precisam de um post; o tipo completo vem do Astro. */
export interface PostBasico {
  data: { data: Date; rascunho: boolean };
}

/** Do mais novo para o mais antigo, sem alterar a lista original. */
export function ordenarPorData<T extends PostBasico>(posts: readonly T[]): T[] {
  return [...posts].sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

/** Posts que entram no site: rascunhos só quando pedido (no `npm run dev`). */
export function publicados<T extends PostBasico>(
  posts: readonly T[],
  { incluirRascunhos = false }: { incluirRascunhos?: boolean } = {},
): T[] {
  return ordenarPorData(posts.filter((p) => incluirRascunhos || !p.data.rascunho));
}
