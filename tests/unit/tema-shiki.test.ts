import { describe, expect, it } from 'vitest';
import { contraste } from '../../src/lib/contraste';
import { CORES_CODIGO, temaNamancio } from '../../src/lib/tema-shiki';

describe('tema dos blocos de código', () => {
  const fundo = temaNamancio.colors?.['editor.background'] ?? '';

  it('usa o fundo --blush-2', () => {
    expect(fundo.toLowerCase()).toBe(CORES_CODIGO.fundo.toLowerCase());
  });

  // Todas as cores de texto que o tema usa, lidas do próprio tema (não de uma lista à parte).
  const cores = new Set<string>([temaNamancio.colors?.['editor.foreground'] ?? '']);
  for (const regra of temaNamancio.tokenColors ?? []) {
    if (regra.settings.foreground) cores.add(regra.settings.foreground);
  }

  it.each([...cores])('%s tem pelo menos 4,5:1 sobre o fundo do bloco', (cor) => {
    expect(contraste(cor, fundo)).toBeGreaterThanOrEqual(4.5);
  });
});
