import { describe, expect, it } from 'vitest';
import { tempoDeLeitura } from '../../src/lib/tempo-de-leitura';

const palavras = (n: number) => Array.from({ length: n }, () => 'spec').join(' ');

describe('tempoDeLeitura', () => {
  it('texto vazio conta como 1 minuto', () => {
    expect(tempoDeLeitura('')).toBe(1);
    expect(tempoDeLeitura('   \n ')).toBe(1);
  });

  it('400 palavras levam 2 minutos', () => {
    expect(tempoDeLeitura(palavras(400))).toBe(2);
  });

  it('401 palavras arredondam para 3 minutos', () => {
    expect(tempoDeLeitura(palavras(401))).toBe(3);
  });
});
