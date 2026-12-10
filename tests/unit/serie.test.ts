import { describe, expect, it } from 'vitest';
import { SERIE } from '../../src/data/serie';

describe('série', () => {
  it('tem os episódios de 1 a 5, em ordem', () => {
    expect(SERIE.episodios.map((e) => e.numero)).toEqual([1, 2, 3, 4, 5]);
  });

  it('títulos iguais aos do SPEC.md da série', () => {
    expect(SERIE.episodios.map((e) => e.titulo)).toEqual([
      'Do autocomplete ao agente',
      'O que o modelo vê',
      'Da intenção ao código',
      'O ambiente que ensina',
      'Limites e síntese',
    ]);
  });

  it('só o E1 está publicado, com link https do YouTube', () => {
    const publicados = SERIE.episodios.filter((e) => 'url' in e && e.url);
    expect(publicados.map((e) => e.numero)).toEqual([1]);
    for (const e of publicados) {
      expect('url' in e && e.url).toMatch(/^https:\/\/(youtu\.be|www\.youtube\.com)\//);
    }
  });
});
