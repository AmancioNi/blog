import { describe, expect, it } from 'vitest';
import { ordenarPorData, publicados } from '../../src/lib/posts';

const post = (id: string, iso: string, rascunho = false) => ({
  id,
  data: { data: new Date(`${iso}T00:00:00Z`), rascunho },
});

const posts = [
  post('antigo', '2026-01-10'),
  post('novo', '2026-12-09'),
  post('rascunho', '2026-12-10', true),
  post('meio', '2026-06-01'),
];

describe('ordenarPorData', () => {
  it('do mais novo para o mais antigo, sem alterar a lista original', () => {
    const copia = [...posts];
    expect(ordenarPorData(posts).map((p) => p.id)).toEqual(['rascunho', 'novo', 'meio', 'antigo']);
    expect(posts).toEqual(copia);
  });
});

describe('publicados', () => {
  it('deixa os rascunhos de fora por padrão', () => {
    expect(publicados(posts).map((p) => p.id)).toEqual(['novo', 'meio', 'antigo']);
  });

  it('inclui os rascunhos quando pedido (npm run dev)', () => {
    expect(publicados(posts, { incluirRascunhos: true }).map((p) => p.id)).toContain('rascunho');
  });

  it('lista vazia continua vazia', () => {
    expect(publicados([])).toEqual([]);
  });
});
